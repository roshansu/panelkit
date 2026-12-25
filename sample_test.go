package main

import (
	"context"
	"github.com/google/uuid"
	"go.mongodb.org/mongo-driver/v2/bson"
	"os"
	"testing"
)

func TestSample(t *testing.T) {
	if os.Getenv("PANELKIT_TEST_DRIVER") != "mongodb" {
		t.Skip()
	}
	ctx := context.Background()
	s, e := connect(ctx, "mongodb")
	if e != nil {
		t.Fatal(e)
	}
	defer s.close()
	n := "Test" + uuid.NewString()[:8]
	for _, name := range []string{n + "s", n + "Orders"} {
		col := s.database.Collection(name)
		if _, e = col.InsertOne(ctx, bson.M{"name": "Demo", n + "_id": bson.NewObjectID(), "token": "omit"}); e != nil {
			t.Fatal(e)
		}
		defer col.Drop(ctx)
	}
	c := Config{Models: map[string]Model{}}
	if e = s.inspect(ctx, &c); e != nil {
		t.Fatal(e)
	}
	if c.Models[n+"Orders"].Form[n+"_id"].Hint != n+"s" || len(c.Models[n+"Orders"].Form) != 2 {
		t.Fatal(c)
	}
	for _, r := range c.Resources {
		if r.Name == n+"Orders" {
			a, e := s.existing(ctx, r, c.Models[r.Name])
			if e != nil || len(a) != 1 {
				t.Fatal(a, e)
			}
		}
	}
}
