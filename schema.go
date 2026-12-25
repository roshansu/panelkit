package main

import (
	"context"
	"database/sql"
	"encoding/json"
	"errors"
	"fmt"
	"go.mongodb.org/mongo-driver/v2/bson"
	"go.mongodb.org/mongo-driver/v2/mongo/options"
	"os"
	"regexp"
	"sort"
	"strings"
	"time"
)

type Field struct {
	Label     string   `json:"label,omitempty"`
	Step      string   `json:"step,omitempty"`
	Type      string   `json:"type"`
	Optional  bool     `json:"optional,omitempty"`
	Options   []string `json:"options,omitempty"`
	Reference string   `json:"reference,omitempty"`
	Hint      string   `json:"hint,omitempty"`
}
type Pack struct {
	Name    string `json:"name"`
	Version string `json:"version"`
	Widgets []struct {
		Name string `json:"name"`
		Op   string `json:"op"`
		Info string `json:"info"`
	} `json:"widgets"`
}
type Model struct {
	Packs    []Pack           `json:"packs,omitempty"`
	Order    []string         `json:"order,omitempty"`
	Designed bool             `json:"designed,omitempty"`
	Widgets  []Widget         `json:"widgets,omitempty"`
	Actions  []Action         `json:"actions,omitempty"`
	Key      string           `json:"key,omitempty"`
	Writable bool             `json:"writable,omitempty"`
	Form     map[string]Field `json:"form,omitempty"`
	Roles    []string         `json:"roles,omitempty"`
}

var sensitive = regexp.MustCompile("(?i)password|passwd|secret|token|credential|hash|salt|api_?key|private_?key|session|otp|^pwd$")

