# PanelKit 1.1 load test

The final Windows run handled **305,292 requests with zero observed failures** over approximately 94 seconds, including warm-up and recovery. The test exercised the production Go OIDC gate with pre-established sessions, a local TLS listener, database pool, role file, audit writes and a disposable PostgreSQL 19 database. No public application or client database received traffic.

## Measured results

| Phase | Clients | Seconds | Requests | Requests/s | p50 ms | p95 ms | p99 ms | Failures |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Warm-up | 4 | 4.00 | 9,147 | 2,285.7 | 1.65 | 2.81 | 3.85 | 0 |
| Steady | 8 | 20.01 | 65,739 | 3,285.8 | 2.22 | 4.66 | 6.32 | 0 |
| Higher concurrency | 32 | 30.01 | 109,068 | 3,634.5 | 7.61 | 18.11 | 25.90 | 0 |
| Peak concurrency | 64 | 30.01 | 88,265 | 2,941.0 | 17.78 | 50.21 | 68.69 | 0 |
| Recovery | 8 | 10.00 | 33,073 | 3,306.1 | 2.23 | 4.49 | 6.19 | 0 |

Each worker alternated through a fixed mix of 80% paginated 25-row reads, 10% profile reads and 10% updates. The database contained 10,000 synthetic orders. Updates repeatedly set a worker-specific order to the same value. The test checked HTTP status, decoded read results, page length and the final 64 updated records. Timing includes the client request, response read and response checks. The client uses an eight-second timeout.

## Pool comparison

A preliminary run overlapped with another build. It was excluded from the comparison. A repeat with six idle connections and 24 maximum open connections produced the following results. We then retained up to 24 idle connections with a two-minute idle timeout and kept the maximum open count unchanged.

| Clients | Previous p95 ms | Tuned p95 ms | Previous idle closures | Tuned idle closures |
| --- | ---: | ---: | ---: | ---: |
| 8 | 6.72 | 4.66 | 229 | 0 |
| 32 | 414.33 | 18.11 | 819 | 0 |
| 64 | 530.57 | 50.21 | 928 | 0 |

The 64-client phase still recorded 42,547 waits for a database connection. Throughput fell as concurrency increased from 32 to 64. Size database capacity across replicas and test queueing under your workload. Do not use the peak numbers as guaranteed throughput. The two runs were sequential and dependencies changed between runs, so this comparison does not isolate a single causal factor.

## Reproduction and limitations

See [load_test.go](load_test.go) and the [Release readiness workflow](.github/workflows/release-checks.yml). The load job creates a disposable PostgreSQL 17 service on the GitHub runner. To reproduce locally provision a fresh, isolated PostgreSQL database named bench and test user pk11 on loopback port 54911. The fixture requires PANELKIT_DISPOSABLE_LOAD=postgres and PANELKIT_DSN=postgres://pk11@127.0.0.1:54911/bench?sslmode=disable. Use only a disposable, single-user test environment. Run once per fresh database.

    go test -count=1 -timeout=4m -run '^TestProductionWorkload$' -v .

The test cannot be directed at a remote HTTP endpoint. It uses a closed loop with no think time. It does not exercise a live identity provider, network latency between hosts, external load balancers, multi-replica deployments, large files, all database engines, long-duration leaks or production data distributions. A deployment-specific soak test and capacity plan are still necessary.
