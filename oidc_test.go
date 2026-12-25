package main

import (
	"context"
	"crypto/rand"
	"crypto/rsa"
	"encoding/json"
	"github.com/go-jose/go-jose/v4"
	"github.com/go-jose/go-jose/v4/jwt"
	"golang.org/x/oauth2"
	"net/http"
	"net/http/httptest"
	"net/url"
	"os"
	"path/filepath"
	"testing"
	"time"
)

func TestOIDCFlow(t *testing.T) {
	key, err := rsa.GenerateKey(rand.Reader, 2048)
	if err != nil {
		t.Fatal(err)
	}
	signer, err := jose.NewSigner(jose.SigningKey{Algorithm: jose.RS256, Key: key}, nil)
	if err != nil {
		t.Fatal(err)
	}
	var provider *httptest.Server
	provider = httptest.NewTLSServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		root := "https://" + r.Host
		w.Header().Set("Content-Type", "application/json")
		switch r.URL.Path {
		case "/.well-known/openid-configuration":
			json.NewEncoder(w).Encode(map[string]any{"issuer": root, "authorization_endpoint": root + "/authorize", "token_endpoint": root + "/token", "jwks_uri": root + "/keys", "id_token_signing_alg_values_supported": []string{"RS256"}})
		case "/keys":
			json.NewEncoder(w).Encode(jose.JSONWebKeySet{Keys: []jose.JSONWebKey{{Key: key.Public(), Use: "sig", Algorithm: "RS256"}}})
		case "/token":
			if r.FormValue("code_verifier") == "" {
				http.Error(w, "missing verifier", 400)
				return
			}
			raw, e := jwt.Signed(signer).Claims(map[string]any{"iss": root, "sub": "member", "aud": "example", "acr": "mfa", "exp": time.Now().Add(time.Hour).Unix(), "iat": time.Now().Unix(), "nonce": r.FormValue("code")}).Serialize()
			if e != nil {
				t.Error(e)
			}
			json.NewEncoder(w).Encode(map[string]string{"access_token": "test", "token_type": "Bearer", "id_token": raw})
		}
	}))
	defer provider.Close()
	file := filepath.Join(t.TempDir(), "acl.json")
	update := func(subject string) {
		if e := os.WriteFile(file, []byte(`{"`+subject+`":"viewer"}`), 0600); e != nil {
			t.Fatal(e)
		}
	}
	update("member")
	const origin = "https://panel.example"
	for k, v := range map[string]string{"ISSUER": provider.URL, "ORIGIN": origin, "CLIENT_ID": "example", "CLIENT_SECRET": "test", "GRANTS": file, "ACR": "mfa"} {
		t.Setenv("PANELKIT_"+k, v)
	}
	ctx := context.WithValue(context.Background(), oauth2.HTTPClient, provider.Client())
	gate, e := buildGate(ctx, Config{Resources: []Resource{{"Invoices", []string{"Title"}}}}, nil)
	if e != nil {
		t.Fatal(e)
	}
	send := func(method, path string, cookie *http.Cookie, source string) *httptest.ResponseRecorder {
		r := httptest.NewRequestWithContext(ctx, method, origin+path, nil)
		if cookie != nil {
			r.AddCookie(cookie)
		}
		if source != "" {
			r.Header.Set("Origin", source)
		}
		w := httptest.NewRecorder()
		gate.ServeHTTP(w, r)
		return w
	}
	login := func() *http.Cookie {
		a := send("GET", "/", nil, "")
		loc, e := url.Parse(a.Header().Get("Location"))
		if e != nil || loc.Query().Get("code_challenge_method") != "S256" {
			t.Fatal(a)
		}
		path := "/oidc/callback?state=" + loc.Query().Get("state") + "&code=" + loc.Query().Get("nonce")
		cookie := a.Result().Cookies()[0]
		b := send("GET", path, cookie, "")
		if b.Code != 303 || send("GET", path, cookie, "").Code != 403 {
			t.Fatal("callback", b.Code)
		}
		for _, c := range b.Result().Cookies() {
			if c.Name == sessionCookie && c.Secure && c.HttpOnly {
				return c
			}
		}
		t.Fatal("no session")
		return nil
	}
	id := login()
	if send("GET", "/", id, "").Code != 200 || send("POST", "/api/Invoices", id, origin).Code != 403 || send("POST", "/logout", id, "").Code != 403 {
		t.Fatal("role/origin")
	}
	update("other")
	if send("GET", "/", id, "").Code != 403 {
		t.Fatal("grant removal")
	}
	update("member")
	id = login()
	session := gate.active[id.Value]
	session.idle = time.Now().Add(-time.Minute)
	gate.active[id.Value] = session
	if send("GET", "/api/Invoices", id, "").Code != 401 {
		t.Fatal("idle")
	}
	id = login()
	if send("POST", "/logout", id, origin).Code != 200 || send("GET", "/api/Invoices", id, "").Code != 401 {
		t.Fatal("logout")
	}
}
