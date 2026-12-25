package main

import (
	"encoding/json"
	"errors"
	"math"
	"net/mail"
	"slices"
	"strconv"
	"strings"
	"time"
)

func allowed(c Config, r Resource, op string) bool {
	m := c.Models[r.Name]
	role := c.Role
	if role == "" {
		role = "admin"
	}
	if len(m.Roles) > 0 && !slices.Contains(m.Roles, role) {
		return false
	}
	if role != "viewer" && role != "editor" && role != "admin" {
		return false
	}
	if op == "GET" {
		return true
	}
	if m.Key != "" && (!m.Writable || c.Database == "mongodb") {
		return false
	}
	return role == "admin" || role == "editor" && (op == "POST" || op == "PUT")
}
func validForm(r Resource, m Model, v row) bool {
	if len(v.Values) != len(r.Fields) {
		return false
	}
	for i, x := range v.Values {
		f := m.Form[r.Fields[i]]
		if (f.Type == "image" || f.Type == "file") && x != "" {
			if !validUpload(x, f.Type == "image") {
				return false
			}
			continue
		}
		if len(x) > 4096 {
			return false
		}
		if strings.TrimSpace(x) == "" {
			if f.Optional && x == "" {
				continue
			}
			return false
		}
		switch f.Type {
		case "repeater":
			var parts []string
			if json.Unmarshal([]byte(x), &parts) != nil || parts == nil || len(parts) > 100 || len(parts) == 0 && !f.Optional {
				return false
			}
			for _, part := range parts {
				if strings.TrimSpace(part) == "" {
					return false
				}
			}
		case "number":
			n, e := strconv.ParseFloat(x, 64)
			if e != nil || math.IsNaN(n) || math.IsInf(n, 0) {
				return false
			}
		case "date":
			if _, e := time.Parse("2006-01-02", x); e != nil {
				return false
			}
		case "toggle":
			if x != "true" && x != "false" {
				return false
			}
		case "email":
			a, e := mail.ParseAddress(x)
			if e != nil || a.Address != x {
				return false
			}
		case "select":
			if f.Reference == "" && !slices.Contains(f.Options, x) {
				return false
			}
		}
	}
	return true
}
func checkModels(c Config) error {
	for _, r := range c.Resources {
		m := c.Models[r.Name]
		if m.Key != "" && !(m.Key == "_id" && c.Database == "mongodb") && !identifier.MatchString(m.Key) {
			return errors.New("invalid primary key")
		}
		for _, f := range r.Fields {
			if strings.EqualFold(m.Key, f) {
				return errors.New("key cannot be writable")
			}
		}
	}
	return nil
}
