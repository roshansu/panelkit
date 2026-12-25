package main

import (
	"crypto/ed25519"
	"crypto/sha256"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"runtime"
	"testing"
)

func TestRelease(t *testing.T) {
	root := t.TempDir()
	platform := runtime.GOOS + "-" + runtime.GOARCH
	must := func(e error) {
		t.Helper()
		if e != nil {
			t.Fatal(e)
		}
	}
	must(os.Mkdir(filepath.Join(root, platform), 0700))
	pub, priv, e := ed25519.GenerateKey(nil)
	must(e)
	trust := base64.StdEncoding.EncodeToString(pub)
	target := filepath.Join(root, "installed")
	asset := filepath.Join(root, platform, binaryName())
	save := func(p, v string) { must(os.WriteFile(p, []byte(v), 0600)) }
	save(target, "old")
	payload := "fixture"
	releaseFile, e := json.Marshal(release{"1.2.1", map[string]string{platform: fmt.Sprintf("%x", sha256.Sum256([]byte(payload)))}})
	must(e)
	save(filepath.Join(root, "release.json"), string(releaseFile))
	sig := filepath.Join(root, "release.sig")
	save(sig, "bad")
	if updateFrom(target, root, trust, false) == nil {
		t.Fatal("unsigned")
	}
	save(sig, string(ed25519.Sign(priv, releaseFile)))
	save(asset, "invalid")
	if updateFrom(target, root, trust, false) == nil {
		t.Fatal("wrong digest")
	}
	b, e := os.ReadFile(target)
	must(e)
	if string(b) != "old" {
		t.Fatal("changed before verification")
	}
	save(asset, payload)
	must(updateFrom(target, root, trust, false))
	b, e = os.ReadFile(target)
	must(e)
	if string(b) != payload {
		t.Fatal("not updated")
	}
}
