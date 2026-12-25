package main

import (
	"context"
	"net/http/httptest"
	"os"
	"strings"
	"testing"
)

func TestRolesAndForms(t *testing.T) {
	r := Resource{"Orders", []string{"Price", "Stage"}}
	m := Model{Form: map[string]Field{"Price": {Type: "number"}, "Stage": {Type: "select", Options: []string{"Draft"}}}}
	if !validForm(r, m, row{Values: []string{"2", "Draft"}}) || validForm(r, m, row{Values: []string{"NaN", "Draft"}}) || validForm(r, m, row{Values: []string{"2", "bad"}}) {
		t.Fatal("validation")
	}
	c := Config{Resources: []Resource{r}, Models: map[string]Model{"Orders": m}}
	for role, method := range map[string]string{"viewer": "POST", "editor": "DELETE", "unknown": "GET"} {
		c.Role = role
		h := handler(c, nil, "localhost", "test")
		req := httptest.NewRequest(method, "http://localhost/api/Orders", strings.NewReader("{}"))
		req.Header.Set("Authorization", "Bearer test")
		w := httptest.NewRecorder()
		h.ServeHTTP(w, req)
		if w.Code != 403 {
			t.Fatal(role, w.Code)
		}
	}
	c.Role = "editor"
	if !allowed(c, r, "PUT") {
		t.Fatal("editor")
	}
	m.Key = "id"
	c.Models[r.Name] = m
	if allowed(c, r, "PUT") {
		t.Fatal("generated must default read-only")
	}
}
func TestDiscover(t *testing.T) {
	d := os.Getenv("PANELKIT_TEST_DRIVER")
	if d == "" || d == "mongodb" {
		t.Skip()
	}
	ctx := context.Background()
	s, e := connect(ctx, d)
	if e != nil {
		t.Fatal(e)
	}
	defer s.close()
	run := func(q string) {
		t.Helper()
		if _, e := s.db.Exec(q); e != nil {
			t.Fatal(e)
		}
	}
	run("CREATE TABLE pkclients (id INT PRIMARY KEY, name VARCHAR(30), password_hash VARCHAR(60))")
	defer s.db.Exec("DROP TABLE pkclients")
	key := map[string]string{"postgres": "SERIAL", "mysql": "INT AUTO_INCREMENT", "sqlserver": "INT IDENTITY"}[d]
	run("CREATE TABLE pkinvoices (id " + key + " PRIMARY KEY, client_id INT NOT NULL, amount INT, FOREIGN KEY(client_id) REFERENCES pkclients(id))")
	defer s.db.Exec("DROP TABLE pkinvoices")
	run("INSERT INTO pkclients (id,name) VALUES (1,'Maya')")
	c := Config{Models: map[string]Model{}}
	if e = s.inspect(ctx, &c); e != nil {
		t.Fatal(e)
	}
	m := c.Models["pkinvoices"]
	if m.Form["client_id"].Reference != "pkclients" || len(c.Models["pkclients"].Form) != 1 {
		t.Fatal(c)
	}
	m.Writable = true
	r := Resource{"pkinvoices", []string{"client_id", "amount"}}
	if e = s.change(ctx, r, m, "POST", row{Values: []string{"1", "25"}}); e != nil {
		t.Fatal(e)
	}
	rows, e := s.existing(ctx, r, m)
	if e != nil || len(rows) != 1 || rows[0].Values[1] != "25" {
		t.Fatal(rows, e)
	}
}
