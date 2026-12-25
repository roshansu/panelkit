package main

import (
	"context"
	"crypto/tls"
	"encoding/json"
	"errors"
	"fmt"
	"github.com/coreos/go-oidc/v3/oidc"
	"golang.org/x/oauth2"
	"log"
	"net/http"
	"net/url"
	"os"
	"sync"
	"time"
)

const sessionCookie = "__Host-panelkit"
const flowCookie = "__Host-panelkit-flow"

type flow struct {
	nonce, verifier string
	expires         time.Time
}
type browserSession struct {
	subject       string
	expires, idle time.Time
}
type authGate struct {
	guard          *admission
	store          *store
	host, acl, acr string
	oauth          oauth2.Config
	verify         *oidc.IDTokenVerifier
	mu             sync.Mutex
	pending        map[string]flow
	active         map[string]browserSession
	nextSweep      time.Time
	routes         map[string]http.Handler
	key            string
}

func httpsURL(raw string) (*url.URL, error) {
	u, err := url.Parse(raw)
	if err != nil || u.Scheme != "https" || u.Hostname() == "" || u.User != nil || u.Fragment != "" || u.RawQuery != "" {
		return nil, errors.New("expected HTTPS URL")
	}
	return u, nil
}
func grants(path string) (map[string]string, error) {
	data, err := os.ReadFile(path)
	if err != nil {
		return nil, err
	}
	var roles map[string]string
	if json.Unmarshal(data, &roles) != nil || len(roles) == 0 {
		return nil, errors.New("missing subject grants")
	}
	for subject, role := range roles {
		if subject == "" || role != "viewer" && role != "editor" && role != "admin" {
			return nil, errors.New("invalid subject grant")
		}
	}
	return roles, nil
}

