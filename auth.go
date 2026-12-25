package main

import (
	"bufio"
	"encoding/json"
	"errors"
	"fmt"
	"github.com/google/uuid"
	"golang.org/x/crypto/bcrypt"
	"net/http"
	"os"
	"sync"
	"time"
)

const accountFile = ".panelkit-users.json"

type account struct {
	Role string
	Hash string
}
type accounts map[string]account

func readAccounts() (accounts, error) {
	b, e := os.ReadFile(accountFile)
	if e != nil {
		return nil, e
	}
	a := accounts{}
	if json.Unmarshal(b, &a) != nil || a == nil {
		return nil, errors.New("invalid account file")
	}
	for _, u := range a {
		if u.Role != "viewer" && u.Role != "editor" && u.Role != "admin" {
			return nil, errors.New("invalid role")
		}
	}
	return a, nil
}
func userCommand(args []string) error {
	if len(args) != 2 || !identifier.MatchString(args[0]) {
		return errors.New("user NAME viewer|editor|admin|remove (password via stdin)")
	}
	a, e := readAccounts()
	if os.IsNotExist(e) {
		a = accounts{}
	} else if e != nil {
		return e
	}
	name, role := args[0], args[1]
	switch role {
	case "remove":
		delete(a, name)
	case "viewer", "editor", "admin":
		fmt.Fprintln(os.Stderr, "Reading password from stdin (12–72 bytes). Use a password manager pipe to avoid echo.")
		scan := bufio.NewScanner(os.Stdin)
		if !scan.Scan() || len(scan.Bytes()) < 12 || len(scan.Bytes()) > 72 {
			return errors.New("invalid password length")
		}
		h, e := bcrypt.GenerateFromPassword(scan.Bytes(), 12)
		if e != nil {
			return e
		}
		a[name] = account{role, string(h)}
	default:
		return errors.New("unknown role")
	}
	data, _ := json.Marshal(a)
	f, e := os.CreateTemp(".", ".panelkit-users-*")
	if e != nil {
		return e
	}
	defer os.Remove(f.Name())
	_, e = f.Write(data)
	if closeErr := f.Close(); closeErr != nil {
		return closeErr
	}
	if e != nil {
		return e
	}
	return os.Rename(f.Name(), accountFile)
}

type session struct {
	User  string
	Until time.Time
}

func multi(c Config, s *store, host string, a accounts) http.Handler {
	cookieName := "pkSession" + uuid.NewString()
	sessions := map[string]session{}
	routes := map[string]http.Handler{}
	internal := uuid.NewString()
	for _, u := range a {
		cc := c
		cc.Role = u.Role
		cc.Multi = true
		routes[u.Role] = handler(cc, s, host, internal)
	}
	var mu sync.Mutex
	attempts := 0
	reset := time.Now()
	dummy, _ := bcrypt.GenerateFromPassword([]byte(uuid.NewString()), 12)
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Cache-Control", "no-store")
		w.Header().Set("X-Frame-Options", "DENY")
		if r.Host != host || r.Method != "GET" && r.Header.Get("Origin") != "http://"+host {
			w.WriteHeader(403)
			return
		}
		if r.URL.Path == "/login" && r.Method == "POST" {
			mu.Lock()
			if time.Since(reset) > time.Minute {
				attempts = 0
				reset = time.Now()
			}
			attempts++
			blocked := attempts > 20
			mu.Unlock()
			if blocked {
				http.Error(w, "Try again in a minute", 429)
				return
			}
			r.Body = http.MaxBytesReader(w, r.Body, 4096)
			name := r.FormValue("name")
			u, ok := a[name]
			hash := []byte(u.Hash)
			if !ok {
				hash = dummy
			}
			if bcrypt.CompareHashAndPassword(hash, []byte(r.FormValue("password"))) != nil || !ok {
				http.Error(w, "Sign-in failed. Go back and retry.", 401)
				return
			}
			id := uuid.NewString()
			mu.Lock()
			for k, v := range sessions {
				if time.Now().After(v.Until) {
					delete(sessions, k)
				}
			}
			sessions[id] = session{name, time.Now().Add(8 * time.Hour)}
			mu.Unlock()
			http.SetCookie(w, &http.Cookie{Name: cookieName, Value: id, HttpOnly: true, SameSite: http.SameSiteStrictMode, Path: "/", MaxAge: 28800})
			http.Redirect(w, r, "/", 303)
			return
		}
		cookie, _ := r.Cookie(cookieName)
		id := ""
		if cookie != nil {
			id = cookie.Value
		}
		mu.Lock()
		login, ok := sessions[id]
		if r.URL.Path == "/logout" && r.Method == "POST" {
			delete(sessions, id)
			mu.Unlock()
			http.Redirect(w, r, "/", 303)
			return
		}
		mu.Unlock()
		if !ok || time.Now().After(login.Until) {
			if r.URL.Path == "/" && r.Method == "GET" {
				w.Header().Set("Content-Type", "text/html;charset=utf-8")
				fmt.Fprint(w, loginPage)
				return
			}
			http.Error(w, "Sign in again", 401)
			return
		}
		r.Header.Set("Authorization", "Bearer "+internal)
		routes[a[login.User].Role].ServeHTTP(w, identify(r, login.User))
	})
}

const loginPage = `<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><title>PanelKit · Sign in</title><style>body{display:grid;place-items:center;background:#f4f5fb;height:95vh;font:16px system-ui;color:#222539}form{padding:32px;border:1px solid #dedfeb;border-radius:18px;background:white;width:min(320px,75vw)}input,button{width:100%;display:block;padding:12px;box-sizing:border-box;margin:8px 0 18px;border:1px solid #dadce7;border-radius:8px;font:inherit}button{background:#5146cd;color:white}b{color:#5146cd}</style><form method="post" action="/login"><b>◩ PanelKit</b><h1>Sign in</h1><label>Username<input autocomplete="username" name="name" required></label><label>Password<input type="password" name="password" autocomplete="current-password" required></label><button>Sign in</button></form>`
