package main

import (
	"crypto/ed25519"
	"encoding/base64"
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"time"
)

type Channel struct {
	Base string `json:"base"`
	Key  string `json:"key"`
	Auto bool   `json:"auto"`
	Last int64  `json:"last"`
}

func channelFile() string {
	path, e := installTarget()
	if e != nil {
		return ""
	}
	return filepath.Join(filepath.Dir(filepath.Dir(path)), "channel.json")
}
func readChannel() (Channel, error) {
	var c Channel
	b, e := os.ReadFile(channelFile())
	if e == nil {
		if e = json.Unmarshal(b, &c); e != nil {
			return c, e
		}
	} else if !os.IsNotExist(e) {
		return c, e
	}
	if v := os.Getenv("PANELKIT_RELEASES"); v != "" {
		c.Base = v
	}
	if v := os.Getenv("PANELKIT_UPDATE_KEY"); v != "" {
		c.Key = v
	}
	if v := os.Getenv("PANELKIT_AUTO_UPDATE"); v != "" {
		c.Auto = v == "1"
	}
	return c, nil
}
func signedAsset(c Channel, name string, limit int64) ([]byte, error) {
	pub, e := base64.StdEncoding.DecodeString(c.Key)
	if e != nil || len(pub) != 32 {
		return nil, errors.New("invalid public key")
	}
	b, e := fetchRelease(c.Base, name+".json", limit)
	if e != nil {
		return nil, e
	}
	sig, e := fetchRelease(c.Base, name+".sig", 64)
	if e != nil {
		return nil, e
	}
	if !ed25519.Verify(pub, b, sig) {
		return nil, errors.New("untrusted " + name)
	}
	return b, nil
}
func channelCommand(args []string) error {
	c, e := readChannel()
	if e != nil {
		return e
	}
	switch {
	case len(args) == 0:
		fmt.Println("Release feed:", c.Base, "automatic:", c.Auto)
		return nil
	case len(args) == 1 && (args[0] == "on" || args[0] == "off"):
		c.Auto = args[0] == "on"
		c.Last = 0
	case len(args) == 2:
		c = Channel{Base: args[0], Key: args[1], Auto: true}
		if c.Base != privateChannel && !filepath.IsAbs(c.Base) {
			if _, e := httpsURL(c.Base); e != nil {
				return errors.New("expected absolute directory or HTTPS URL")
			}
		}
		if _, e = signedAsset(c, "release", 65536); e != nil {
			return e
		}
	default:
		return errors.New("channel BASE PUBLIC_KEY | channel on | channel off")
	}
	if c.Base == "" || channelFile() == "" {
		return errors.New("no configured feed")
	}
	return privateWrite(channelFile(), c)
}
func configureInstall(path string) error {
	b, e := os.ReadFile(filepath.Join(filepath.Dir(path), "..", "panelkit-channel.json"))
	if os.IsNotExist(e) {
		return nil
	}
	if e != nil {
		return e
	}
	var c Channel
	if json.Unmarshal(b, &c) != nil {
		return errors.New("invalid installer channel")
	}
	if c.Base == "." {
		c.Base = filepath.Dir(filepath.Dir(path))
	}
	if c.Base == "" {
		return nil
	}
	if c.Base == privateChannel || c.Base == "https://raw.githubusercontent.com/roshansu/panelkit/channel" {
		local := c
		local.Base = filepath.Dir(filepath.Dir(path))
		if _, e := signedAsset(local, "release", 65536); e != nil {
			return e
		}
		c.Auto = true
		c.Last = time.Now().Unix()
		return privateWrite(channelFile(), c)
	}
	return channelCommand([]string{c.Base, c.Key})
}
func autoCheck() {
	c, e := readChannel()
	if e != nil || !c.Auto || c.Base == "" {
		return
	}
	exe, e := os.Executable()
	dest, err := installTarget()
	if e != nil || err != nil || exe != dest {
		return
	}
	if time.Now().Unix()-c.Last < 86400 && os.Getenv("PANELKIT_AUTO_UPDATE") != "1" {
		return
	}
	// Cache a successful check only. Never persist environment credentials.
	if e = updateCLI(false); e != nil {
		fmt.Fprintln(os.Stderr, "Update skipped:", e)
		return
	}
	if os.Getenv("PANELKIT_RELEASES") == "" && os.Getenv("PANELKIT_UPDATE_KEY") == "" && os.Getenv("PANELKIT_AUTO_UPDATE") == "" {
		c.Last = time.Now().Unix()
		if err = privateWrite(channelFile(), c); err != nil {
			fmt.Fprintln(os.Stderr, err)
		}
	}
}
func installAll(args []string) error {
	if len(args) > 1 || len(args) == 1 && args[0] != "--no-path" {
		return errors.New("install [--no-path]")
	}
	exe, e := os.Executable()
	if e != nil {
		return e
	}
	if e = installCLI(); e != nil {
		return e
	}
	if e = configureInstall(exe); e != nil {
		return fmt.Errorf("installed but feed setup failed: %w", e)
	}
	if len(args) == 0 && os.Getenv("PANELKIT_NO_PATH") != "1" {
		if e = addPath(); e != nil {
			return fmt.Errorf("installed; PATH setup failed: %w", e)
		}
		fmt.Println("Open a new terminal to run panelkit")
	}
	return nil
}
