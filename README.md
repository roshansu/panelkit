# PanelKit

[Live UI components](https://roshansu.github.io/panelkit/components.html) · [Spring Boot 1.9](https://roshansu.github.io/panelkit/#nativeui/java) · [ASP.NET Core 1.9](https://roshansu.github.io/panelkit/#nativeui/dotnet)

Choose your framework in the component gallery to copy source or download a starter project. The Java and .NET packages include the browser renderer. The CLI, JavaScript core and React packages keep their independent versions.


Build an admin panel from resource definitions in Java, JavaScript/TypeScript or C#. Run it as a standalone Go server or mount it in Spring Boot, Express or ASP.NET Core.

[Documentation v1.9](https://roshansu.github.io/panelkit/) · [Live demo](https://roshansu.github.io/panelkit/demo.html?v=1.3) · [Guide sources](V15.md)

## Deploy Orders

[Choose a framework and database](https://roshansu.github.io/panelkit/#deployment/javascript/postgres) for mutual TLS, certificate-based staff roles, baseline migrations and systemd deployment. The three deployment ZIPs use PostgreSQL, MySQL, SQL Server or MongoDB. They are separate from the local demos below.

## Database-backed CRUD tutorials

Each project includes local HTTPS, authentication and server-enforced viewer, editor and admin permissions.

- [Express with Prisma and SQLite](https://roshansu.github.io/panelkit/#express/javascript)
- [Spring Boot with Hibernate and H2](https://roshansu.github.io/panelkit/#spring/java)
- [ASP.NET Core with EF Core and SQLite](https://roshansu.github.io/panelkit/#aspnet/dotnet)

## SDK packages

- JavaScript uses `npm install @panelkiit/core@1.2.0` (two i’s in the npm scope).
- .NET uses `dotnet add package PanelKit --version 1.9.0`.
- Java uses `io.github.roshansu:panelkit-spring:1.9.0`.

## Install the v1.2.0 CLI

PanelKit is open source under the [MIT License](LICENSE). Git, Go and Node.js are unnecessary for the CLI. Review the installer before execution.

Windows PowerShell

    irm https://raw.githubusercontent.com/roshansu/panelkit/main/install.ps1 | iex

macOS or Linux

    curl -fsSL https://raw.githubusercontent.com/roshansu/panelkit/main/install.sh | sh

Open a new terminal and run panelkit version. Alternatively extract the [universal ZIP](https://github.com/roshansu/panelkit/releases/tag/v1.2.0) and run ./install.cmd. Open studio.html for an offline demo.

- [Release setup and package checks](V12.md)
- [Deployment checks and v1.1 changes](V11.md)
- [Windows signing, Apple notarization and SDK registry setup](SIGNING.md)
- [Security review](SECURITY.md) and [load test results](LOADTEST.md)
- [JavaScript plugins, ORM matrix and production deployment](V10.md)
- [Executable widgets, database checks and platform signing](V09.md)
- [Third-party plugins, database inbox and SDK publishing](V08.md)
- [Marketplace, inbox, updates and release maintenance](V07.md)
- [Automatic ORM controllers, design studio and widget packs](V06.md)
- [Native integrations, callbacks and authentication](HOSTING.md)

The guides below cover earlier features. See V11.md for current installation and persistence behavior.

## v0.5 hosting compatibility

[Native integrations, runtime callbacks and HTTPS authentication](HOSTING.md)

Mount the studio directly in Express 5, Spring Boot 3.5 or ASP.NET Core 8. These adapters use application services and authenticated identities. The standalone Go server now supports panelkit serve --oidc. Keep the legacy password and role-link modes local.

The v0.5 packages are under dist/v05. The following sections describe the earlier standalone features and configuration builders.
## Standalone studio and resource builders (v0.4 compatibility)

PanelKit is a local development studio. The Java 17, JavaScript/TypeScript and .NET 8 libraries produce the same JSON contract. The standalone Go CLI serves the UI and database API. The builders alone produce configuration. Use the v0.5 adapters in HOSTING.md for routes and application callbacks.

## Try the studio

From a fresh directory copy examples/studio.json to panelkit.json. With the binary on your PATH run panelkit preview and open the file it prints. This is an offline sample with temporary data. Select Customers → Related to manage invoices and tag memberships. In Invoices, edit a record and use Next to try formatted text, repeating items and attachments.

For a live panel set PANELKIT_DSN as described below. Use a new empty development database for this example. Run panelkit prepare once for managed resources. Existing tables follow the separate generate workflow below.

## Native builders

The examples print JSON on stdout. Save the output as panelkit.json in a new directory. These commands assume the tooling for the chosen SDK is installed. Build packages under dist/v04 are local artifacts, not published releases.

| SDK | Example | Local package |
| --- | --- | --- |
| Java 17 | examples/Demo.java | panelkit-0.4.jar |
| Node.js ESM with declarations | examples/demo.mjs | panelkit-core-0.4.0.tgz |
| .NET 8 | examples/dotnet/Program.cs | PanelKit.0.4.0.nupkg |

From the panelkit directory:

    node examples/demo.mjs
    javac -d dist/classes sdk/java/src/main/java/dev/panelkit/Panel.java examples/Demo.java
    java -cp dist/classes Demo
    dotnet run --project examples/dotnet/Demo.csproj

A JavaScript example follows. Java uses Panel.make with Panel.Field and Panel.Resource. C# uses PascalCase methods such as Panel.Make, Resource.Make and Field.Make.

```js
import { Panel, Resource, Field } from './sdk/javascript/index.mjs'
const invoices = Resource.make('Invoices').form(
  Field.make('Title').required().step('Details'),
  Field.make('Amount','number').step('Details'),
  Field.make('Status').options('Draft','Paid').step('Billing'),
  Field.make('Receipt','image').optional().step('Billing')
).action('Mark paid','Status','Paid').widget('Average','avg','Amount')
const panel = Panel.make('postgres').resources(invoices)
  .plugin(p => p.resources(Resource.make('Tags').form(Field.make('Name'))))
console.log(panel.json())
```

Plugins are trusted builder callbacks run when generating the configuration. They can register resources, actions, widgets and theme settings. The v0.5 host adapters also support trusted action registration at runtime. Use existing(key, writable) for an existing SQL resource. Java requires both arguments. Complete each resource before registering it.

## Multi-user mode

In the same working directory as panelkit.json, create separate users before starting the server. Each invocation reads one password line from stdin, 12–72 bytes. Use a password manager pipe or a hidden prompt. For example, in PowerShell 7:

    Read-Host 'Admin password' -MaskInput | panelkit user alex admin
    Read-Host 'Editor password' -MaskInput | panelkit user maya editor
    Read-Host 'Viewer password' -MaskInput | panelkit user robin viewer
    panelkit serve

Use panelkit serve --generated for generated models. The account file .panelkit-users.json activates multi-user mode. Set "multi": true in the chosen config to require that file and fail closed if absent. Protect it with operating system permissions. Repeat user NAME ROLE to reset the password or change the role. Use panelkit user NAME remove to revoke access. Restart after account changes. Do not pass --role in multi-user mode. The server uses the account role, which overrides the default configuration role. Keep discovered models read-only until reviewed.

Passwords are bcrypt hashes. Session cookies are HttpOnly and SameSite Strict, expire after eight hours, and are invalidated on logout or server restart. Login attempts are capped at 20 per minute per process. The local listener uses HTTP on loopback. Only run on a trusted machine. There is no public hosting setup, MFA, account recovery, per-tenant isolation or audit log. Without accounts and without multi enabled, the legacy single-role URL still works.

## Studio controls and limits

- Use step on fields to group a form into a wizard. Richtext stores a Markdown subset with bold, italics, inline code and a plain DOM preview. Repeater stores a JSON string array, up to 100 items and 4096 bytes total.
- File and image fields store inline JSON with a name and base64 data. PNG and JPEG are supported, with text and PDF also allowed for file. Limit 240 KiB each, 2 MiB per request. There is no malware scanner. Only accept trusted files. Existing databases need columns large enough for the encoded data. New managed MySQL tables use MEDIUMTEXT.
- A belongsTo field creates a reference selector and a Related manager on the parent. Add or edit child rows there. A resource containing exactly two reference fields acts as a join table. Attach creates a join row and Detach deletes only that row, requiring admin. Add database constraints for uniqueness and deletion integrity. Managed references use application-level checks. Avoid deleting referenced parents.
- The action builder assigns a fixed field value through normal edit permissions. Bulk changes run sequentially and report partial progress. They are not transactional. Widgets support count, distinct, sum and avg over current results.
- Live lists request seven records plus one lookahead using limit and offset. Filtering, sorting, metrics and export operate on the loaded page. Load all switches to the full list for small datasets. Relationship selectors and managers still load all options. The unpaginated endpoint remains available.
- Use go test ./... and go vet ./... for checks. Native examples can be compared as parsed JSON. The standalone preview is a demonstration only. Authentication and server authorization require serve.



## Generate resources from an existing database

Set PANELKIT_DSN in your terminal using the formats below. MongoDB also requires PANELKIT_MONGO_DB. Start with a read-only database account and a development copy. In a new working directory run the following, skipping init if panelkit.json already exists.

    panelkit init --framework nextjs --database postgres
    panelkit generate
    panelkit serve --generated --role viewer

Generate uses the driver in panelkit.json and writes panelkit.generated.json without overwriting either file. Review all fields before serving. Move the generated file aside before regenerating. Do not run prepare for generated resources. The server connects to the database currently selected by the environment. It does not verify database identity.

PostgreSQL uses the current schema, MySQL the selected database and SQL Server the default schema. Single primary keys and direct foreign keys to primary keys are supported. Tables without a supported key or visible columns are skipped. The CLI omits common sensitive names and some binary fields. Check manually for other confidential data. Use unique simple identifiers up to 48 characters. Composite keys, automatic migrations and many-to-many editors are outside this version.

MongoDB samples up to 50 documents per collection, exposes simple scalar fields and suggests potential references with hint. These guesses are not enforced. Discovered MongoDB collections are read-only. Managed MongoDB resources still support CRUD.

## Permissions and writes

In legacy single-role mode a random URL token grants the role of the running server. Launch separate instances for different roles. This is local role-based access, not a user directory, login flow or row-level security. Treat the whole URL as a credential.

| Role | Read and export | Create and edit | Delete |
| --- | --- | --- | --- |
| viewer | Yes | No | No |
| editor | Yes | Yes | No |
| admin | Yes | Yes | Yes |

Generated configurations default to viewer. Existing managed configurations without a role default to admin for compatibility. Use --role explicitly. An optional model roles list restricts the resource to those roles, including for admin. Hidden columns are not an access control.

Generated SQL resources also require writable set to true on the specific model before any edits. Review the fields first. Only enable writes for tables with auto-generated keys and compatible editable columns. Omit computed fields and timestamps. Blank optional inputs become NULL. All listed fields are submitted on updates. Native foreign keys enforce references. Test against a copy before using real data.

Example models entry in a generated SQL configuration:

```json
"models": {
  "invoices": {
    "key": "id",
    "writable": true,
    "roles": ["admin", "editor"],
    "form": {
      "client_id": {"type": "select", "reference": "clients"},
      "amount": {"type": "number"},
      "due": {"type": "date", "optional": true},
      "status": {"type": "select", "options": ["Draft", "Paid"]},
      "notes": {"type": "textarea", "optional": true},
      "paid": {"type": "toggle"}
    }
  }
}
```

Keep the clients resource and its model in the same configuration. A relationship selector uses the first field as a label and stores the key. Managed resources use the same form definitions without key. Email, number, date, toggle and select values are validated by the API. Load all and relationship pickers load all records into memory. Dashboard cards show matching records, counts by category and the first numeric field total or field completeness. Totals are for exploration, not exact financial calculations.

Try dist/v03/panelkit-922715808.html offline. Select Invoices and New record to try the relationship field and typed inputs. See dist/v03/panelkit.json for the example configuration.

## Managed resources


Standalone local admin studio. Use the binary in dist for your OS and CPU (darwin means macOS, amd64 means x64). Put it on PATH or invoke it by full path. On Unix set the executable bit with chmod +x panelkit. No Node.js or Go runtime required.

## Start with sample data

    panelkit detect
    panelkit init --framework nextjs --database postgres
    panelkit preview

Open the generated HTML file. It works offline and preview records reset on reload. Each preview uses a snapshot of panelkit.json. Run init without flags to select the language and framework interactively. Supported framework labels are nextjs, express, nestjs, spring-boot and aspnet. They are metadata, not native SDK integrations. To upgrade an existing configuration add a top-level database property and optionally theme.

## Connect a dedicated development database

Use a separate empty database. Set PANELKIT_DSN in the process environment. Replace the placeholders below with your own local settings. Do not store credentials in the JSON file or browser.

| database | Local DSN example |
| --- | --- |
| postgres | postgres://USER:PASSWORD@127.0.0.1:5432/panelkit?sslmode=disable |
| mysql | USER:PASSWORD@tcp(127.0.0.1:3306)/panelkit?charset=utf8mb4 |
| sqlserver | sqlserver://USER:PASSWORD@127.0.0.1:1433?database=panelkit |
| mongodb | mongodb://USER:PASSWORD@127.0.0.1:27017 |

MongoDB also requires PANELKIT_MONGO_DB set to the database name. Use trusted TLS settings for remote connections.

    panelkit prepare
    panelkit serve

Prepare creates missing SQL tables and never alters existing schemas. MongoDB creates collections on first insert. Serve prints a private loopback URL with a temporary access token. Open that exact URL and stop with Ctrl+C. Anyone holding the URL on the machine has the selected role. Do not share the URL or expose this service publicly. There is no audit trail.

## Design your panel

Use Customize to edit the brand, accent, mode, corners, density, logo and active resource icon. Download config saves the complete updated JSON. Review and replace your project's panelkit.json and restart serve or regenerate the preview. The sun and moon button toggles light and dark. Custom icons accept emoji, built-in names or named 24 by 24 SVG path data. Example:

```json
{
  "language": "Java",
  "framework": "spring-boot",
  "database": "postgres",
  "theme": {
    "brand": "Northwind",
    "mode": "dark",
    "accent": "#14b8a6",
    "radius": 14,
    "density": "Compact",
    "logo": "grid",
    "icons": {"Orders": "diamond", "Customers": "users"},
    "paths": {"diamond": "M12 2 L22 12 L12 22 L2 12 Z"}
  },
  "resources": [
    {"name": "Orders", "fields": ["Reference", "Customer", "Status"]},
    {"name": "Customers", "fields": ["Name", "Email", "City"]}
  ]
}
```

Resource and field identifiers must start with a letter and contain at most 48 ASCII letters, digits or underscores. Names must be unique ignoring case. The field id is reserved. Orders maps to pk_orders with a string UUID id (_id in MongoDB) and required text fields v_reference, v_customer and v_status. Use consistent field names after creating a schema. There is no migration system or automatic mapping to existing business tables.

The last simple field supplies the filter options. Click a header to sort. Search includes hidden fields. Export writes all matching rows with visible fields to JSON. Column hiding is for display only. Offline previews use client-side pagination. Use small datasets.

## Development

Go 1.26+ is required to compile from source. Run go test ./... and go build -o panelkit.exe . on Windows. Use go build -o panelkit . on Unix. Set CGO_ENABLED=0 and GOOS / GOARCH for cross compilation.

Only use a disposable database without pkclients or pkinvoices tables. For integration testing set PANELKIT_TEST_DRIVER to the driver name and set the database environment variables above for a disposable database. Run go test -count=1 -run TestRoundTrip -v . The test creates and drops a randomly named test table or collection. Without this variable the test skips. The UI is embedded HTML, CSS and JavaScript.


Optional theme.palette.light and theme.palette.dark objects accept six-digit hex values for bg, paper, ink, muted and line. For example, add this inside theme to change light mode:

```json
"palette": {"light": {"bg":"#f2f7f6","paper":"#ffffff","ink":"#172924","muted":"#49665d","line":"#d3e8df"}}
```

Windows SQL Server builds also include named pipes. SQL Server LocalDB testing used SQL login credentials. Windows integrated authentication failed in the test environment.







[Platform guide and benchmarks](docs/platform.html) · [Implementation status](ROADMAP.md)
