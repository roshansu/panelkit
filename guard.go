package main

import (
	"encoding/json"
	"io"
	"net/http"
	"sync"
	"time"
)

// Bound concurrent interactive requests independently of the connection pool.
type admission struct {
	slots  chan struct{}
	mu     sync.Mutex
	window time.Time
	starts int
}

func newAdmission() *admission { return &admission{slots: make(chan struct{}, 96)} }
func (a *admission) startLogin(now time.Time) bool {
	a.mu.Lock()
	defer a.mu.Unlock()
	if !now.Before(a.window) {
		a.starts = 0
		a.window = now.Add(time.Minute)
	}
	if a.starts >= 360 {
		return false
	}
	a.starts++
	return true
}
func oneJSON(w http.ResponseWriter, r *http.Request, n int64, v any) bool {
	reader := http.MaxBytesReader(w, r.Body, n)
	d := json.NewDecoder(reader)
	if d.Decode(v) != nil {
		return false
	}
	var extra json.RawMessage
	return d.Decode(&extra) == io.EOF
}
func responsePolicy(w http.ResponseWriter) {
	h := w.Header()
	h.Set("X-Content-Type-Options", "nosniff")
	h.Set("Referrer-Policy", "no-referrer")
	h.Set("X-Frame-Options", "DENY")
	h.Set("Permissions-Policy", "camera=(), microphone=(), geolocation=()")
	h.Set("Cross-Origin-Resource-Policy", "same-origin")
	h.Set("Cache-Control", "no-store")
}
