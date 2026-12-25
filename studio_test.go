package main

import (
	"context"
	"golang.org/x/crypto/bcrypt"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)

func TestAccountFlow(t *testing.T) {
	hash, _ := bcrypt.GenerateFromPassword([]byte("test password"), bcrypt.MinCost)
	h := multi(Config{Resources: []Resource{{"Clients", []string{"Name"}}}}, nil, "localhost", accounts{"reader": {"viewer", string(hash)}})
	send := func(path, body string, cookie *http.Cookie) *httptest.ResponseRecorder {
		req := httptest.NewRequest("POST", "http://localhost"+path, strings.NewReader(body))
		req.Header.Set("Origin", "http://localhost")
		req.Header.Set("Content-Type", "application/x-www-form-urlencoded")
		if cookie != nil {
			req.AddCookie(cookie)
		}
		w := httptest.NewRecorder()
		h.ServeHTTP(w, req)
		return w
	}
	if send("/login", "name=reader&password=no", nil).Code != 401 {
		t.Fatal("invalid login")
	}
	w := send("/login", "name=reader&password=test+password", nil)
	if w.Code != 303 {
		t.Fatal(w.Code)
	}
	cookie := w.Result().Cookies()[0]
	if !cookie.HttpOnly || send("/api/Clients", "", cookie).Code != 403 {
		t.Fatal("reader granted write")
	}
	send("/logout", "", cookie)
	if send("/api/Clients", "", cookie).Code != 401 {
		t.Fatal("logout failed")
	}
}
func TestPagesAndAttachments(t *testing.T) {
	req := httptest.NewRequest("GET", "/?offset=7&limit=8", nil)
	ctx, ok := paginate(req, context.Background())
	if !ok {
		t.Fatal("window")
	}
	for _, d := range []string{"postgres", "mysql", "sqlserver"} {
		q := (&store{driver: d}).paged(ctx, "SELECT id FROM example ORDER BY id")
		if !strings.Contains(q, "OFFSET 7") || !strings.Contains(q, "8") {
			t.Fatal(q)
		}
	}
	if validUpload("{}", false) || !validUpload(`{"name":"test.txt","data":"SGVsbG8="}`, false) || validUpload(`{"name":"test.png","data":"SGVsbG8="}`, true) {
		t.Fatal("file validation")
	}
}
