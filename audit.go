package main

import (
	"context"
	"encoding/json"
	"log"
	"net/http"
	"time"
)

type actorKey struct{}

func identify(r *http.Request, user string) *http.Request {
	return r.WithContext(context.WithValue(r.Context(), actorKey{}, user))
}

type auditWriter struct {
	http.ResponseWriter
	status int
}

func (a *auditWriter) WriteHeader(code int) { a.status = code; a.ResponseWriter.WriteHeader(code) }
func auditRequest(w http.ResponseWriter, r *http.Request, h http.Handler, role string) {
	if r.Method == "GET" {
		h.ServeHTTP(w, r)
		return
	}
	actor, _ := r.Context().Value(actorKey{}).(string)
	if actor == "" {
		actor = "local-link"
	}
	rec := &auditWriter{w, 200}
	h.ServeHTTP(rec, r)
	line, _ := json.Marshal(map[string]any{"actor": actor, "role": role, "method": r.Method, "path": r.URL.Path, "status": rec.status, "time": time.Now().UTC()})
	log.Printf("panelkit.audit %s", line)
}
