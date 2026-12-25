package main

import (
	"context"
	"encoding/json"
	"errors"
	"flag"
	"fmt"
	"github.com/google/uuid"
	"net"
	"net/http"
	"os"
	"strings"
	"time"
)

func serve(prepare bool, args []string) error {
	flags := flag.NewFlagSet("serve", flag.ContinueOnError)
	production := flags.Bool("oidc", false, "require HTTPS and OIDC")
	gen := flags.Bool("generated", false, "use generated config")
	role := flags.String("role", "", "role")
	if err := flags.Parse(args); err != nil {
		return err
	}
	if flags.NArg() != 0 {
		return errors.New("unexpected arguments")
	}
	path := "panelkit.json"
	if *gen {
		path = "panelkit.generated.json"
	}
	b, err := os.ReadFile(path)
	if err != nil {
		return err
	}
	var c Config
	if err = json.Unmarshal(b, &c); err != nil {
		return err
	}
	if err = validate(c); err != nil {
		return err
	}
	if err = checkModels(c); err != nil {
		return err
	}
	if *role != "" {
		c.Role = *role
	}
	if c.Role == "" {
		c.Role = "admin"
	}
	if c.Role != "admin" && c.Role != "editor" && c.Role != "viewer" {
		return errors.New("unknown role")
	}

	if prepare {
		for _, r := range c.Resources {
			if c.Models[r.Name].Key != "" {
				return errors.New("prepare only supports managed tables")
			}
		}
	}
	ctx, cancel := context.WithTimeout(context.Background(), 20*time.Second)
	defer cancel()
	s, err := connect(ctx, c.Database)
	if err != nil {
		return err
	}
	defer s.close()
	if err = s.prepareInbox(ctx); err != nil {
		return fmt.Errorf("prepare inbox (or set PANELKIT_INBOX=file): %w", err)
	}
	if prepare {
		for _, r := range c.Resources {
			if err = s.write(ctx, r, "prepare", row{}); err != nil {
				return fmt.Errorf("cannot prepare %s", r.Name)
			}
		}
		fmt.Println("Ready. MongoDB collections are created on first insert.")
		return nil
	}
	if *production || os.Getenv("PANELKIT_ISSUER") != "" {
		if *role != "" {
			return errors.New("role override disabled in OIDC mode")
		}
		return serveOIDC(c, s)
	}
	l, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		return err
	}
	host, key := l.Addr().String(), uuid.NewString()
	defer l.Close()
	routes := handler(c, s, host, key)
	a, err := readAccounts()
	if err == nil {
		if len(a) == 0 || *role != "" {
			return errors.New("add users and omit --role in multi-user mode")
		}
		routes = multi(c, s, host, a)
		fmt.Printf("Open http://%s/\n", host)
	} else if !os.IsNotExist(err) || c.Multi {
		return errors.New("account file missing or invalid")
	} else {
		fmt.Printf("Open http://%s/#%s\n", host, key)
	}
	server := http.Server{Handler: routes, ReadHeaderTimeout: 5 * time.Second, ReadTimeout: 15 * time.Second, WriteTimeout: 30 * time.Second}
	return serveUntilStopped(&server, func() error { return server.Serve(l) })
}
func handler(c Config, s *store, host, key string) http.Handler {
	mux := http.NewServeMux()
	c.DisableExecutables = c.DisableExecutables || os.Getenv("PANELKIT_DISABLE_EXECUTABLES") == "1"
	personal(mux, key, c.Role, s, c.DisableExecutables)
	visible := c
	visible.Resources = []Resource{}
	visible.Models = map[string]Model{}
	for _, r := range c.Resources {
		if allowed(c, r, "GET") {
			visible.Resources = append(visible.Resources, r)
			visible.Models[r.Name] = c.Models[r.Name]
		}
	}
	cfg, _ := json.Marshal(visible)
	mux.HandleFunc("GET /{$}", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "text/html; charset=utf-8")
		nonce := uuid.NewString()
		w.Header().Set("Content-Security-Policy", fmt.Sprintf("default-src 'none'; style-src 'unsafe-inline'; worker-src blob:; script-src 'wasm-unsafe-eval' 'nonce-%s'; img-src data: blob:; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'", nonce))
		fmt.Fprint(w, strings.Replace(strings.Replace(page, "<script>", "<script nonce=\""+nonce+"\">", 1), "__CONFIG__", string(cfg), 1))
	})
	for _, resource := range c.Resources {
		mux.HandleFunc("/api/"+resource.Name, func(w http.ResponseWriter, r *http.Request) {
			if r.Header.Get("Authorization") != "Bearer "+key || !allowed(c, resource, r.Method) {
				http.Error(w, "Access denied", 403)
				return
			}
			ctx, cancel := context.WithTimeout(r.Context(), 10*time.Second)
			defer cancel()
			m := c.Models[resource.Name]
			switch r.Method {
			case "GET":
				ctx, valid := paginate(r, ctx)
				if !valid {
					http.Error(w, "Invalid page", 400)
					return
				}
				var rows []row
				var err error
				if m.Key != "" {
					rows, err = s.existing(ctx, resource, m)
				} else {
					rows, err = s.list(ctx, resource)
				}
				if err != nil {
					http.Error(w, "Cannot load records. Check schema and run panelkit prepare.", 500)
					return
				}
				w.Header().Set("Content-Type", "application/json")
				json.NewEncoder(w).Encode(rows)
			case "POST", "PUT", "DELETE":
				var rec row
				var err error
				if !oneJSON(w, r, 2097152, &rec) {
					http.Error(w, "Invalid JSON", 400)
					return
				}
				if r.Method != "POST" && (rec.ID == "" || m.Key == "" && uuid.Validate(rec.ID) != nil) {
					err = errors.New("id")
				}
				n := len(resource.Fields)
				if r.Method == "DELETE" {
					n = 0
				}
				if err != nil || len(rec.Values) != n || n > 0 && !validForm(resource, m, rec) {
					http.Error(w, "Invalid record", 400)
					return
				}
				if m.Key == "" && n > 0 && !s.references(ctx, c, resource, rec) {
					http.Error(w, "Invalid relation", 400)
					return
				}
				if m.Key != "" {
					err = s.change(ctx, resource, m, r.Method, rec)
				} else {
					err = s.write(ctx, resource, r.Method, rec)
				}
				if err != nil {
					http.Error(w, "Save failed. Refresh and check database permissions.", 409)
					return
				}
				w.WriteHeader(204)
			default:
				w.WriteHeader(405)
			}
		})
	}
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Host != host {
			w.WriteHeader(403)
			return
		}
		responsePolicy(w)
		auditRequest(w, r, mux, c.Role)
	})
}
