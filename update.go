package main

import (
	"bytes"
	"crypto/ed25519"
	"crypto/sha256"
	"encoding/base64"
	"encoding/json"
	"errors"
	"fmt"
	"golang.org/x/mod/semver"
	"io"
	"net/http"
	"os"
	"path/filepath"
	"runtime"
	"strings"
	"time"
)

const version = "1.2.0"

type release struct {
	Version  string
	Binaries map[string]string
}

func binaryName() string {
	if runtime.GOOS == "windows" {
		return "panelkit.exe"
	}
	return "panelkit"
}
func installTarget() (string, error) {
	home, e := os.UserHomeDir()
	if e != nil {
		return "", e
	}
	return filepath.Join(home, ".panelkit", "bin", binaryName()), nil
}
func place(target string, src io.Reader, replace bool) error {
	dir := filepath.Dir(target)
	if err := os.MkdirAll(dir, 0700); err != nil {
		return err
	}
	f, e := os.CreateTemp(dir, ".panelkit-")
	if e != nil {
		return e
	}
	defer os.Remove(f.Name())
	_, e = io.Copy(f, src)
	if e == nil {
		e = f.Chmod(0755)
	}
	if e == nil {
		e = f.Sync()
	}
	closed := f.Close()
	if e != nil {
		return e
	}
	if closed != nil {
		return closed
	}
	if !replace {
		return os.Link(f.Name(), target)
	}
	if runtime.GOOS != "windows" {
		return os.Rename(f.Name(), target)
	}
	old := f.Name() + ".previous"
	if e = os.Rename(target, old); e != nil {
		return e
	}
	if e = os.Rename(f.Name(), target); e != nil {
		if rollback := os.Rename(old, target); rollback != nil {
			return fmt.Errorf("restore %s manually: %w", old, rollback)
		}
		return e
	}
	os.Remove(old)
	return nil
}
func installCLI() error {
	path, e := os.Executable()
	if e != nil {
		return e
	}
	dest, e := installTarget()
	if e != nil {
		return e
	}
	if path != dest {
		f, e := os.Open(path)
		if e != nil {
			return e
		}
		defer f.Close()
		if e = place(dest, f, false); e != nil {
			return fmt.Errorf("cannot install without overwriting %s: %w", dest, e)
		}
	}
	fmt.Println("Installed", dest)
	return nil
}
func fetchRelease(base, name string, limit int64) ([]byte, error) {
	if base == privateChannel {
		return gitAsset(name, limit)
	}
	var reader io.ReadCloser
	if filepath.IsAbs(base) {
		f, e := os.Open(filepath.Join(base, name))
		if e != nil {
			return nil, e
		}
		reader = f
	} else {
		if !strings.HasPrefix(base, "https://") {
			return nil, errors.New("expected an absolute directory or HTTPS release URL")
		}
		client := &http.Client{Timeout: 30 * time.Second, CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
		response, e := client.Get(strings.TrimSuffix(base, "/") + "/" + name)
		if e != nil {
			return nil, e
		}
		reader = response.Body
		if response.StatusCode != 200 {
			reader.Close()
			return nil, errors.New("release asset unavailable")
		}
	}
	defer reader.Close()
	data, e := io.ReadAll(io.LimitReader(reader, limit+1))
	if e != nil || len(data) == 0 || int64(len(data)) > limit {
		return nil, errors.New("invalid release asset")
	}
	return data, nil
}
func updateFrom(target, base, public string, check bool) error {
	pub, e := base64.StdEncoding.DecodeString(public)
	if e != nil || len(pub) != ed25519.PublicKeySize || base == "" {
		return errors.New("set PANELKIT_RELEASES and PANELKIT_UPDATE_KEY")
	}
	data, e := fetchRelease(base, "release.json", 65536)
	if e != nil {
		return e
	}
	signature, e := fetchRelease(base, "release.sig", 64)
	if e != nil {
		return e
	}
	if !ed25519.Verify(pub, data, signature) {
		return errors.New("untrusted release")
	}
	var r release
	if json.Unmarshal(data, &r) != nil || !semver.IsValid("v"+r.Version) {
		return errors.New("invalid release")
	}
	if semver.Compare("v"+r.Version, "v"+version) <= 0 {
		if check {
			fmt.Println("Up to date", version)
		}
		return nil
	}
	platform := runtime.GOOS + "-" + runtime.GOARCH
	digest := r.Binaries[platform]
	if len(digest) != 64 {
		return errors.New("platform missing from release")
	}
	if check {
		fmt.Println("Available", r.Version)
		return nil
	}
	payload, e := fetchRelease(base, platform+"/"+binaryName(), 128<<20)
	if e != nil {
		return e
	}
	if fmt.Sprintf("%x", sha256.Sum256(payload)) != digest {
		return errors.New("release digest mismatch")
	}
	if e = place(target, bytes.NewReader(payload), true); e != nil {
		return e
	}
	fmt.Println("Installed", r.Version, "for the next invocation")
	return nil
}
func updateCLI(check bool) error {
	exe, e := os.Executable()
	if e != nil {
		return e
	}
	dest, e := installTarget()
	if e != nil {
		return e
	}
	if !check && filepath.Clean(exe) != filepath.Clean(dest) {
		return errors.New("update requires the per-user installation")
	}
	c, e := readChannel()
	if e != nil {
		return e
	}
	return updateFrom(dest, c.Base, c.Key, check)
}
