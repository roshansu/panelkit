package main

import (
	"context"
	"database/sql"
	"encoding/json"
	"errors"
	"fmt"
	"go.mongodb.org/mongo-driver/v2/bson"
	"go.mongodb.org/mongo-driver/v2/mongo"
	"os"
	"path/filepath"
	"strings"
)

const inboxTable = "_panelkit_profiles"

func (s *store) prepareInbox(ctx context.Context) error {
	if s.database != nil || os.Getenv("PANELKIT_INBOX") == "file" {
		return nil
	}
	q := "CREATE TABLE IF NOT EXISTS _panelkit_profiles (owner_id VARCHAR(64) PRIMARY KEY, revision BIGINT NOT NULL, payload TEXT NOT NULL)"
	switch s.driver {
	case "mysql":
		q = strings.Replace(q, "TEXT", "LONGTEXT", 1)
	case "sqlserver":
		q = "IF OBJECT_ID(N'_panelkit_profiles',N'U') IS NULL CREATE TABLE _panelkit_profiles (owner_id VARCHAR(64) PRIMARY KEY, revision BIGINT NOT NULL, payload NVARCHAR(MAX) NOT NULL)"
	}
	_, err := s.db.ExecContext(ctx, q)
	return err
}

func (s *store) inboxSQL(q string) string {
	parts := strings.Split(q, "?")
	for j := 1; j < len(parts); j++ {
		i := j
		prefix := "?"
		if s.driver == "postgres" {
			prefix = fmt.Sprintf("$%d", i)
		}
		if s.driver == "sqlserver" {
			prefix = fmt.Sprintf("@p%d", i)
		}
		parts[j] = prefix + parts[j]
	}
	return strings.Join(parts, "")
}

func (s *store) loadInbox(ctx context.Context, path string) (profile, int64, error) {
	if s == nil || os.Getenv("PANELKIT_INBOX") == "file" {
		p, e := readProfile(path)
		return p, 0, e
	}
	id := strings.TrimSuffix(filepath.Base(path), ".json")
	var row struct {
		Revision int64
		Payload  string
	}
	var err error
	if s.database != nil {
		err = s.database.Collection(inboxTable).FindOne(ctx, bson.M{"_id": id}).Decode(&row)
	} else {
		err = s.db.QueryRowContext(ctx, s.inboxSQL("SELECT revision,payload FROM _panelkit_profiles WHERE owner_id=?"), id).Scan(&row.Revision, &row.Payload)
	}
	if errors.Is(err, sql.ErrNoRows) || errors.Is(err, mongo.ErrNoDocuments) {
		p, e := readProfile(path)
		return p, 0, e
	}
	if err != nil {
		return profile{}, 0, err
	}
	p := profile{Events: []notification{}, Installed: map[string]installation{}}
	err = json.Unmarshal([]byte(row.Payload), &p)
	return p, row.Revision, err
}

var errConflict = errors.New("profile changed")

func (s *store) saveInbox(ctx context.Context, path string, p profile, rev int64) error {
	if s == nil || os.Getenv("PANELKIT_INBOX") == "file" {
		return privateWrite(path, p)
	}
	id := strings.TrimSuffix(filepath.Base(path), ".json")
	data, err := json.Marshal(p)
	if err != nil {
		return err
	}
	if s.database != nil {
		c := s.database.Collection(inboxTable)
		if rev == 0 {
			_, err = c.InsertOne(ctx, bson.M{"_id": id, "revision": 1, "payload": string(data)})
			return err
		}
		r, e := c.UpdateOne(ctx, bson.M{"_id": id, "revision": rev}, bson.M{"$set": bson.M{"payload": string(data), "revision": rev + 1}})
		if e == nil && r.MatchedCount != 1 {
			return errConflict
		}
		return e
	}
	if rev == 0 {
		_, err = s.db.ExecContext(ctx, s.inboxSQL("INSERT INTO _panelkit_profiles (owner_id,revision,payload) VALUES (?,1,?)"), id, string(data))
		return err
	}
	r, e := s.db.ExecContext(ctx, s.inboxSQL("UPDATE _panelkit_profiles SET payload=?,revision=revision+1 WHERE owner_id=? AND revision=?"), string(data), id, rev)
	if e != nil {
		return e
	}
	n, e := r.RowsAffected()
	if e == nil && n != 1 {
		return errConflict
	}
	return e
}
