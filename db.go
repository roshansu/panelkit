package main

import (
	"context"
	"database/sql"
	"errors"
	"fmt"
	_ "github.com/go-sql-driver/mysql"
	"github.com/google/uuid"
	_ "github.com/lib/pq"
	_ "github.com/microsoft/go-mssqldb"
	"go.mongodb.org/mongo-driver/v2/bson"
	"go.mongodb.org/mongo-driver/v2/mongo"
	"go.mongodb.org/mongo-driver/v2/mongo/options"
	"os"
	"regexp"
	"strings"
	"time"
)

type store struct {
	driver   string
	db       *sql.DB
	client   *mongo.Client
	database *mongo.Database
}
type row struct {
	ID     string   `json:"id"`
	Values []string `json:"values"`
}

var identifier = regexp.MustCompile("^[A-Za-z][A-Za-z0-9_]{0,47}$")

func validate(c Config) error {
	if len(c.Resources) == 0 {
		return errors.New("no resources")
	}
	seen := map[string]bool{}
	for _, r := range c.Resources {
		name := strings.ToLower(r.Name)
		if !identifier.MatchString(name) || seen[name] || len(r.Fields) == 0 {
			return fmt.Errorf("invalid or duplicate resource %q", r.Name)
		}
		seen[name] = true
		fields := map[string]bool{"id": true}
		for _, field := range r.Fields {
			k := strings.ToLower(field)
			if !identifier.MatchString(field) || fields[k] {
				return fmt.Errorf("invalid or duplicate field %q", field)
			}
			fields[k] = true
		}
	}
	return nil
}
func connect(ctx context.Context, driver string) (*store, error) {
	s := &store{driver: driver}
	uri := os.Getenv("PANELKIT_DSN")
	if uri == "" {
		return nil, errors.New("set PANELKIT_DSN first")
	}
	var err error
	switch driver {
	case "postgres", "sqlserver", "mysql":
		s.db, err = sql.Open(driver, uri)
		if err == nil {
			s.db.SetMaxOpenConns(24)
			s.db.SetMaxIdleConns(24)
			s.db.SetConnMaxIdleTime(2 * time.Minute)
			s.db.SetConnMaxLifetime(30 * time.Minute)
			err = s.db.PingContext(ctx)
		}
	case "mongodb":
		name := os.Getenv("PANELKIT_MONGO_DB")
		if name == "" {
			return nil, errors.New("set PANELKIT_MONGO_DB")
		}
		s.client, err = mongo.Connect(options.Client().ApplyURI(uri))
		if err == nil {
			s.database = s.client.Database(name)
			err = s.client.Ping(ctx, nil)
		}
	default:
		return nil, errors.New("choose postgres, mysql, sqlserver or mongodb")
	}
	if err != nil {
		s.close()
		return nil, errors.New("connection failed, check driver, DSN and database availability")
	}
	return s, nil
}
func (s *store) close() {
	if s.db != nil {
		s.db.Close()
	}
	if s.client != nil {
		s.client.Disconnect(context.Background())
	}
}
func (s *store) query(r Resource, op string) string {
	t := "pk_" + strings.ToLower(r.Name)
	typ := "TEXT"
	if s.driver == "mysql" {
		typ = "MEDIUMTEXT"
	}
	if s.driver == "sqlserver" {
		typ = "NVARCHAR(MAX)"
	}
	cols, params, sets, defs := []string{"id"}, []string{}, []string{}, []string{"id VARCHAR(36) PRIMARY KEY"}
	param := func(i int) string {
		switch s.driver {
		case "postgres":
			return fmt.Sprintf("$%d", i)
		case "sqlserver":
			return fmt.Sprintf("@p%d", i)
		}
		return "?"
	}
	for i, f := range r.Fields {
		col := "v_" + strings.ToLower(f)
		cols = append(cols, col)
		params = append(params, param(i+1))
		sets = append(sets, col+"="+param(i+1))
		defs = append(defs, col+" "+typ+" NOT NULL")
	}
	last := param(len(cols))
	switch op {
	case "prepare":
		if s.driver == "sqlserver" {
			return "IF OBJECT_ID(N'" + t + "', N'U') IS NULL CREATE TABLE " + t + " (" + strings.Join(defs, ",") + ")"
		}
		return "CREATE TABLE IF NOT EXISTS " + t + " (" + strings.Join(defs, ",") + ")"
	case "GET":
		return "SELECT " + strings.Join(cols, ",") + " FROM " + t + " ORDER BY id"
	case "POST":
		return "INSERT INTO " + t + " (" + strings.Join(append(cols[1:], "id"), ",") + ") VALUES (" + strings.Join(append(params, last), ",") + ")"
	case "PUT":
		return "UPDATE " + t + " SET " + strings.Join(sets, ",") + " WHERE id=" + last
	case "DELETE":
		return "DELETE FROM " + t + " WHERE id=" + param(1)
	}
	panic("unexpected operation")
}
func (s *store) list(ctx context.Context, r Resource) ([]row, error) {
	out := []row{}
	if s.database != nil {
		cur, err := s.collection(r).Find(ctx, bson.D{}, mongoPage(ctx, options.Find().SetSort(bson.D{{Key: "_id", Value: 1}})))
		if err != nil {
			return nil, err
		}
		defer cur.Close(ctx)
		for cur.Next(ctx) {
			var doc bson.M
			if err = cur.Decode(&doc); err != nil {
				return nil, err
			}
			id, ok := doc["_id"].(string)
			if !ok {
				return nil, errors.New("expected string _id")
			}
			rec := row{ID: id}
			for _, f := range r.Fields {
				v, ok := doc["v_"+strings.ToLower(f)].(string)
				if !ok {
					return nil, errors.New("expected string field")
				}
				rec.Values = append(rec.Values, v)
			}
			out = append(out, rec)
		}
		return out, cur.Err()
	}
	rows, err := s.db.QueryContext(ctx, s.paged(ctx, s.query(r, "GET")))
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	for rows.Next() {
		rec := row{Values: make([]string, len(r.Fields))}
		dest := []any{&rec.ID}
		for i := range rec.Values {
			dest = append(dest, &rec.Values[i])
		}
		if err = rows.Scan(dest...); err != nil {
			return nil, err
		}
		out = append(out, rec)
	}
	return out, rows.Err()
}
func (s *store) collection(r Resource) *mongo.Collection {
	return s.database.Collection("pk_" + strings.ToLower(r.Name))
}
func (s *store) write(ctx context.Context, r Resource, op string, v row) error {
	if op == "POST" {
		v.ID = uuid.NewString()
	}
	if s.database != nil {
		col := s.collection(r)
		doc := bson.M{}
		for i, value := range v.Values {
			doc["v_"+strings.ToLower(r.Fields[i])] = value
		}
		filter := bson.M{"_id": v.ID}
		switch op {
		case "prepare":
			return nil
		case "POST":
			doc["_id"] = v.ID
			_, err := col.InsertOne(ctx, doc)
			return err
		case "PUT":
			res, err := col.UpdateOne(ctx, filter, bson.M{"$set": doc})
			if err == nil && res.MatchedCount == 0 {
				return sql.ErrNoRows
			}
			return err
		case "DELETE":
			res, err := col.DeleteOne(ctx, filter)
			if err == nil && res.DeletedCount == 0 {
				return sql.ErrNoRows
			}
			return err
		}
	}
	args := []any{}
	for _, val := range v.Values {
		args = append(args, val)
	}
	if op != "prepare" {
		args = append(args, v.ID)
	}
	res, err := s.db.ExecContext(ctx, s.query(r, op), args...)
	if err == nil && (op == "DELETE" || op == "PUT" && s.driver != "mysql") {
		if n, e := res.RowsAffected(); e == nil && n == 0 {
			return sql.ErrNoRows
		}
	}
	return err
}
