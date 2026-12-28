# PanelKit feature map

This page describes the capabilities in the current source tree. A feature is available only in the runtimes listed below; similarly named APIs do not imply that every runtime owns the same database or authentication layer.

## Admin UI

- **Embedded admin:** JavaScript, Spring Boot and ASP.NET Core packages serve the PanelKit renderer. It includes resource lists, search, sorting, paging, forms and wizards, relation managers, dashboard widgets, notifications, themes, and custom actions.
- **React SDK:** `@panelkiit/react` provides composable dashboard, table, form, navigation, feedback, commerce and relationship components. Tables support controlled server query state; `createDataProvider` maps that state to PanelKit list/CRUD/action endpoints, including partial-result bulk actions. `createGraphQLProvider` maps domain operations to GraphQL, `withQueryCache` adds TTL list caching with write invalidation, and `subscribeToEvents` consumes app-owned JSON SSE streams. `createRelationshipProvider` scopes related list queries to a parent and dispatches attach/detach host actions.
- **Import and localization:** the React SDK parses bounded CSV uploads with header mapping and strict/lenient validation. `AdminPanel` accepts locale and a message catalog for shared controls; `Money` and `Calendar` use `Intl` formatting. App data and server validation messages remain application-owned.
- **Customization:** theme tokens, colors, icons, component props and CSS variables are configurable. The embedded renderer and React SDK have separate component APIs.

## Data and security

- **Standalone server:** the Go CLI supports PostgreSQL, MySQL, SQL Server and MongoDB. It can inspect supported tables and direct foreign keys, serve CRUD, and persist profiles, notifications and plugin installs.
- **Native ORM CRUD:** Java/Hibernate, JavaScript/Prisma and .NET/EF Core adapters implement field-mapped CRUD, tenant scoping hooks, safe search/filter/sort allowlists, bounded page sizes and optional `{ rows, total }` metadata.
- **Native host integrations:** Express, Spring Boot and ASP.NET Core mount the panel in an existing app and use that app's authenticated identity and services.
- **Authorization:** PanelKit enforces configured resource and operation role checks. Native hosts also accept field policies for read/create/update/filter and per-record action authorization callbacks; denied field reads are redacted before returning JSON. Host applications remain responsible for resolving record ownership, tenant policy, business validation, CSRF/authentication configuration and transaction boundaries.
- **Audit:** CRUD and action hooks provide structured audit events. The host must persist them; durable examples are included for Prisma, Hibernate and EF Core. React `AuditLog` displays persisted event metadata and optional before/after snapshots but does not provide an audit API or storage.
- **Authentication:** the standalone production path supports OIDC. Native hosts rely on the host's established authentication middleware.

## Plugins and extensions

- **Builder plugins:** trusted code can extend resource definitions during application setup.
- **Backend actions:** trusted application code can register and remove named actions at runtime in Express, Spring Boot and ASP.NET Core.
- **Action lifecycle hooks:** all three native host SDKs can run `before`/`after` callbacks around backend actions, for cross-cutting validation, authorization and audit integration.
- **Standalone marketplace:** built-in or imported manifests can add widgets. Optional script and numeric WASM plugins run in bounded browser workers, require admin consent, and can be disabled by configuration. Registry-backed installs, updates and uninstall are supported.
- **Boundary:** the marketplace does not upload or execute arbitrary server modules. Backend callbacks run as trusted host code. Client plugins must never be used as an authorization boundary.

## ORM and database verification

The GitHub Actions ORM workflow defines all 12 combinations of Hibernate, Prisma and EF Core with PostgreSQL, MySQL, SQL Server and MongoDB. It creates disposable databases and tests CRUD and tenant isolation. MongoDB support depends on the provider-specific mapping configured by each ORM. A local matrix run is useful, but the hosted CI matrix is the full cross-provider check.

## Remaining deployment work

PanelKit provides reusable building blocks, not a turnkey business backend. Before a production deployment, the application owner still needs to configure identity, tenant and object-level rules, database migrations and backups, TLS, rate limits, observability, audit retention and recovery. UI features cannot supply those policies without application-specific choices.

