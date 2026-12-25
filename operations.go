package main

import (
	"context"
	"errors"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"
)

// Keep the database open until outstanding requests have drained.
func serveUntilStopped(server *http.Server, serve func() error) error {
	stop, cancel := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
	defer cancel()
	finished := make(chan error, 1)
	go func() { finished <- serve() }()
	select {
	case err := <-finished:
		return err
	case <-stop.Done():
		ctx, done := context.WithTimeout(context.Background(), 30*time.Second)
		defer done()
		if err := server.Shutdown(ctx); err != nil {
			server.Close()
			return err
		}
		if err := <-finished; !errors.Is(err, http.ErrServerClosed) {
			return err
		}
		return nil
	}
}

func (s *store) ping(ctx context.Context) error {
	if s == nil {
		return errors.New("store unavailable")
	}
	if s.db != nil {
		return s.db.PingContext(ctx)
	}
	if s.client != nil {
		return s.client.Ping(ctx, nil)
	}
	return errors.New("store unavailable")
}

// Called only after the gate has checked the HTTPS host and method.
func probe(w http.ResponseWriter, r *http.Request, s *store) bool {
	if r.Method != http.MethodGet {
		return false
	}
	switch r.URL.Path {
	case "/_panel/live":
	case "/_panel/ready":
		ctx, cancel := context.WithTimeout(r.Context(), 2*time.Second)
		defer cancel()
		if s.ping(ctx) != nil {
			w.WriteHeader(http.StatusServiceUnavailable)
			return true
		}
	default:
		return false
	}
	w.WriteHeader(http.StatusNoContent)
	return true
}
