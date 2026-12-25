package main

import (
	"context"
	"github.com/google/uuid"
	"net/http/httptest"
	"os"
	"strings"
	"testing"
)

func TestQueries(t *testing.T) {
	r := Resource{"Customers", []string{"Name", "City"}}
	for driver, token := range map[string]string{"postgres": "$3", "mysql": "?", "sqlserver": "@p3"} {
		s := store{driver: driver}
		for _, op := range []string{"POST", "PUT"} {
			q := s.query(r, op)
			if !strings.Contains(q, token) || !strings.Contains(q, "pk_customers") {
				t.Fatal(q)
			}
		}
	}
	r.Fields[0] = "x;y"
	if validate(Config{Resources: []Resource{r}}) == nil {
		t.Fatal("invalid identifier")
	}
}
func TestAccess(t *testing.T) {
	h := handler(Config{Resources: []Resource{{"Items", []string{"Name"}}}}, nil, "localhost", "key")
	for _, tc := range []struct {
		auth   string
		status int
	}{{"", 403}, {"Bearer key", 400}} {
		req := httptest.NewRequest("POST", "http://localhost/api/Items", strings.NewReader("{}"))
		req.Header.Set("Authorization", tc.auth)
		w := httptest.NewRecorder()
		h.ServeHTTP(w, req)
		if w.Code != tc.status {
			t.Fatal(w.Code)
		}
	}
}
func TestRoundTrip(t *testing.T) {
	driver := os.Getenv("PANELKIT_TEST_DRIVER")
	if driver == "" {
		t.Skip("requires disposable database")
	}
	ctx := context.Background()
	s, e := connect(ctx, driver)
	if e != nil {
		t.Fatal(e)
	}
	defer s.close()
	r := Resource{"Test" + strings.ReplaceAll(uuid.NewString(), "-", ""), []string{"Name", "City"}}
	check := func(e error) {
		t.Helper()
		if e != nil {
			t.Fatal(e)
		}
	}
	check(s.write(ctx, r, "prepare", row{}))
	if s.db != nil {
		defer s.db.Exec("DROP TABLE pk_" + strings.ToLower(r.Name))
	} else {
		defer s.collection(r).Drop(ctx)
	}
	v := row{Values: []string{"Eve's", "Paris"}}
	check(s.write(ctx, r, "POST", v))
	a, e := s.list(ctx, r)
	check(e)
	if len(a) != 1 || a[0].Values[0] != v.Values[0] {
		t.Fatal(a)
	}
	v = a[0]
	v.Values[1] = "Rome"
	check(s.write(ctx, r, "PUT", v))
	a, e = s.list(ctx, r)
	check(e)
	if len(a) != 1 || a[0].Values[1] != "Rome" {
		t.Fatal(a)
	}
	check(s.write(ctx, r, "DELETE", row{ID: v.ID}))
	a, e = s.list(ctx, r)
	check(e)
	if len(a) != 0 {
		t.Fatal(a)
	}
}
