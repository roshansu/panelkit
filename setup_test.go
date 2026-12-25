package main

import (
	"bytes"
	"os"
	"testing"
)

func TestSetupGuide(t *testing.T) {
	t.Chdir(t.TempDir())
	if err := run([]string{"release-setup"}); err != nil {
		t.Fatal(err)
	}
	data, err := os.ReadFile("panelkit-setup.html")
	if err != nil || !bytes.Equal(data, setupGuide) {
		t.Fatal("guide missing")
	}
	if run([]string{"release-setup"}) == nil || run([]string{"release-setup", "x.txt"}) == nil {
		t.Fatal("unsafe output")
	}
}
