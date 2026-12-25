package main

import (
	"context"
	"os"
	"testing"
	"time"
)

func TestDatabaseReady(t *testing.T) {
	driver := os.Getenv("PANELKIT_TEST_DRIVER")
	if driver == "" {
		t.Skip("disposable database required")
	}
	ctx, cancel := context.WithTimeout(context.Background(), 90*time.Second)
	defer cancel()
	for ctx.Err() == nil {
		s, err := connect(ctx, driver)
		if err == nil {
			s.close()
			return
		}
		time.Sleep(2 * time.Second)
	}
	t.Fatal("disposable database not ready")
}
