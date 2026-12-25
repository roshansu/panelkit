package main

import (
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)

func TestHealthEndpoints(t *testing.T) {
	for path, status := range map[string]int{"/_panel/live": 204, "/_panel/ready": 503} {
		req := httptest.NewRequest("GET", "https://admin.test"+path, nil)
		res := httptest.NewRecorder()
		gate := authGate{host: "admin.test"}
		gate.ServeHTTP(res, req)
		if res.Code != status || res.Body.Len() != 0 {
			t.Fatal(path, res.Code)
		}
		req.Host = "other.test"
		res = httptest.NewRecorder()
		gate.ServeHTTP(res, req)
		if res.Code != 403 {
			t.Fatal("unexpected host accepted")
		}
	}
}
func TestPluginKillSwitch(t *testing.T) {
	t.Setenv("PANELKIT_DISABLE_EXECUTABLES", "1")
	t.Setenv("PANELKIT_STATE_DIR", t.TempDir())
	router := handler(Config{Role: "admin"}, nil, "localhost", "key")
	req := httptest.NewRequest("POST", "http://localhost/_panel/profile", strings.NewReader(`{"op":"install","pack":{"id":"tools","name":"Tools","version":"1.0.0","script":"()=>true","resource":"Orders","hooks":["validate"],"widgets":[]}}`))
	req.Header.Set("Authorization", "Bearer key")
	res := httptest.NewRecorder()
	router.ServeHTTP(res, req)
	if res.Code != http.StatusForbidden {
		t.Fatal(res.Code)
	}
}
