package main

import (
	"context"
	"encoding/json"
	"fmt"
	"github.com/google/uuid"
	"io"
	"log"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"sort"
	"strings"
	"sync"
	"testing"
	"time"
)

// Only drives an in-process TLS server, never a supplied HTTP target.
func TestProductionWorkload(t *testing.T) {
	if os.Getenv("PANELKIT_DISPOSABLE_LOAD") != "postgres" {
		t.Skip("requires disposable local PostgreSQL")
	}
	if os.Getenv("PANELKIT_DSN") != "postgres://pk11@127.0.0.1:54911/bench?sslmode=disable" {
		t.Fatal("use the isolated bench fixture")
	}
	ctx := context.Background()
	s, err := connect(ctx, "postgres")
	check := func(err error) {
		if err != nil {
			t.Fatal(err)
		}
	}
	check(err)
	defer s.close()
	t.Setenv("PANELKIT_STATE_DIR", t.TempDir())
	resource := Resource{"Orders", []string{"Title", "City"}}
	check(s.write(ctx, resource, "prepare", row{}))
	check(s.prepareInbox(ctx))
	_, err = s.db.Exec("INSERT INTO pk_orders(id,v_title,v_city) SELECT gen_random_uuid()::text,'Order '||i,'Paris' FROM generate_series(1,10000) AS i")
	check(err)
	records, err := s.list(context.WithValue(ctx, pageKey{}, window{size: 64}), resource)
	check(err)
	acl := map[string]string{}
	gate := &authGate{store: s, guard: newAdmission(), acl: filepath.Join(t.TempDir(), "roles.json"), active: map[string]browserSession{}, key: uuid.NewString()}
	srv := httptest.NewUnstartedServer(gate)
	gate.host = srv.Listener.Addr().String()
	gate.routes = map[string]http.Handler{"admin": handler(Config{Role: "admin", Database: "postgres", Resources: []Resource{resource}}, s, gate.host, gate.key)}
	for i := 0; i < 64; i++ {
		id := fmt.Sprint(i)
		acl[id] = "admin"
		gate.active[id] = browserSession{id, time.Now().Add(time.Hour), time.Now().Add(time.Hour)}
	}
	data, _ := json.Marshal(acl)
	check(os.WriteFile(gate.acl, data, 0600))
	srv.StartTLS()
	defer srv.Close()
	client := srv.Client()
	client.Timeout = 8 * time.Second
	client.Transport.(*http.Transport).MaxIdleConnsPerHost = 64
	defer client.CloseIdleConnections()
	audit, err := os.CreateTemp(t.TempDir(), "audit")
	check(err)
	defer audit.Close()
	defer log.SetOutput(log.Writer())
	log.SetOutput(audit)
	type sample struct {
		latency time.Duration
		ok      bool
	}
	for _, phase := range []struct{ workers, seconds int }{{4, 4}, {8, 20}, {32, 30}, {64, 30}, {8, 10}} {
		before := s.db.Stats()
		start := time.Now()
		end := start.Add(time.Duration(phase.seconds) * time.Second)
		var wg sync.WaitGroup
		var mu sync.Mutex
		var samples []sample
		for i := 0; i < phase.workers; i++ {
			wg.Add(1)
			go func(i int) {
				defer wg.Done()
				rec := records[i]
				rec.Values[1] = "London"
				body, _ := json.Marshal(rec)
				var local []sample
				for n := i; time.Now().Before(end); n++ {
					method, path, payload, expected := "GET", "/api/Orders?limit=25&offset=25", "", 200
					switch n % 10 {
					case 0:
						method, path, payload, expected = "PUT", "/api/Orders", string(body), 204
					case 1:
						path = "/_panel/profile"
					}
					began := time.Now()
					req, _ := http.NewRequest(method, srv.URL+path, strings.NewReader(payload))
					req.Header.Set("Origin", srv.URL)
					req.Header.Set("Content-Type", "application/json")
					req.AddCookie(&http.Cookie{Name: sessionCookie, Value: fmt.Sprint(i)})
					res, e := client.Do(req)
					ok := false
					if e == nil {
						b, readErr := io.ReadAll(res.Body)
						res.Body.Close()
						ok = readErr == nil && res.StatusCode == expected
						if ok && expected == 200 {
							if path == "/_panel/profile" {
								var p profile
								ok = json.Unmarshal(b, &p) == nil && p.Events != nil
							} else {
								var rows []row
								ok = json.Unmarshal(b, &rows) == nil && len(rows) == 25
							}
						}
					}
					local = append(local, sample{time.Since(began), ok})
				}
				mu.Lock()
				samples = append(samples, local...)
				mu.Unlock()
			}(i)
		}
		wg.Wait()
		duration := time.Since(start)
		sort.Slice(samples, func(i, j int) bool { return samples[i].latency < samples[j].latency })
		errors := 0
		for _, s := range samples {
			if !s.ok {
				errors++
			}
		}
		pct := func(p int) float64 {
			return float64(samples[(len(samples)-1)*p/100].latency) / float64(time.Millisecond)
		}
		t.Logf("workers=%d seconds=%.2f requests=%d failed=%d rps=%.1f p50=%.2fms p95=%.2fms p99=%.2fms", phase.workers, duration.Seconds(), len(samples), errors, float64(len(samples))/duration.Seconds(), pct(50), pct(95), pct(99))
		after := s.db.Stats()
		t.Logf("pool waits=%d idle_closes=%d", after.WaitCount-before.WaitCount, after.MaxIdleClosed-before.MaxIdleClosed)
		if errors != 0 {
			t.Error("workload returned errors")
		}
	}
	var changed int
	check(s.db.QueryRow("SELECT count(*) FROM pk_orders WHERE v_city='London'").Scan(&changed))
	if changed != 64 {
		t.Fatal("persisted writes", changed)
	}
}
