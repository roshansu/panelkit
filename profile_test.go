package main

import (
	"encoding/json"
	"net/http/httptest"
	"strings"
	"testing"
)

func TestPrivateInbox(t *testing.T) {
	t.Setenv("PANELKIT_STATE_DIR", t.TempDir())
	call := func(user, role, body string, want int) profile {
		h := handler(Config{Role: role}, nil, "localhost", "test")
		method := "GET"
		if body != "" {
			method = "POST"
		}
		req := httptest.NewRequest(method, "http://localhost/_panel/profile", strings.NewReader(body))
		req.Header.Set("Authorization", "Bearer test")
		res := httptest.NewRecorder()
		h.ServeHTTP(res, identify(req, user))
		if res.Code != want {
			t.Fatal(res.Code, res.Body.String())
		}
		var result profile
		if want == 200 {
			if e := json.Unmarshal(res.Body.Bytes(), &result); e != nil {
				t.Fatal(e)
			}
		}
		return result
	}
	call("alex", "admin", `{"op":"notify","message":"Saved"}`, 200)
	if len(call("alex", "admin", "", 200).Events) != 1 || len(call("pat", "admin", "", 200).Events) != 0 {
		t.Fatal("incorrect isolation")
	}
	call("alex", "admin", `{"op":"read","id":"*"}`, 200)
	if !call("alex", "admin", "", 200).Events[0].Read {
		t.Fatal("read not saved")
	}
	reducer := `{"op":"install","pack":{"id":"squares","name":"Squares","version":"1.0.0","wasm":"AGFzbQEAAAABBwFgAnx8AXwDAgEABwgBBHN0ZXAAAAoMAQoAIAAgASABoqAL","widgets":[{"op":"wasm","name":"Squares"}]}}`
	call("pat", "viewer", reducer, 403)
	call("alex", "admin", strings.Replace(reducer, "AGFzbQ", "invalid", 1), 400)
	call("alex", "admin", reducer, 200)
	if call("alex", "admin", "", 200).Installed["squares"].Wasm == "" {
		t.Fatal("missing executable")
	}
	call("alex", "admin", `{"op":"uninstall","id":"squares"}`, 200)
	cmd := `{"op":"install","pack":{"id":"desk","name":"Desk","version":"1.0.0","widgets":[{"op":"bars","name":"Counts"}]}}`
	call("pat", "viewer", cmd, 403)
	call("alex", "admin", cmd, 200)
	if len(call("alex", "admin", "", 200).Installed) != 1 {
		t.Fatal("plugin missing")
	}
	call("alex", "admin", `{"op":"uninstall","id":"desk"}`, 200)
	call("alex", "admin", `{"op":"delete","id":"*"}`, 200)
	p := call("alex", "admin", "", 200)
	if len(p.Events)+len(p.Installed) != 0 {
		t.Fatal("cleanup")
	}
}