func fieldType(name, kind string) string {
	switch strings.ToLower(kind) {
	case "int", "int2", "int4", "int8", "integer", "smallint", "bigint", "tinyint", "mediumint", "decimal", "numeric", "money", "float", "double", "double precision", "real":
		return "number"
	case "bool", "boolean", "bit":
		return "toggle"
	case "date":
		return "date"
	case "text", "ntext", "longtext", "mediumtext":
		if !strings.Contains(strings.ToLower(name), "email") {
			return "textarea"
		}
	}
	if strings.Contains(strings.ToLower(name), "email") {
		return "email"
	}
	return "text"
}
func generate() error {
	b, e := os.ReadFile("panelkit.json")
	if e != nil {
		return e
	}
	var c Config
	if e = json.Unmarshal(b, &c); e != nil {
		return e
	}
	ctx, cancel := context.WithTimeout(context.Background(), 40*time.Second)
	defer cancel()
	s, e := connect(ctx, c.Database)
	if e != nil {
		return e
	}
	defer s.close()
	c.Resources = nil
	c.Models = map[string]Model{}
	c.Role = "viewer"
	if e = s.inspect(ctx, &c); e != nil {
		return e
	}
	if e = validate(c); e != nil {
		return e
	}
	data, e := json.MarshalIndent(c, "", "  ")
	if e != nil {
		return e
	}
	if e = create("panelkit.generated.json", data); e != nil {
		return e
	}
	fmt.Println("Generated", len(c.Resources), "resources in panelkit.generated.json. Review before serving.")
	return nil
}
func (s *store) inspect(ctx context.Context, c *Config) error {
	if s.database != nil {
		return s.sample(ctx, c)
	}
	scope := "current_schema()"
	if s.driver == "mysql" {
		scope = "database()"
	} else if s.driver == "sqlserver" {
		scope = "schema_name()"
	}
	q := `SELECT c.table_name,c.column_name,c.data_type,c.is_nullable,k.column_name
 FROM information_schema.columns c JOIN information_schema.tables t ON t.table_schema=c.table_schema AND t.table_name=c.table_name
 LEFT JOIN (SELECT u.table_schema,u.table_name,u.column_name FROM information_schema.key_column_usage u JOIN information_schema.table_constraints tc ON u.constraint_schema=tc.constraint_schema AND u.constraint_name=tc.constraint_name AND u.table_name=tc.table_name WHERE tc.constraint_type='PRIMARY KEY') k ON k.table_schema=c.table_schema AND k.table_name=c.table_name AND k.column_name=c.column_name
 WHERE t.table_type='BASE TABLE' AND c.table_schema=` + scope + ` ORDER BY c.table_name,c.ordinal_position`
	rows, e := s.db.QueryContext(ctx, q)
	if e != nil {
		return e
	}
	fields := map[string][]string{}
	keys := map[string][]string{}
	names := []string{}
	for rows.Next() {
		var n, f, k, null string
		var pk sql.NullString
		if e = rows.Scan(&n, &f, &k, &null, &pk); e != nil {
			rows.Close()
			return e
		}
		if !identifier.MatchString(n) || sensitive.MatchString(n) {
			continue
		}
		if _, ok := c.Models[n]; !ok {
			names = append(names, n)
			c.Models[n] = Model{Form: map[string]Field{}}
		}
		if pk.Valid {
			keys[n] = append(keys[n], f)
			continue
		}
		if !identifier.MatchString(f) || sensitive.MatchString(f) || strings.EqualFold(f, "id") || strings.Contains(strings.ToLower(k), "binary") || k == "bytea" || strings.Contains(k, "blob") {
			continue
		}
		fields[n] = append(fields[n], f)
		c.Models[n].Form[f] = Field{Type: fieldType(f, k), Optional: null == "YES"}
	}
	rows.Close()
	if e = rows.Err(); e != nil {
		return e
	}
	for _, n := range names {
		if len(keys[n]) != 1 || !identifier.MatchString(keys[n][0]) || sensitive.MatchString(keys[n][0]) || len(fields[n]) == 0 {
			fmt.Println("Skipped", n, "(requires one primary key and visible fields)")
			delete(c.Models, n)
			continue
		}
		m := c.Models[n]
		m.Key = keys[n][0]
		c.Models[n] = m
		c.Resources = append(c.Resources, Resource{n, fields[n]})
	}
	rel := `SELECT u.table_name,u.column_name,v.table_name,v.column_name FROM information_schema.referential_constraints rc JOIN information_schema.key_column_usage u ON rc.constraint_schema=u.constraint_schema AND rc.constraint_name=u.constraint_name JOIN information_schema.key_column_usage v ON rc.unique_constraint_schema=v.constraint_schema AND rc.unique_constraint_name=v.constraint_name AND v.ordinal_position=u.ordinal_position WHERE u.table_schema=` + scope + " AND v.table_schema=" + scope
	if s.driver == "mysql" {
		rel = "SELECT table_name,column_name,referenced_table_name,referenced_column_name FROM information_schema.key_column_usage WHERE table_schema=database() AND referenced_table_schema=database()"
	}
	if s.driver == "postgres" {
		rel = `SELECT t.relname,a.attname,p.relname,b.attname FROM pg_constraint k JOIN pg_class t ON t.oid=k.conrelid JOIN pg_class p ON p.oid=k.confrelid JOIN pg_attribute a ON a.attrelid=t.oid AND a.attnum=k.conkey[1] JOIN pg_attribute b ON b.attrelid=p.oid AND b.attnum=k.confkey[1] WHERE k.contype='f' AND cardinality(k.conkey)=1 AND t.relnamespace=current_schema()::regnamespace AND p.relnamespace=t.relnamespace`
	}
	rows, e = s.db.QueryContext(ctx, rel)
	if e != nil {
		return e
	}
	defer rows.Close()
	for rows.Next() {
		var n, f, target, key string
		if e = rows.Scan(&n, &f, &target, &key); e != nil {
			return e
		}
		m := c.Models[n]
		if spec, ok := m.Form[f]; ok && c.Models[target].Key == key {
			spec.Reference = target
			spec.Type = "select"
			m.Form[f] = spec
			fmt.Println(n+"."+f, "->", target)
		}
	}
	return rows.Err()
}
func (s *store) sample(ctx context.Context, c *Config) error {
	names, e := s.database.ListCollectionNames(ctx, bson.D{})
	if e != nil {
		return e
	}
	sort.Strings(names)
	for _, n := range names {
		if !identifier.MatchString(n) || sensitive.MatchString(n) {
			continue
		}
		cur, e := s.database.Collection(n).Find(ctx, bson.D{}, options.Find().SetLimit(50))
		if e != nil {
			return e
		}
		var docs []bson.M
		if e = cur.All(ctx, &docs); e != nil {
			return e
		}
		m := Model{Key: "_id", Form: map[string]Field{}}
		for _, doc := range docs {
			for f, v := range doc {
				if !identifier.MatchString(f) || sensitive.MatchString(f) || strings.EqualFold(f, "id") {
					continue
				}
				kind := "text"
				switch v.(type) {
				case string, bson.ObjectID:
				case int32, int64, float64:
					kind = "int"
				case bool:
					kind = "bool"
				default:
					continue
				}
				m.Form[f] = Field{Type: fieldType(f, kind), Optional: true}
			}
		}
		var fs []string
		for f := range m.Form {
			fs = append(fs, f)
		}
		sort.Strings(fs)
		if len(fs) > 0 {
			c.Resources = append(c.Resources, Resource{n, fs})
			c.Models[n] = m
		}
	}
	for _, r := range c.Resources {
		for _, f := range r.Fields {
			stem := strings.TrimSuffix(strings.TrimSuffix(strings.ToLower(f), "_id"), "id")
			if stem == strings.ToLower(f) {
				continue
			}
			for target := range c.Models {
				if strings.EqualFold(target, stem) || strings.EqualFold(target, stem+"s") {
					a := c.Models[r.Name].Form[f]
					a.Hint = target
					c.Models[r.Name].Form[f] = a
					break
				}
			}
		}
	}
	return nil
}
func (s *store) quote(n string) string {
	if s.driver == "mysql" {
		return "`" + n + "`"
	}
	if s.driver == "sqlserver" {
		return "[" + n + "]"
	}
	return "\"" + n + "\""
}
func display(v any) string {
	switch x := v.(type) {
	case nil:
		return ""
	case []byte:
		return string(x)
	case time.Time:
		return x.Format(time.RFC3339Nano)
	case bson.ObjectID:
		return x.Hex()
	}
	return fmt.Sprint(v)
}
func (s *store) existing(ctx context.Context, r Resource, m Model) ([]row, error) {
	result := []row{}
	if s.database != nil {
		projection := bson.M{"_id": 1}
		for _, f := range r.Fields {
			projection[f] = 1
		}
		cur, e := s.database.Collection(r.Name).Find(ctx, bson.D{}, mongoPage(ctx, options.Find().SetProjection(projection).SetSort(bson.D{{Key: "_id", Value: 1}})))
		if e != nil {
			return nil, e
		}
		defer cur.Close(ctx)
		for cur.Next(ctx) {
			var d bson.M
			if e = cur.Decode(&d); e != nil {
				return nil, e
			}
			rec := row{ID: display(d["_id"])}
			for _, f := range r.Fields {
				switch v := d[f].(type) {
				case string, bool, int32, int64, float64, bson.ObjectID:
					rec.Values = append(rec.Values, display(v))
				default:
					rec.Values = append(rec.Values, "")
				}
			}
			result = append(result, rec)
		}
		return result, cur.Err()
	}
	cols := []string{s.quote(m.Key)}
	for _, f := range r.Fields {
		cols = append(cols, s.quote(f))
	}
	rows, e := s.db.QueryContext(ctx, s.paged(ctx, "SELECT "+strings.Join(cols, ",")+" FROM "+s.quote(r.Name)+" ORDER BY "+cols[0]))
	if e != nil {
		return nil, e
	}
	defer rows.Close()
	for rows.Next() {
		values := make([]any, len(cols))
		dest := make([]any, len(cols))
		for i := range values {
			dest[i] = &values[i]
		}
		if e = rows.Scan(dest...); e != nil {
			return nil, e
		}
		rec := row{ID: display(values[0])}
		for i, v := range values[1:] {
			str := display(v)
			if m.Form[r.Fields[i]].Type == "date" && len(str) >= 10 {
				str = str[:10]
			}
			rec.Values = append(rec.Values, str)
		}
		result = append(result, rec)
	}
	return result, rows.Err()
}
func (s *store) change(ctx context.Context, r Resource, m Model, op string, v row) error {
	if !m.Writable || s.db == nil {
		return errors.New("read only")
	}
	param := func(i int) string {
		if s.driver == "postgres" {
			return fmt.Sprintf("$%d", i)
		}
		if s.driver == "sqlserver" {
			return fmt.Sprintf("@p%d", i)
		}
		return "?"
	}
	var args []any
	var cols, ps, sets []string
	for i, x := range v.Values {
		f := r.Fields[i]
		col := s.quote(f)
		cols = append(cols, col)
		ps = append(ps, param(i+1))
		sets = append(sets, col+"="+param(i+1))
		var val any = x
		if x == "" && m.Form[f].Optional {
			val = nil
		} else if m.Form[f].Type == "toggle" {
			val = x == "true"
		}
		args = append(args, val)
	}
	table := s.quote(r.Name)
	where := " WHERE " + s.quote(m.Key) + "=" + param(len(args)+1)
	q := "INSERT INTO " + table + " (" + strings.Join(cols, ",") + ") VALUES (" + strings.Join(ps, ",") + ")"
	if op != "POST" {
		args = append(args, v.ID)
		q = "UPDATE " + table + " SET " + strings.Join(sets, ",") + where
		if op == "DELETE" {
			q = "DELETE FROM " + table + where
		}
	}
	res, e := s.db.ExecContext(ctx, q, args...)
	if e == nil && s.driver != "mysql" {
		if count, err := res.RowsAffected(); err == nil && count == 0 {
			return sql.ErrNoRows
		}
	}
	return e
}
