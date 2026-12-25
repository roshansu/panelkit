package main

import (
	"golang.org/x/sys/windows/registry"
	"path/filepath"
	"strings"
)

func addPath() error {
	p, e := installTarget()
	if e != nil {
		return e
	}
	dir := filepath.Dir(p)
	k, _, e := registry.CreateKey(registry.CURRENT_USER, "Environment", registry.QUERY_VALUE|registry.SET_VALUE)
	if e != nil {
		return e
	}
	defer k.Close()
	value, kind, e := k.GetStringValue("Path")
	if e != nil && e != registry.ErrNotExist {
		return e
	}
	for _, part := range strings.Split(value, ";") {
		if strings.EqualFold(filepath.Clean(part), dir) {
			return nil
		}
	}
	if value != "" && !strings.HasSuffix(value, ";") {
		value += ";"
	}
	if kind == registry.EXPAND_SZ {
		return k.SetExpandStringValue("Path", value+dir)
	}
	return k.SetStringValue("Path", value+dir)
}
