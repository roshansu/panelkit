// Package the six already-built binaries with executable bits on Unix.
package main

import (
	"archive/zip"
	"fmt"
	"io"
	"os"
	"path/filepath"
	"strings"
)

func must(err error) {
	if err != nil {
		panic(err)
	}
}
func main() {
	f, err := os.Create("dist/v12/panelkit-1.2.0-universal.zip")
	must(err)
	z := zip.NewWriter(f)
	add := func(source, name string, mode os.FileMode) {
		in, err := os.Open(source)
		must(err)
		defer in.Close()
		h := &zip.FileHeader{Name: name, Method: zip.Deflate}
		h.SetMode(mode)
		w, err := z.CreateHeader(h)
		must(err)
		_, err = io.Copy(w, in)
		must(err)
	}
	for _, platform := range []string{"windows", "linux", "darwin"} {
		for _, cpu := range []string{"amd64", "arm64"} {
			binary := "panelkit"
			if platform == "windows" {
				binary += ".exe"
			}
			name := platform + "-" + cpu + "/" + binary
			add(filepath.Join("dist", name), name, 0755)
		}
	}
	for _, name := range []string{"install", "install.cmd"} {
		add("release/"+name, name, 0755)
	}
	for _, name := range []string{"README.md", "HOSTING.md", "V06.md", "V07.md", "V08.md", "V09.md", "V10.md", "V11.md", "V12.md", "setup.html", "SIGNING.md", "SECURITY.md", "LOADTEST.md", "THIRD_PARTY_NOTICES", "examples/customer-tools.json", "examples/squares.json", "LICENSE", "examples/fulfillment.json", "examples/inbox.sql", "examples/inbox.prisma", "examples/studio.json", "examples/operations.json"} {
		add(name, name, 0644)
	}
	for _, asset := range []string{"panelkit-channel.json", "registry.json", "registry.sig", "release.json", "release.sig"} {
		add("dist/"+asset, asset, 0644)
	}
	add("dist/v12/studio.html", "studio.html", 0644)
	items, err := os.ReadDir("dist/v12")
	must(err)
	for _, file := range items {
		n := file.Name()
		for _, suffix := range []string{".jar", ".pom", ".tgz", ".nupkg"} {
			if strings.HasSuffix(n, suffix) {
				add("dist/v12/"+n, "packages/"+n, 0644)
			}
		}
	}
	must(z.Close())
	must(f.Close())
	fmt.Println("Built universal archive")
}
