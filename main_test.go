package main

import (
	"os"
	"path/filepath"
	"strings"
	"testing"
)

func TestSetup(t *testing.T) {
	for _, x := range []struct{ file, content, id string }{
		{"pom.xml", "org.springframework.boot", "spring-boot"},
		{"package.json", `{"dependencies":{"express":"5"}}`, "express"},
		{"package.json", `{"dependencies":{"next":"16"}}`, "nextjs"},
		{"package.json", `{"dependencies":{"@nestjs/core":"11"}}`, "nestjs"},
		{"App.csproj", "Microsoft.NET.Sdk.Web", "aspnet"},
	} {
		t.Run(x.id, func(t *testing.T) {
			t.Chdir(t.TempDir())
			if err := os.WriteFile(x.file, []byte(x.content), 0600); err != nil {
				t.Fatal(err)
			}
			if d := detect(); len(d) != 1 || d[0].Framework != x.id {
				t.Fatal(d)
			}
			a := []string{"init", "--framework", x.id}
			if err := run(a); err != nil {
				t.Fatal(err)
			}
			if run(a) == nil {
				t.Fatal("overwrote config")
			}
			if err := run([]string{"preview"}); err != nil {
				t.Fatal(err)
			}
			paths, _ := filepath.Glob("panelkit-*.html")
			b, err := os.ReadFile(paths[0])
			if err != nil || strings.Contains(string(b), "__CONFIG__") || !strings.Contains(string(b), x.id) {
				t.Fatal("invalid preview")
			}
		})
	}
}