func buildGate(ctx context.Context, c Config, s *store) (*authGate, error) {
	origin := os.Getenv("PANELKIT_ORIGIN")
	issuer := os.Getenv("PANELKIT_ISSUER")
	u, e := httpsURL(origin)
	if e != nil || u.Path != "" || origin != "https://"+u.Host {
		return nil, errors.New("invalid PANELKIT_ORIGIN")
	}
	if _, e = httpsURL(issuer); e != nil {
		return nil, e
	}
	id, secret := os.Getenv("PANELKIT_CLIENT_ID"), os.Getenv("PANELKIT_CLIENT_SECRET")
	acl := os.Getenv("PANELKIT_GRANTS")
	if id == "" || secret == "" {
		return nil, errors.New("missing OIDC credentials")
	}
	if _, e = grants(acl); e != nil {
		return nil, e
	}
	provider, e := oidc.NewProvider(ctx, issuer)
	if e != nil {
		return nil, errors.New("OIDC discovery failed")
	}
	ep := provider.Endpoint()
	for _, endpoint := range []string{ep.AuthURL, ep.TokenURL} {
		if _, e = httpsURL(endpoint); e != nil {
			return nil, e
		}
	}
	var meta struct {
		JWKS string `json:"jwks_uri"`
	}
	if e = provider.Claims(&meta); e != nil {
		return nil, e
	}
	if _, e = httpsURL(meta.JWKS); e != nil {
		return nil, e
	}
	gate := &authGate{guard: newAdmission(), store: s, host: u.Host, acl: acl, acr: os.Getenv("PANELKIT_ACR"),
		oauth:  oauth2.Config{ClientID: id, ClientSecret: secret, Endpoint: ep, Scopes: []string{oidc.ScopeOpenID}, RedirectURL: origin + "/oidc/callback"},
		verify: provider.Verifier(&oidc.Config{ClientID: id}), key: oauth2.GenerateVerifier(),
		pending: map[string]flow{}, active: map[string]browserSession{}, routes: map[string]http.Handler{}}
	for _, role := range []string{"viewer", "editor", "admin"} {
		cc := c
		cc.Role = role
		cc.Multi = true
		gate.routes[role] = handler(cc, s, u.Host, gate.key)
	}
	return gate, nil
}
func serveOIDC(c Config, s *store) error {
	ctx, cancel := context.WithTimeout(context.Background(), 15*time.Second)
	defer cancel()
	gate, e := buildGate(ctx, c, s)
	if e != nil {
		return e
	}
	addr := os.Getenv("PANELKIT_LISTEN")
	if addr == "" {
		addr = "127.0.0.1:8443"
	}
	server := http.Server{Addr: addr, Handler: gate, ReadHeaderTimeout: 5 * time.Second, ReadTimeout: 20 * time.Second, WriteTimeout: 30 * time.Second, IdleTimeout: 60 * time.Second, MaxHeaderBytes: 32768, TLSConfig: &tls.Config{MinVersion: tls.VersionTLS12}}
	fmt.Printf("OIDC mode https://%s/\n", gate.host)
	return serveUntilStopped(&server, func() error { return server.ListenAndServeTLS(os.Getenv("PANELKIT_CERT"), os.Getenv("PANELKIT_KEY")) })
}
func cookie(w http.ResponseWriter, name, value string, seconds int) {
	http.SetCookie(w, &http.Cookie{Name: name, Value: value, Path: "/", HttpOnly: true, Secure: true, SameSite: http.SameSiteLaxMode, MaxAge: seconds})
}
func (g *authGate) sweep(now time.Time) {
	if now.Before(g.nextSweep) {
		return
	}
	for k, v := range g.pending {
		if !now.Before(v.expires) {
			delete(g.pending, k)
		}
	}
	for k, v := range g.active {
		if !now.Before(v.expires) || !now.Before(v.idle) {
			delete(g.active, k)
		}
	}
	g.nextSweep = now.Add(time.Minute)
}
func (g *authGate) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	responsePolicy(w)
	w.Header().Set("Strict-Transport-Security", "max-age=31536000")
	w.Header().Set("Referrer-Policy", "no-referrer")
	w.Header().Set("X-Frame-Options", "DENY")
	w.Header().Set("X-Content-Type-Options", "nosniff")
	if r.TLS == nil || r.Host != g.host || r.Method != "GET" && r.Header.Get("Origin") != "https://"+g.host {
		w.WriteHeader(403)
		return
	}
	if probe(w, r, g.store) {
		return
	}
	if g.guard != nil {
		select {
		case g.guard.slots <- struct{}{}:
			defer func() { <-g.guard.slots }()
		default:
			w.Header().Set("Retry-After", "1")
			w.WriteHeader(503)
			return
		}
	}
	now := time.Now()
	id := ""
	if c, e := r.Cookie(sessionCookie); e == nil {
		id = c.Value
	}
	g.mu.Lock()
	g.sweep(now)
	user, ok := g.active[id]
	ok = ok && now.Before(user.expires) && now.Before(user.idle)
	if r.URL.Path == "/logout" && r.Method == "POST" {
		delete(g.active, id)
		g.mu.Unlock()
		cookie(w, sessionCookie, "", -1)
		w.Header().Set("Content-Type", "text/html;charset=utf-8")
		fmt.Fprint(w, `Signed out of PanelKit. <a href="/">Sign in</a>`)
		return
	}
	if ok {
		user.idle = now.Add(15 * time.Minute)
		g.active[id] = user
	}
	g.mu.Unlock()
	if r.Method == "GET" && r.URL.Path == "/oidc/callback" {
		g.finish(w, r, id)
		return
	}
	if !ok {
		if r.Method != "GET" || r.URL.Path != "/" {
			w.WriteHeader(401)
			return
		}
		if g.guard != nil && !g.guard.startLogin(now) {
			w.Header().Set("Retry-After", "60")
			w.WriteHeader(429)
			return
		}
		state := oauth2.GenerateVerifier()
		f := flow{nonce: oauth2.GenerateVerifier(), verifier: oauth2.GenerateVerifier(), expires: now.Add(5 * time.Minute)}
		g.mu.Lock()
		if len(g.pending) >= 2048 {
			g.mu.Unlock()
			w.WriteHeader(429)
			return
		}
		g.pending[state] = f
		g.mu.Unlock()
		cookie(w, flowCookie, state, 300)
		opts := []oauth2.AuthCodeOption{oidc.Nonce(f.nonce), oauth2.S256ChallengeOption(f.verifier)}
		if g.acr != "" {
			opts = append(opts, oauth2.SetAuthURLParam("acr_values", g.acr))
		}
		http.Redirect(w, r, g.oauth.AuthCodeURL(state, opts...), 302)
		return
	}
	roles, e := grants(g.acl)
	role := roles[user.subject]
	if e != nil || role == "" {
		g.mu.Lock()
		delete(g.active, id)
		g.mu.Unlock()
		w.WriteHeader(403)
		return
	}
	if r.Method != "GET" {
		log.Printf("panelkit attempt subject=%q role=%q method=%q path=%q", user.subject, role, r.Method, r.URL.Path)
	}
	r.Header.Set("Authorization", "Bearer "+g.key)
	g.routes[role].ServeHTTP(w, identify(r, user.subject))
}
func (g *authGate) finish(w http.ResponseWriter, r *http.Request, old string) {
	fail := func() { http.Error(w, "Sign-in denied", 403) }
	state := r.URL.Query().Get("state")
	c, e := r.Cookie(flowCookie)
	if e != nil || state == "" || c.Value != state {
		fail()
		return
	}
	g.mu.Lock()
	f, ok := g.pending[state]
	delete(g.pending, state)
	g.mu.Unlock()
	cookie(w, flowCookie, "", -1)
	if !ok || !time.Now().Before(f.expires) || r.URL.Query().Get("code") == "" {
		fail()
		return
	}
	ctx, cancel := context.WithTimeout(r.Context(), 10*time.Second)
	defer cancel()
	t, e := g.oauth.Exchange(ctx, r.URL.Query().Get("code"), oauth2.VerifierOption(f.verifier))
	if e != nil {
		fail()
		return
	}
	raw, _ := t.Extra("id_token").(string)
	token, e := g.verify.Verify(ctx, raw)
	if e != nil || token.Nonce != f.nonce || token.Subject == "" || !token.Expiry.After(time.Now()) {
		fail()
		return
	}
	var claims struct {
		ACR string `json:"acr"`
		AZP string `json:"azp"`
	}
	if token.Claims(&claims) != nil || g.acr != "" && claims.ACR != g.acr || (len(token.Audience) > 1 || claims.AZP != "") && claims.AZP != g.oauth.ClientID {
		fail()
		return
	}
	roles, e := grants(g.acl)
	if e != nil || roles[token.Subject] == "" {
		fail()
		return
	}
	expiry := time.Now().Add(8 * time.Hour)
	if token.Expiry.Before(expiry) {
		expiry = token.Expiry
	}
	id := oauth2.GenerateVerifier()
	g.mu.Lock()
	delete(g.active, old)
	if len(g.active) >= 10000 {
		g.mu.Unlock()
		w.WriteHeader(429)
		return
	}
	g.active[id] = browserSession{token.Subject, expiry, time.Now().Add(15 * time.Minute)}
	g.mu.Unlock()
	cookie(w, sessionCookie, id, int(time.Until(expiry).Seconds())+1)
	http.Redirect(w, r, "/", 303)
}
