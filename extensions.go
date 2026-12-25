package main

import (
	"context"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"go.mongodb.org/mongo-driver/v2/mongo/options"
	"net/http"
	"strconv"
	"strings"
)

type Widget struct {
	Plugin string `json:"plugin,omitempty"`
	Wide   bool   `json:"wide,omitempty"`
	Label  string `json:"label"`
	Field  string `json:"field"`
	Op     string `json:"op"`
}
type Action struct {
	Label string `json:"label"`
	Field string `json:"field"`
	Value string `json:"value"`
}
type window struct{ offset, size int }
type pageKey struct{}

func (s *store) paged(ctx context.Context, q string) string {
	p, ok := ctx.Value(pageKey{}).(window)
	if !ok {
		return q
	}
	if s.driver == "sqlserver" {
		return q + fmt.Sprintf(" OFFSET %d ROWS FETCH NEXT %d ROWS ONLY", p.offset, p.size)
	}
	return q + fmt.Sprintf(" LIMIT %d OFFSET %d", p.size, p.offset)
}
func mongoPage(ctx context.Context, o *options.FindOptionsBuilder) *options.FindOptionsBuilder {
	if p, ok := ctx.Value(pageKey{}).(window); ok {
		o.SetSkip(int64(p.offset)).SetLimit(int64(p.size))
	}
	return o
}
func paginate(r *http.Request, ctx context.Context) (context.Context, bool) {
	q := r.URL.Query()
	if !q.Has("limit") {
		return ctx, true
	}
	limit, e := strconv.Atoi(q.Get("limit"))
	offset, err := strconv.Atoi(q.Get("offset"))
	if e != nil || err != nil || limit < 1 || limit > 100 || offset < 0 || offset > 100000000 {
		return ctx, false
	}
	return context.WithValue(ctx, pageKey{}, window{offset, limit}), true
}
func validUpload(value string, image bool) bool {
	if len(value) > 350000 {
		return false
	}
	var item struct{ Name, Data string }
	if json.Unmarshal([]byte(value), &item) != nil || item.Name == "" || len(item.Name) > 200 {
		return false
	}
	data, e := base64.StdEncoding.DecodeString(item.Data)
	if e != nil || len(data) == 0 || len(data) > 245760 {
		return false
	}
	mime := http.DetectContentType(data)
	return mime == "image/png" || mime == "image/jpeg" || !image && (mime == "application/pdf" || strings.HasPrefix(mime, "text/plain"))
}
