# PanelKit 0.5 host integration

Choose one hosting model. Native adapters serve the UI and API at /admin inside an existing HTTPS application. They use its authenticated principal, data services and transaction boundaries. They do not launch Go or need PANELKIT_DSN. The separate Go CLI uses its own database adapters and can authenticate through OpenID Connect.

## Native request contract

Mount at the site root on an HTTPS origin such as https://staff.example.org with no trailing slash. Use the canonical external scheme and host. If TLS terminates upstream, configure trusted proxy handling in the host for that proxy alone. Preserve Origin, Host and the X-PanelKit header. Do not enable cross-origin access. Keep the host's authentication, request limits, CSRF protection, authorization, error handling and logging active. Supply an explicit role of viewer, editor or admin. Clients cannot choose their roles.

The adapter exposes GET /admin/ and the following API routes. Use the resource name with its original casing.

| Request | Host responsibility |
| --- | --- |
| GET /admin/api/Orders?offset=0&limit=8 | Return an array of rows, e.g. [{"id":"42","values":["Draft"]}]. Use stable ordering and the field order in the resource. Missing pagination is used for pickers and Load all. |
| POST /admin/api/Orders | Validate values and create a record. |
| PUT /admin/api/Orders | Validate id and values, load the current record and update allowed fields. |
| DELETE /admin/api/Orders | Delete the specified id after domain checks. |
| POST /admin/api/Orders/actions/Billing_pay | Resolve a registered action. Only the id is passed as the action argument. |

The adapters enforce role and resource checks. The application must enforce object ownership, tenant isolation, field validation and database transactions. Never concatenate a route value into SQL. Use an explicit resource-to-service mapping. Throw on failures and configure the host to return a non-success status without exception details. A successful write or callback returns 204. The UI then refreshes the list. Bulk callbacks run once per selected record, sequentially. Use idempotent handlers for irreversible work.

## Express 5

Install the local npm archive and Express 5. TypeScript users should also install @types/express. Register your authenticated session or OIDC middleware before this router. The example assumes the application already supplies a verified req.user and an orders service.

```js
import { Panel, Resource, Field } from '@panelkiit/core'
import { panelKit } from '@panelkiit/core/express'

const panel = Panel.make('postgres').resources(
  Resource.make('Orders').form(Field.make('Status'))
)
const host = panelKit({
  panel,
  origin: 'https://staff.example.org',
  identity: req => req.user && { id: req.user.sub, role: req.user.panelRole },
  handle: ctx => orders.dispatch(ctx)
})
app.use('/admin', host.router)
const uninstall = host.install({
  name: 'Billing',
  actions: [{
    resource: 'Orders', key: 'pay', label: 'Mark paid',
    run: async ({ user, id }) => { await orders.markPaid(user.id, id) }
  }]
})
```

Call uninstall() to withdraw the plugin. An identity resolver should only use verified server-side identity. Never copy roles from client headers, cookies or query parameters. Test fixture in examples/hosts/express.mjs.

## Spring Boot 3.5 / Java 17

