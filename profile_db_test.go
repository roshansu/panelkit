package main

import (
	"context"
	"errors"
	"os"
	"testing"
)

func TestInboxDatabase(t *testing.T) {
	driver := os.Getenv("PANELKIT_TEST_INBOX")
	if driver == "" {
		t.Skip("integration database not set")
	}
	t.Setenv("PANELKIT_STATE_DIR", t.TempDir())
	ctx := context.Background()
	s, e := connect(ctx, driver)
	if e != nil {
		t.Fatal(e)
	}
	defer s.close()
	if e = s.prepareInbox(ctx); e != nil {
		t.Fatal(e)
	}
	path := profileFile(t.TempDir())
	p, rev, e := s.loadInbox(ctx, path)
	if e != nil || rev != 0 {
		t.Fatal(e)
	}
	p.add("new order")
	if e = s.saveInbox(ctx, path, p, rev); e != nil {
		t.Fatal(e)
	}
	other, e := connect(ctx, driver)
	if e != nil {
		t.Fatal(e)
	}
	defer other.close()
	p, rev, e = other.loadInbox(ctx, path)
	if e != nil || rev != 1 || len(p.Events) != 1 || p.Events[0].Message != "new order" {
		t.Fatal(e, p)
	}
	isolated, zero, e := other.loadInbox(ctx, profileFile("another-account"))
	if e != nil || zero != 0 || len(isolated.Events) != 0 {
		t.Fatal("account isolation failed", e)
	}
	p.Events[0].Read = true
	if e = other.saveInbox(ctx, path, p, rev); e != nil {
		t.Fatal(e)
	}
	if !errors.Is(s.saveInbox(ctx, path, p, rev), errConflict) {
		t.Fatal("stale write accepted")
	}
	if p, _, e = s.loadInbox(ctx, path); e != nil || !p.Events[0].Read {
		t.Fatal("read state not saved")
	}
}
