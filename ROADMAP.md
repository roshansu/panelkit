# PanelKit roadmap status

This is the eight-phase roadmap requested in the PanelKit comparison work. “Implemented” means code exists; “partial” identifies the exact remaining acceptance gap. Local tests and external CI are reported separately.

## Phase 1 — CRUD and authorization parity

**Implemented across Express, Spring and ASP.NET Core.** Shared field view metadata covers list/detail/create/edit/filter; React `SchemaFields` and the embedded renderer honor it. Static role rules and runtime field policies enforce read/create/update/filter decisions on the server; denied reads are redacted, and denied writes and filters return 403. Resource-scoped and record-scoped actions share lifecycle and authorization hooks. React exposes sequential bulk results with partial failures and an atomic option; each host provides the matching bulk route and requires an application transaction wrapper. Direct API tests cover allowed and denied field/action requests, malformed field arrays, action lifecycle hooks and transaction route checks.

## Phase 2 — Relationships

JpaLinks, EntityLinks and prismaRelations support junction persistence with application-supplied authorization and endpoint checks. H2 and SQLite fixtures exercised relationship changes. The Express browser fixture verified attach, detach and delete. [All 12 database jobs passed](https://github.com/roshansu/panelkit/actions/runs/52223111079). Concurrent link contention and native composite primary keys remain unverified. Applications supply many-to-many list joins and database uniqueness constraints.

## Phase 3 — Embedded UI

PanelKitV1 supports page routing, fields, action forms, overrides and React mounting. Connected React accepts build-time component configuration in examples/ui/connected-config.jsx. The standard renderer was tested in Edge. Custom connected components require a separate host build.

## Phase 4 — Data operations

Node utilities provide filtered cursor exports, bounded CSV/JSON previews, field mapping, validation, report persistence, local and S3 client adapters, versioned soft deletes and an authorized history handler. SQLite history uses a separate store. Applications supply domain transactions and column projections. A scoped SQLite queue accepts bounded chunks with recoverable worker leases. Loopback S3-compatible operations passed. Cloud bucket policies and equivalent native Java/.NET utilities remain outstanding.

## Phase 5 — Providers

React offers REST and configurable GraphQL providers, latest-request cancellation, bounded retries, optimistic rollback, TTL cache and invalidation across tabs. ORM list handlers accept recordId. Node provides a scoped SSE handler. Reconnection replay and native Java/.NET live providers remain outstanding.

## Phase 6 — Localization and accessibility

Added locale, direction and motion controls, resource labels, dialog names and seven targeted axe rules. React keyboard and mobile tests passed. Complete translation coverage, manual assistive technology checks and every menu/form combination are still open.

## Phase 7 — Integrations

NestJS with Express and Fastify with the Express bridge passed local HTTPS list checks. Trusted backend plugins have versioned registration, permission checks, settings, lifecycle, upgrade recovery and a harness. No external registry publication or third-party plugin certification was performed.

## Phase 8 — Verification

See the [platform guide](docs/platform.html) for reproduction commands, timing distributions and limitations. Local checks passed for React (21 tests), platform operations (8 tests), Edge CRUD and relationship workflows, Express, Kestrel, Spring/Hibernate, EF Core, Prisma, NestJS, Fastify, Go, React declarations and 49 documentation examples. CI includes the new Node and browser fixtures. Hosted CI exercised all 12 ORM cells and a disposable PostgreSQL load fixture. The CI measurements do not establish production capacity. Full browser workflows against every database remain outstanding.

Applications own authentication, tenant isolation, transaction boundaries, backup and restore, retention, rate limits and deployment configuration.