Use Maven with sdk/java/pom.xml or install the artifact and companion POM into your local repository. The controller is a Spring MVC bean. Register it once in the host and protect /admin/** with your Spring Security filter chain. Map the authorized principal to ROLE_admin, ROLE_editor or ROLE_viewer. Keep CSRF protection enabled. The controller forwards the Spring CSRF token to the panel's same-origin requests.

```java
import dev.panelkit.Panel;
import dev.panelkit.PanelController;
import org.springframework.context.annotation.Bean;

@Bean
PanelController panelController(OrderService orders) throws java.io.IOException {
    var panel = Panel.make("postgres").resources(
        Panel.Resource.make("Orders").form(Panel.Field.make("Status")));
    var host = new PanelController(panel, "https://staff.example.org", orders::dispatch);
    host.install("Billing", new PanelController.Action(
        "Orders", "pay", "Mark paid", false,
        (request, id) -> orders.markPaid(request.getUserPrincipal(), id)));
    return host;
}
```

OrderService.dispatch receives HttpServletRequest, resource name and a JsonNode body (null for reads). It returns rows or null on a successful write. Call host.remove("Billing") to disable the callback. The Maven test uses MockMvc and a test principal.

## ASP.NET Core 8

Add the local NuGet package. Register authentication and a named authorization policy before building the application. Use a validated cookie or OpenID Connect principal with NameIdentifier or Name and the role claims admin, editor or viewer. The example assumes an Orders service that implements the data and callback contract.

```csharp
using PanelKit;
builder.Services.AddAuthorization(o => o.AddPolicy("PanelStaff", p =>
    p.RequireAuthenticatedUser().RequireRole("admin","editor","viewer")));
// Register the host's authentication scheme and services before Build.
var app = builder.Build();
app.UseAuthentication();
app.UseAuthorization();
var panel = Panel.Make("postgres").Resources(
    Resource.Make("Orders").Form(Field.Make("Status")));
var host = new PanelHost(panel, "https://staff.example.org",
    (ctx, resource, body) => ctx.RequestServices.GetRequiredService<Orders>()
        .Dispatch(ctx, resource, body));
host.Install("Billing", new BackendAction("Orders", "pay", "Mark paid",
    (ctx, id) => ctx.RequestServices.GetRequiredService<Orders>().MarkPaid(ctx.User,id)));
app.MapPanelKit(host, "PanelStaff");
```

Dispatch returns Task<object> and receives HttpContext, string and JsonElement?. Resolve scoped services per request. Call host.Remove("Billing") to remove a plugin. The Kestrel test in examples/hosts/net uses local cookie authentication.

## Runtime plugin lifetime

Install and remove named action bundles from trusted application code while the server runs. Use unique alphanumeric plugin and action names starting with a letter. Admin-only is the default. To permit editors too, pass roles: ['admin','editor'] in Express, true for the Java editors argument or Editors: true in C#. Viewer actions and writes on read-only models are denied. The server checks the current registry at invocation. Reload open panels to update buttons. Already running callbacks may finish. Apply changes on each replica. There is no remote module upload, untrusted sandbox, or arbitrary code loader.

## Standalone OpenID Connect

Use a dedicated HTTPS origin with a confidential OIDC web client, authorization code flow, S256 PKCE and query-mode callback at /oidc/callback. Register the exact URL, e.g. https://staff.example.org/oidc/callback. Provide values via your secret manager and service environment. Do not put credentials in panelkit.json.

| Environment | Required value |
| --- | --- |
| PANELKIT_ORIGIN | Canonical HTTPS origin without path or trailing slash |
| PANELKIT_ISSUER | HTTPS issuer URL matching discovery |
| PANELKIT_CLIENT_ID, PANELKIT_CLIENT_SECRET | Confidential client credentials |
| PANELKIT_GRANTS | Path to a protected JSON object keyed by exact issuer subject strings, e.g. {"subject-123":"viewer"} |
| PANELKIT_CERT, PANELKIT_KEY | TLS certificate chain and private key file paths |
| PANELKIT_LISTEN | Listener, defaults to 127.0.0.1:8443 |
| PANELKIT_ACR | Optional exact required authentication context value. Configure the provider's MFA policy and use its documented value. |
| PANELKIT_DSN | Least-privileged database connection, plus PANELKIT_MONGO_DB for MongoDB |

Run panelkit serve --oidc, optionally with --generated. The issuer environment variable also selects OIDC. Use the explicit flag in the service definition so missing configuration fails closed. There is no fallback to local accounts or role links in this mode. The Go HTTPS listener validates Host itself and does not trust forwarded headers. Preserve the origin host if proxying over HTTPS. A dedicated host matters because cookies are scoped to the host, not the port. The listener sends HSTS.

Sessions are held in one server process, expire after 15 idle minutes or at the earlier of ID-token expiration and eight hours. A restart signs users out. Logout ends the PanelKit session only. Revoke local access by removing a subject from the grants file, which is read on every authenticated request. Keep the file outside the web root and replace it atomically. For account suspension at the provider, also remove the local grant. Re-authentication is required after expiry. MFA is not assumed from an arbitrary claim. Verify it with the actual issuer.

Before external deployment, test the configured issuer, TLS chain, MFA and role grants, access revocation, per-tenant data controls, audit retention, backup and restore, and rate limits at the ingress. Use a single instance or sticky routing with consistent grants. Do not deploy the password-file mode or URL tokens as a public login. Go builds now require Go 1.26 or newer.

## Rebuild and test

From panelkit run node sdk/assets.mjs whenever preview.html or studio.js changes. Then build the three SDKs with npm pack from sdk/javascript, mvn -f sdk/java/pom.xml package, and dotnet pack sdk/dotnet -c Release. The generated HTML is embedded in all packages. Run go test ./... and go vet ./... for the standalone server. The OIDC test uses an isolated HTTPS provider with temporary test keys.

For the HTTPS fixtures set TEST_KEY and TEST_CERT to temporary PEM files valid for 127.0.0.1. Run node examples/hosts/express.mjs and dotnet run --project examples/hosts/net. Optional TEST_PLAYWRIGHT is a file URL to playwright-core's index.mjs for the Edge UI test. Do not deploy the fixture identity handlers.

