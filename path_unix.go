//go:build !windows

package main

import (
	"os"
	"path/filepath"
	"strings"
)

func addPath() error {
	home, e := os.UserHomeDir()
	if e != nil {
		return e
	}
	names := []string{".profile"}
	switch filepath.Base(os.Getenv("SHELL")) {
	case "zsh":
		names = []string{".zshrc"}
	case "bash":
		names = []string{".bashrc", ".profile"}
		for _, v := range []string{".bash_profile", ".bash_login"} {
			if _, err := os.Stat(filepath.Join(home, v)); err == nil {
				names[1] = v
				break
			}
		}
	case "fish":
		names = []string{".config/fish/config.fish"}
	}
	for _, n := range names {
		path := filepath.Join(home, n)
		line := "export PATH=\"$HOME/.panelkit/bin:$PATH\""
		if strings.HasSuffix(n, ".fish") {
			line = "fish_add_path $HOME/.panelkit/bin"
		}
		if b, err := os.ReadFile(path); err == nil && strings.Contains(string(b), line) {
			continue
		}
		if e = os.MkdirAll(filepath.Dir(path), 0700); e != nil {
			return e
		}
		f, err := os.OpenFile(path, os.O_CREATE|os.O_APPEND|os.O_WRONLY, 0600)
		if err != nil {
			return err
		}
		_, err = f.WriteString("\n# PanelKit\n" + line + "\n")
		closeErr := f.Close()
		if err != nil {
			return err
		}
		if closeErr != nil {
			return closeErr
		}
	}
	return nil
}
