package main

import (
	"net/http/httptest"
	"strings"
	"testing"
	"time"
)

func TestJSONBoundary(t *testing.T) {
	for _, c := range []struct {
		body string
		ok   bool
	}{{"{} ", true}, {"{}{}", false}, {"{} trailing", false}, {"{}         ", false}} {
		req := httptest.NewRequest("POST", "/", strings.NewReader(c.body))
		if oneJSON(httptest.NewRecorder(), req, 8, &struct{}{}) != c.ok {
			t.Fatal("unexpected JSON acceptance", c.body)
		}
	}
}
func TestAdmissionAndProbes(t *testing.T) {
	a := newAdmission()
	now := time.Now()
	for i := 0; i < 360; i++ {
		if !a.startLogin(now) {
			t.Fatal("premature refusal")
		}
	}
	if a.startLogin(now) || !a.startLogin(now.Add(time.Minute)) {
		t.Fatal("login budget")
	}
	for i := 0; i < cap(a.slots); i++ {
		a.slots <- struct{}{}
	}
	g := authGate{host: "example.test", guard: a}
	for path, want := range map[string]int{"/_panel/live": 204, "/": 503} {
		res := httptest.NewRecorder()
		g.ServeHTTP(res, httptest.NewRequest("GET", "https://example.test"+path, nil))
		if res.Code != want || res.Header().Get("Cache-Control") != "no-store" || res.Header().Get("Cross-Origin-Resource-Policy") != "same-origin" {
			t.Fatal(path, res.Code)
		}
	}
}
