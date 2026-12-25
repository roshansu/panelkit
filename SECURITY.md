# PanelKit security review for 1.1.0

## Scope

This is an internal defensive review of the release source, configuration and tests. It covers the standalone Go server, dependency metadata, plugin controls, authentication boundaries and release workflows. It does not certify a deployment or replace an independent assessment. No live customer environment or external identity provider was tested. Results are specific to this version and the advisory feeds available during the run.

| Control | Review and change | Evidence |
| --- | --- | --- |
| Dependency maintenance | The initial Go module inventory matched 12 published advisories on older x/net and x/crypto modules. This is a module match, not proof of application reachability. Upgraded to x/net 0.65.0, x/crypto 0.62.0 and compatible x/sys, x/text and x/sync versions. The repeat module check returned zero matches. | go.mod, go.sum and Release readiness |
| Request handling | The API and profile handlers now require one bounded JSON value and an end-of-input check. Requests with invalid or trailing data are refused before writes. | TestJSONBoundary, TestPrivateInbox |
| Resource limits | The production OIDC gate allows 96 active application requests and 360 new login starts per minute per process. Excess work gets 503 or 429 with Retry-After. Health checks remain available outside this admission budget. | TestAdmissionAndProbes, TestHealthEndpoints |
| Browser response policy | Added same-origin resource policy, camera, microphone and location restrictions and retained no-store, frame denial, no-referrer and MIME protections. OIDC enforces HTTPS host and write origin. | guard.go, oidc.go, TestOIDCFlow |
| Session controls | Checked state, nonce, PKCE, signed tokens, secure cookies, role revocation, sign-out and expiry using a local identity fixture. | oidc_test.go |
| Executable plugins | Admin consent, bounded worker runtimes, an execution disable switch and browser tests for isolation and termination. Client plugins cannot enforce server authorization. | Plugin runtime workflow, operations_test.go |
| Supply chain | Release metadata and installer hashes use the existing Ed25519 update key and SHA-256. Platform workflows verify signed inputs before handing them to the signing services. Registry uploads require a manual publish selection. | release/verify-platform.mjs, update_test.go and .github/workflows |

The npm runtime lockfile audit and the NuGet SDK transitive package advisory check returned no reported advisories in the local run. They do not cover every dependency in downstream host applications. The Java package build and integration suite are functional checks, not a Java dependency advisory report. Review your resolved host dependency graph and continue scanning after release.

## Reproduce the defensive checks

    go mod verify
    go vet ./...
    go test ./...
    go test -race ./...
    go install golang.org/x/vuln/cmd/govulncheck@v1.11.0
    govulncheck -scan module
    npm --prefix runtime audit
    dotnet list sdk/dotnet/PanelKit.csproj package --vulnerable --include-transitive

Use a platform with race detector support for the race run. The [release readiness workflow](https://github.com/roshansu/panelkit/actions/workflows/release-checks.yml) runs on clean hosted runners. The related [plugin tests](https://github.com/roshansu/panelkit/actions/workflows/plugins.yml) also verify the generated runtime.

## Operator requirements

* Terminate TLS on the configured OIDC origin and enforce per-client limits at the gateway. The process-wide admission budget does not identify clients. Keep health checks on trusted infrastructure and avoid session routing across unrelated replicas.
* Use a dedicated least-privilege database role, encrypted connections, private state storage and backups. Review database connection budgets per replica. Protect logs containing actor IDs. Keep deployment and signing keys separate.
* Review plugin publishers and requested fields. Turn off executable plugins with PANELKIT_DISABLE_EXECUTABLES=1 when their provenance or access is uncertain. Apply authorization and data validation in the host service.
* Review the [load test](LOADTEST.md) for fixture limits and the [signing guide](SIGNING.md) for current trust requirements. Assess the actual identity provider, tenant mappings, network perimeter and recovery process before a production rollout.

## Reporting

Use the repository's private GitHub security advisory reporting option if available. Otherwise ask the maintainers for a private reporting channel without posting sensitive details in a public issue. Include the affected version and deployment context. Do not send credentials or customer records.
