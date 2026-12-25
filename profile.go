package main

import (
	"context"
	"crypto/sha256"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"path/filepath"
	"strings"
	"sync"
	"time"

	"github.com/google/uuid"
)

type notification struct {
	ID      string `json:"id"`
	Message string `json:"message"`
	At      string `json:"at"`
	Read    bool   `json:"read"`
}
type installation struct {
	Script   string   `json:"script,omitempty"`
	Hooks    []string `json:"hooks,omitempty"`
	Resource string   `json:"resource,omitempty"`
	Action   string   `json:"action,omitempty"`
	Wasm     string   `json:"wasm,omitempty"`
	ID       string   `json:"id"`
	Name     string   `json:"name"`
	Version  string   `json:"version"`
	Widgets  []struct {
		Name string `json:"name"`
		Op   string `json:"op"`
	} `json:"widgets"`
}
type profile struct {
	Events    []notification          `json:"events"`
	Installed map[string]installation `json:"installed"`
}

var profileMu [256]sync.Mutex

func profileFile(actor string) string {
	dir := os.Getenv("PANELKIT_STATE_DIR")
	if dir == "" {
		dir = ".panelkit-state"
	}
	return filepath.Join(dir, fmt.Sprintf("%x.json", sha256.Sum256([]byte(os.Getenv("PANELKIT_ISSUER")+"\x00"+actor))))
}
func readProfile(path string) (profile, error) {
	var p profile
	data, e := os.ReadFile(path)
	if e == nil {
		if e = json.Unmarshal(data, &p); e != nil {
			return p, e
		}
	} else if !os.IsNotExist(e) {
		return p, e
	}
	if p.Installed == nil {
		p.Installed = map[string]installation{}
	}
	if p.Events == nil {
		p.Events = []notification{}
	}
	return p, nil
}
func privateWrite(path string, value any) error {
	b, e := json.MarshalIndent(value, "", "  ")
	if e != nil {
		return e
	}
	dir := filepath.Dir(path)
	if e = os.MkdirAll(dir, 0700); e != nil {
		return e
	}
	f, e := os.CreateTemp(dir, ".partial-")
	if e != nil {
		return e
	}
	defer os.Remove(f.Name())
	_, e = f.Write(b)
	if e == nil {
		e = f.Sync()
	}
	closeErr := f.Close()
	if e != nil {
		return e
	}
	if closeErr != nil {
		return closeErr
	}
	return os.Rename(f.Name(), path)
}
func (p *profile) add(msg string) {
	p.Events = append([]notification{{uuid.NewString(), msg, time.Now().UTC().Format(time.RFC3339Nano), false}}, p.Events...)
	if len(p.Events) > 200 {
		p.Events = p.Events[:200]
	}
}
func personal(mux *http.ServeMux, key, role string, s *store, disabled bool) {
	mux.HandleFunc("/_panel/profile", func(w http.ResponseWriter, r *http.Request) {
		if r.Header.Get("Authorization") != "Bearer "+key {
			w.WriteHeader(403)
			return
		}
		actor, _ := r.Context().Value(actorKey{}).(string)
		if actor == "" {
			actor = "link:" + role
		} else {
			actor = "user:" + actor
		}
		path := profileFile(actor)
		lock := &profileMu[sha256.Sum256([]byte(path))[0]]
		lock.Lock()
		defer lock.Unlock()
		ctx, cancel := context.WithTimeout(r.Context(), 10*time.Second)
		defer cancel()
		p, rev, e := s.loadInbox(ctx, path)
		if e != nil {
			http.Error(w, "Cannot read profile", 500)
			return
		}
		switch r.Method {
		case "GET":
		case "POST":
			var cmd struct {
				Op, ID, Message string
				Pack            installation
			}
			if json.NewDecoder(http.MaxBytesReader(w, r.Body, 32768)).Decode(&cmd) != nil {
				w.WriteHeader(400)
				return
			}
			switch cmd.Op {
			case "notify":
				if len(cmd.Message) > 512 || strings.TrimSpace(cmd.Message) == "" {
					w.WriteHeader(400)
					return
				}
				p.add(cmd.Message)
			case "read", "delete":
				keep := p.Events[:0]
				for _, entry := range p.Events {
					if cmd.ID == "*" || cmd.ID == entry.ID {
						if cmd.Op == "delete" {
							continue
						}
						entry.Read = true
					}
					keep = append(keep, entry)
				}
				p.Events = keep
			case "install", "uninstall":
				if role != "admin" {
					w.WriteHeader(403)
					return
				}
				if cmd.Op == "install" {
					a := cmd.Pack
					if disabled && (a.Script != "" || a.Wasm != "") {
						w.WriteHeader(403)
						return
					}
					if !identifier.MatchString(a.ID) || len(a.Name) > 80 || len(a.Version) > 32 || len(a.Widgets) == 0 && a.Script == "" || len(a.Widgets) > 20 || len(p.Installed) >= 100 && p.Installed[a.ID].ID == "" {
						w.WriteHeader(400)
						return
					}
					if a.Script != "" {
						if len(a.Script) > 16384 || len(a.Hooks) < 1 || len(a.Hooks) > 3 || a.Wasm != "" {
							w.WriteHeader(400)
							return
						}
						for _, h := range a.Hooks {
							if h != "widget" && (h != "action" && h != "validate" || !identifier.MatchString(a.Resource)) || h == "action" && (len(a.Action) == 0 || len(a.Action) > 60) {
								w.WriteHeader(400)
								return
							}
						}
					}
					hasReducer := false
					for _, v := range a.Widgets {
						switch v.Op {
						case "script":
							if a.Script == "" {
								w.WriteHeader(400)
								return
							}
						case "wasm":
							hasReducer = true
						case "sum", "count", "distinct", "avg", "bars", "ring":
						default:
							w.WriteHeader(400)
							return
						}
					}
					if hasReducer || a.Wasm != "" {
						bytes, err := base64.StdEncoding.DecodeString(a.Wasm)
						if !hasReducer || err != nil || len(bytes) < 8 || len(bytes) > 8192 || string(bytes[:8]) != "\x00asm\x01\x00\x00\x00" {
							w.WriteHeader(400)
							return
						}
					}
					p.Installed[a.ID] = a
					p.add("Installed " + a.Name + " " + a.Version)
				} else {
					delete(p.Installed, cmd.ID)
					p.add("Removed " + cmd.ID)
				}
			default:
				w.WriteHeader(400)
				return
			}
			if e = s.saveInbox(ctx, path, p, rev); e != nil {
				if e == errConflict {
					w.WriteHeader(409)
					return
				}
				http.Error(w, "Cannot persist profile", 500)
				return
			}
		default:
			w.WriteHeader(405)
			return
		}
		if disabled {
			for k, v := range p.Installed {
				if v.Script != "" || v.Wasm != "" {
					delete(p.Installed, k)
				}
			}
		}
		if role != "admin" {
			p.Installed = nil
		}
		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(p)
	})
	mux.HandleFunc("GET /_panel/registry", func(w http.ResponseWriter, r *http.Request) {
		if role != "admin" || r.Header.Get("Authorization") != "Bearer "+key {
			w.WriteHeader(403)
			return
		}
		channel, err := readChannel()
		if err != nil || channel.Base == "" {
			w.WriteHeader(204)
			return
		}
		b, err := signedAsset(channel, "registry", 1<<20)
		if err != nil || !json.Valid(b) {
			http.Error(w, "Cannot verify plugin index", 502)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		w.Write(b)
	})
}
