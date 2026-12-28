const $ = (id) => document.getElementById(id);
const escapeHtml = (s) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const base = "https://github.com/roshansu/panelkit";
const langs = {
  javascript: [
    "JavaScript",
    "Node.js 22 and npm",
    "node --version\nnpm --version",
    "npm init -y\nnpm install @panelkiit/core@2.3.0",
    "node app.mjs",
    "https://www.npmjs.com/package/@panelkiit/core",
    "npm",
    "https://nodejs.org/",
  ],
  java: [
    "Java",
    "JDK 17 and Maven 3.9",
    "java -version\nmvn -version",
    "mvn dependency:resolve",
    "mvn compile exec:java",
    "https://central.sonatype.com/artifact/io.github.roshansu/panelkit-spring/2.3.0",
    "Maven Central",
    "https://adoptium.net/",
  ],
  dotnet: [
    ".NET",
    ".NET 8 SDK",
    "dotnet --version",
    "dotnet new console --framework net8.0\ndotnet add package PanelKit --version 2.3.0",
    "dotnet run",
    "https://www.nuget.org/packages/PanelKit/2.3.0",
    "NuGet",
    "https://dotnet.microsoft.com/download/dotnet/8.0",
  ],
};
const pages = {
  installation: [
    "Getting started",
    "Installation",
    "Download",
    "Install the SDK and build your first admin panel.",
  ],
  example: [
    "Getting started",
    "Your first panel",
    "Rocket",
    "Build a customer directory and an invoice form, then connect the two.",
  ],
  connected: [
    "Getting started",
    "Connected panels",
    "Database",
    "Use a database, authenticated users and server actions with the 2.3.0 UI.",
  ],
  cli: [
    "Getting started",
    "CLI & preview",
    "SquareTerminal",
    "Install the optional command-line tool and preview a local configuration.",
  ],
  resources: [
    "Building panels",
    "Resources",
    "Box",
    "Group records into resources with a name and a set of fields.",
  ],
  forms: [
    "Building panels",
    "Forms & fields",
    "FileText",
    "Choose input types and constrain the values people can enter.",
  ],
  relationships: [
    "Building panels",
    "Relationships",
    "Link2",
    "Let each invoice point to a customer.",
  ],
  actions: [
    "Building panels",
    "Actions",
    "Zap",
    "Give a record a one-click update.",
  ],
  widgets: [
    "Building panels",
    "Dashboard widgets",
    "LayoutDashboard",
    "Summarize invoice amounts with an aggregate.",
  ],
  data: [
    "Building panels",
    "Queries, exports & audit",
    "Database",
    "Search and sort database records, save views and record mutations.",
  ],
  react: [
    "Building panels",
    "React SDK",
    "Layers",
    "Build a dashboard, form and searchable table. Connect larger datasets with server pagination.",
  ],
  nativeui: [
    "Building panels",
    "Java & .NET UI",
    "Blocks",
    "Build an interactive panel in Spring Boot or ASP.NET Core. The SDK includes the browser renderer.",
  ],
  express: [
    "CRUD tutorials",
    "Express",
    "Server",
    "Manage orders with Express, Prisma and SQLite.",
  ],
  spring: [
    "CRUD tutorials",
    "Spring Boot",
    "Layers",
    "Build an authenticated order manager with Hibernate and H2.",
  ],
  aspnet: [
    "CRUD tutorials",
    "ASP.NET Core",
    "Database",
    "Manage orders with Entity Framework Core and SQLite.",
  ],
  deployment: [
    "Deployment",
    "Production setup",
    "ShieldCheck",
    "Deploy a database-backed Orders panel with mutual TLS and staff roles.",
  ],
  hosting: [
    "Reference",
    "Backend integration",
    "Server",
    "Move from a local preview to a panel backed by your application.",
  ],
  dependencies: [
    "Reference",
    "Dependencies & compatibility",
    "Package",
    "See which runtime and host packages each SDK needs, and which are optional.",
  ],
  architecture: [
    "Reference",
    "Request lifecycle & security",
    "Server",
    "Understand the route, query, authorization, persistence and audit boundaries.",
  ],
  help: [
    "Reference",
    "Troubleshooting",
    "CircleHelp",
    "Resolve package, runtime and preview errors.",
  ],
};
let lang = "javascript",
  slug = "installation",
  headings = [];
const hostFor = (l) => Object.keys(hosts).find((k) => hosts[k].lang === l);
const link = (id, l = lang) =>
  "#" +
  id +
  "/" +
  (id === "nativeui" && l === "javascript" ? "java" : hosts[id]?.lang || l) +
  (id === "deployment" && Object.hasOwn(engines, location.hash.split("/")[2])
    ? "/" + location.hash.split("/")[2]
    : "");
const badge = {
  javascript: '<b class="js">JS</b>',
  java: '<svg width="23" height="25" viewBox="0 0 24 28" fill="none" stroke-linecap="round" stroke-width="1.7"><path stroke="#ee5520" d="M14 1c2 5-10 6-3 12M18 5q-9 5-4 8"/><path stroke="#317ba7" d="M7 14q-8 3 10 2M6 18q1 6 11 2M19 15q6-1 0 5M4 22q-6 4 16 2M8 27q12 0 14-3"/></svg>',
  dotnet: '<b class="net">.NET</b>',
};
function highlight(s) {
  return s
    .split(
      /("[^"\n]*"|\b(?:import|from|const|var|using|class|public|throws|static|void|new|String|Panel|Field|Resource|Files|Path|System|Exception)\b|\b\w+(?=\())/g,
    )
    .map((t, i) =>
      i % 2
        ? '<span class="' +
          (t.startsWith('"') ? "str" : /^[A-Z]/.test(t) ? "type" : "key") +
          '">' +
          escapeHtml(t) +
          "</span>"
        : escapeHtml(t),
    )
    .join("");
}
function code(s, file = "Terminal") {
  return (
    '<div class="code"><div>' +
    icons[file === "Terminal" ? "SquareTerminal" : "FileCode"] +
    file +
    '<button class="copy" aria-label="Copy ' +
    file +
    '" title="Copy">' +
    icons.Copy +
    '</button></div><pre tabindex="0"><code>' +
    highlight(s) +
    "</code></pre></div>"
  );
}
function h(title) {
  headings.push(title);
  return '<h2 id="section' + headings.length + '">' + title + "</h2>";
}
const note = (s) =>
  '<div class="note">' + icons.Lightbulb + "<div>" + s + "</div></div>";
const p = (s) => "<p>" + s + "</p>";
const preview =
  '<a class="primary" href="demo.html?v=1.3" target="_blank" rel="noopener">' +
  icons.Play +
  "Open live demo " +
  icons.ArrowUpRight +
  "</a>";
const go = (id, label = pages[id][1]) =>
  '<a href="' + link(id) + '">' + label + "</a>";
const snippets = {
  resources: [
    'Resource.make("Customers")',
    "Give the resource a unique name. The SDK uses it in navigation and as the key for its model. Add at least one field before previewing.",
    "Add a Phone field after Email and regenerate the file. Open Customers to see the extra column.",
  ],
  forms: [
    'Field.make("Status").options("Draft", "Paid")',
    "Options turn a text field into a select input. Amount uses the number type. Name uses required() to make the input mandatory.",
    "Add “Overdue” as a third option. Keep “Paid” so the Mark paid action still selects a valid value.",
  ],
  relationships: [
    'Field.make("Customer").belongsTo("Customers")',
    "Customer is the field on an invoice. Customers must match the name of the target resource exactly.",
    "Create a customer first, then select that customer on a new invoice. This configures the form. A database foreign key still belongs in your schema.",
  ],
  actions: [
    '.action("Mark paid", "Status", "Paid")',
    "The arguments are the button label, the target field and the replacement value. This action changes the status only. It does not process a payment.",
    "Create a draft invoice, then use Mark paid on its row and check the new status. Authorize updates in the backend before using real data.",
  ],
  widgets: [
    '.widget("Revenue", "sum", "Amount")',
    "The widget displays a label and sums the numeric Amount field. Draft invoices count toward the total too.",
    "Add an invoice with an amount of 25 and check the change in the total. For cash collected, filter paid invoices in your backend.",
  ],
};
function galleryLink() {
  return "components.html#Table" + (lang === "javascript" ? "" : "/" + lang);
}
function nativeGuide() {
  const java = lang === "java";
  const heading = java ? "Spring Boot" : "ASP.NET Core";
  const start = java
    ? "mvn spring-boot:run"
    : "dotnet run --urls http://localhost:5080";
  const url = java ? "http://localhost:8080" : "http://localhost:5080";
  const install = java
    ? `<dependency>
  <groupId>io.github.roshansu</groupId>
  <artifactId>panelkit-spring</artifactId>
  <version>2.3.0</version>
</dependency>`
    : "dotnet add package PanelKit --version 2.3.0";
  const snippet = java
    ? `@GetMapping("/dashboard")
public ResponseEntity<String> dashboard() {
    return Ui.page(Ui.adminPanel().set("brand", "Studio")
        .set("accent", "#635bff")
        .add(Ui.statCard().set("title", "Orders").set("value", 240),
             Ui.chart().set("title", "Sales")
               .set("data", List.of(10, 24, 12, 37))));
}`
    : `app.MapGet("/dashboard", () =>
    Ui.Page(Ui.AdminPanel().Set("brand", "Studio")
        .Set("accent", "#635bff")
        .Add(Ui.StatCard().Set("title", "Orders").Set("value", 240),
             Ui.Chart().Set("title", "Sales")
               .Set("data", new[] {10, 24, 12, 37}))));`;
  return (
    h("Run the first example") +
    p(
      "Install " +
        (java ? "JDK 17 and Maven" : "the .NET 8 SDK") +
        '. Open the <a href="' +
        galleryLink() +
        '">' +
        heading +
        " playground</a>. Select any component, customize it and choose Download starter ZIP. Extract the archive and run this command from the project folder.",
    ) +
    code(start) +
    p(
      'Open <a href="' +
        url +
        '">' +
        url +
        "</a>. The starter serves sample data on your machine. No Node.js build or external script host is needed.",
    ) +
    h("Add the SDK to an existing app") +
    p(
      java
        ? "Add this dependency to the dependencies section of your Spring Boot 3.5 pom.xml. The sample disables database auto-configuration because it uses in-memory rows. Keep your existing datasource in a database-backed app."
        : "Run the following in your ASP.NET Core project. The examples use .NET 8 minimal APIs.",
    ) +
    code(install, java ? "pom.xml" : "Terminal") +
    h("Compose a dashboard") +
    p(
      java
        ? "In a REST controller, import dev.panelkit.Ui, java.util.List, org.springframework.http.ResponseEntity and org.springframework.web.bind.annotation.GetMapping. Add this method."
        : "Add using PanelKit at the top of Program.cs, then register the route before app.Run().",
    ) +
    code(snippet, java ? "DashboardController.java" : "Program.cs") +
    h("Customize the component tree") +
    p(
      "Call " +
        (java ? "set and add" : "Set and Add") +
        " to configure properties and nest components. The first component supplies the theme, accent and radius. Set tokens to a map of CSS variables, such as paper, ink, line and font. For a table, supply rows with stable IDs and columns matching their keys. Send only the data the current user may read.",
    ) +
    h("Connect a backend") +
    p(
      "The renderer uses the same browser components as the React SDK. The gallery includes 49 examples, including panel context and resource loading. Select a framework to see the exact Java or C# builder calls. Preview settings reset local state. Table actions, media selection and layout editing are local until the application persists them.",
    ) +
    p(
      "To submit a form, set its action to a same-origin path starting with a slash, give each field a name and set submitLabel. Configure authentication, authorization, request validation and CSRF protection in your host. The standalone examples have no login or write endpoint.",
    ) +
    h("Explore more examples") +
    p(
      [
        "Form",
        "Chart",
        "Calendar",
        "Kanban",
        "MediaManager",
        "FormBuilder",
        "useResource",
      ]
        .map(
          (n) =>
            '<a href="components.html#' + n + "/" + lang + '">' + n + "</a>",
        )
        .join(" · "),
    )
  );
}
const connectedActions = {
  javascript:
    'host.install({name: "Orders", actions: [{\n  resource: "Orders", key: "reset", label: "Reset to draft", roles: ["admin"],\n  async run({id}) {\n    if (!/^[1-9][0-9]*$/.test(id) || Number(id)>2147483647) throw Object.assign(new Error(), {panelStatus: 400});\n    const result = await db.order.updateMany({where: {id: Number(id)}, data: {status: "Draft"}});\n    if (!result.count) throw Object.assign(new Error(), {panelStatus: 404});\n  }\n}]});',
  java: 'var transaction = new org.springframework.transaction.support.TransactionTemplate(tx);\n        host.install("Orders", new PanelController.Action("Orders", "reset", "Reset to draft", false,\n            (request, id) -> transaction.executeWithoutResult(status -> {\n                long key;\n                try {\n                    key = Long.parseLong(id);\n                    if (key <= 0) throw new NumberFormatException();\n                } catch (NumberFormatException invalid) {\n                    throw new org.springframework.web.server.ResponseStatusException(\n                        org.springframework.http.HttpStatus.BAD_REQUEST);\n                }\n                var purchase = em.find(Purchase.class, key);\n                if (purchase == null) throw new org.springframework.web.server.ResponseStatusException(\n                    org.springframework.http.HttpStatus.NOT_FOUND);\n                purchase.setStatus("Draft");\n            })));',
  dotnet:
    'host.Install("Orders", new BackendAction("Orders", "reset", "Reset to draft", async (ctx, id) => {\n    var db = ctx.RequestServices.GetRequiredService<OrdersDb>();\n    if (!int.TryParse(id, out var key) || key <= 0) throw new BadHttpRequestException("Invalid order", 400);\n    var order = await db.Orders.FindAsync(key);\n    if (order == null) throw new BadHttpRequestException("Missing order", 404);\n    order.Status = "Draft";\n    await db.SaveChangesAsync(ctx.RequestAborted);\n}));',
};
function connectedGuide() {
  const [dir, port, build, start, source, adapter, config] = {
    javascript: [
      "express",
      8443,
      "npm ci\nnpm run setup",
      "npm start",
      "server.mjs",
      "Prisma and SQLite",
      "panelKit({ panel, origin, handle, connected: true, identity: req => req.user })",
    ],
    java: [
      "spring",
      8444,
      "mvn package",
      "java -jar target/orders-1.0.0.jar",
      "src/main/java/example/Application.java",
      "Hibernate and file-backed H2",
      'new PanelController(panel, "https://127.0.0.1:8444", crud).connected()',
    ],
    dotnet: [
      "aspnet",
      8445,
      "dotnet build",
      "dotnet run --no-build",
      "Program.cs",
      "Entity Framework Core and SQLite",
      'new PanelHost(panel, "https://127.0.0.1:8445", crud.Handle).Connected()',
    ],
  }[lang];
  return (
    h("1. Download the " + ({express:"Express",spring:"Spring Boot",aspnet:"ASP.NET Core"})[dir] + " project") +
    p('Use ' + langs[lang][1] + ' and OpenSSL 3. Extract the ZIP into an empty folder. The project includes the PanelKit 2.3.0 dependency, a local database configuration and three test roles.') +
    '<a class="primary" download href="' + dir + '-connected.zip">Download ' + dir + ' · 2.3.0 ZIP</a>' +
    h("2. Install dependencies and prepare the database") +
    p("From the extracted folder, run these commands. " + adapter + " stores the orders locally.") +
    code(build) +
    h("3. Start the local HTTPS server") +
    code(
      'openssl req -x509 -newkey rsa:2048 -nodes -days 7 -keyout key.pem -out cert.pem -subj "/CN=127.0.0.1" -addext subjectAltName=IP:127.0.0.1\n' +
        start,
    ) +
    p(
      "Open <code>https://127.0.0.1:" +
        port +
        "/admin/</code>. Check that the self-signed certificate belongs to your local server. Enter <code>editor</code> and the temporary password printed alongside that role. Use separate browser profiles for different accounts because HTTP Basic credentials are cached.",
    ) +
    h("4. Save an order") +
    p(
      "Choose Create, enter a title, select Paid and save. The server validates the ordered fields and writes them through " +
        adapter +
        ". Restart the app, sign in with the new password and refresh. The order remains. Each page shows up to 25 rows.",
    ) +
    h("Add PanelKit to an existing application") +
    p("The ZIP already includes this dependency. For an existing " + ({express:"Express 5",spring:"Spring Boot 3.5",aspnet:"ASP.NET Core 8"})[dir] + " application, use the following " + (dir === "spring" ? "dependency inside the dependencies section of pom.xml." : "command from the project folder.")) +
    code({
      express:"npm install @panelkiit/core@2.3.0",
      spring:"<dependency>\n  <groupId>io.github.roshansu</groupId>\n  <artifactId>panelkit-spring</artifactId>\n  <version>2.3.0</version>\n</dependency>",
      aspnet:"dotnet add package PanelKit --version 2.3.0"
    }[dir]) +
    p("Configure " + adapter + " as in the example or use your own provider. Keep your existing authentication and pass the authenticated identity to the host.") +
    h("Connect your own resource") +
    p(
      'Open <a href="' +
        base +
        "/blob/main/examples/connected/" +
        dir +
        "/" +
        source +
        '">' +
        source +
        "</a>. Replace the Orders model, field definitions and ORM binding together. Keep the authenticated host and use this option to enable the connected table and form.",
    ) +
    code(config, source + " · excerpt") +
    h("Check permissions and actions") +
    p(
      "Viewers can read. Editors can also create and update. Admins can delete and run Reset to draft. Sign in as admin, confirm the action and reload to verify the change. The server filters callbacks and rechecks permissions on each request.",
    ) +
    p(
      "To add an action, register another unique key on the host before startup. The handler receives the record ID. Validate it and enforce tenant ownership in the database query. A role check alone cannot establish record ownership.",
    ) +
    code(connectedActions[lang], source + " · action") +
    h("Verify the integration") +
    p(
      "Stop the server. For the automated suite, use a fresh repository checkout with Python 3, Node 22, Git and Edge. In examples/connected/" + dir + ", repeat the build and certificate commands above without starting the server. The suite starts the app and tests persistence, permissions and the UI.",
    ) +
    code("npm ci --prefix ../../ui\npython ../../crud-test.py --connected") +
    h("Deployment boundaries") +
    p(
      "These local starters generate passwords at startup and print them to the terminal. Replace demo accounts with your identity provider, configure a trusted certificate and exact HTTPS origin, and use reviewed database migrations before deployment. Keep Spring CSRF protection enabled. See " +
        go("deployment", "deployment guides") +
        " for database setup.",
    ) +
    p(
      "Connected mode generates scalar fields and option lists. Standalone component previews still use sample data. Relationship editors, file uploads and custom workflows require application code.",
    )
  );
}
function dataGuide() {
  const audit = {
    javascript:
      "import {fileAudit} from '@panelkiit/core/audit'\nconst handle = prismaCrud(panel, bindings, {\n  audit: fileAudit('./private/audit.jsonl')\n})",
    java: 'crud.audit(new AuditFile(java.nio.file.Path.of("./private/audit.jsonl")));',
    dotnet:
      'var audit = new AuditFile("./private/audit.jsonl");\ncrud.Audit(audit.Write);',
  };
  return (
    note(
      "The published 2.3.0 SDKs include these APIs. Try the queries in the connected Orders project.",
    ) +
    h("Database queries") +
    p(
      "Prisma, Hibernate and Entity Framework accept the same query parameters. Authentication, resource permissions and tenant restrictions still apply. Fields must be declared in the resource. Unknown fields and invalid directions return HTTP 400.",
    ) +
    code(
      lang === "dotnet"
        ? "/admin/api/Orders?searchField=Title&search=chair&filterField=Status&filterValue=Paid&sort=Title&direction=desc&limit=25&offset=0"
        : "/admin/api/Orders?searchField=title&search=chair&filterField=status&filterValue=Paid&sort=title&direction=desc&limit=25&offset=0",
      "HTTP GET",
    ) +
    p(
      "Search matches one string field. Exact filtering converts the value to the field type. Both conditions are combined. Sort uses asc or desc and breaks ties by record ID. Send a single value for each parameter and limit search text to 200 characters. Case sensitivity follows the database. Prisma contains uses provider semantics, including SQL wildcard behavior. Hibernate and EF use literal substring search. ASP.NET starter field names are Title and Status.",
    ) +
    h("Saved views") +
    p(
      "The connected panel has search, filter and sort controls. Apply queries the database and resets the page. Save view stores one preset per table in browser local storage, scoped by account and resource. Reset view clears it. Include tenant identity in the host account identifier if one account can switch tenants. Saved views are device-specific and do not grant permissions.",
    ) +
    code(
      '<Table rows={rows} columns={columns} searchable sortable paginated pageSize={25} exportable exportFilename="orders.csv" viewKey={user.id + "." + tenantId + ".orders"} stacked />',
      "React JSX",
    ) +
    p(
      "Standalone Table saves search, filters and sort with Save view. Use a unique viewKey per account, tenant and table. Storage restrictions show an error message. Change the React key when changing the table schema. Theme, column rendering and responsive options remain customizable.",
    ) +
    h("CSV export") +
    p(
      "Standalone Table exports all filtered rows supplied to it, before client pagination. Connected panels export the current server page, named with a page suffix. CSV uses column values, quotes separators and newlines, and prefixes formula-leading text. Provide a column value function when rendering rich JSX cells. Rich headings fall back to column keys. Only pass exportable data to a table. Large full-database exports require a backend job.",
    ) +
    h("Persistent audit records") +
    code(audit[lang], langs[lang][0]) +
    p(
      "Each adapter accepts an audit sink. The included file sink appends JSON Lines with actor, tenant, resource, method, record ID and time. It records successful CRUD mutations and excludes field values and reads. The connected starters use audit.jsonl, ignored by Git. Reuse one sink instance per file. Custom backend actions must record their own audit events.",
    ) +
    p(
      "The audit sink runs after the database commit. A sink failure can therefore fail the HTTP request after a change has been saved. This is not a transactional outbox. For atomic audit and data writes, implement an application transaction and outbox. Multiple processes should use a centralized sink. Configure file permissions, retention and backups. Keep logs outside static directories.",
    ) +
    h("Run the checks") +
    code(
      "git clone https://github.com/roshansu/panelkit.git\ncd panelkit\ncd sdk/react\nnpm install\nnpm run build\nnpm test\nnpm run test:ui\ncd ../..\nnode --test sdk/javascript/features-test.mjs",
    ) +
    p(
      "The connected starter suites also check queries, rejected fields, audit persistence and database restart behavior. See " +
        go("connected", "Connected panels") +
        " for build and launch commands.",
    )
  );
}

function dependencyGuide() {
  return (
    note(
      "All examples target PanelKit 2.3.0. Choose the SDK for your host and install the database driver used by your application.",
    ) +
    h("Runtime and host dependencies") +
    '<div class="table-wrap"><table><thead><tr><th>SDK</th><th>Required</th><th>Optional or host supplied</th><th>Published package</th></tr></thead><tbody>' +
    '<tr><td>React</td><td>React 18+ peer dependency and a bundler that handles CSS imports</td><td>Mounting renderer, API client and backend framework are application choices</td><td><code>@panelkiit/react@2.3.0</code></td></tr>' +
    '<tr><td>JavaScript backend</td><td>Node.js 22+, npm</td><td>Express 5 is an optional peer for the Express adapter; Prisma and its database provider belong to the host app</td><td><code>@panelkiit/core@2.3.0</code></td></tr>' +
    '<tr><td>Java</td><td>JDK 17+, Maven 3.9+</td><td>Spring Web, Spring Security, persistence provider, database driver and datasource are host responsibilities</td><td><code>io.github.roshansu:panelkit-spring:2.3.0</code></td></tr>' +
    '<tr><td>.NET</td><td>.NET 8 SDK</td><td>ASP.NET Core shared framework; choose an EF Core provider and configure the datasource in the host</td><td><code>PanelKit 2.3.0</code></td></tr>' +
    '</tbody></table></div>' +
    h("What each package does") +
    p("The React package renders client-side UI and provides components and hooks. It does not create API routes or persist records. The JavaScript core package builds panel definitions and provides Express, ORM, audit and UI helpers. The Java and .NET packages provide server-side panel builders and embedded browser assets; they do not select your database, identity provider or migration strategy.") +
    h("Import-to-package map") +
    '<div class="table-wrap"><table><thead><tr><th>Use</th><th>Import or namespace</th><th>Dependency</th></tr></thead><tbody>' +
    '<tr><td>React UI</td><td><code>@panelkiit/react</code> and <code>@panelkiit/react/styles.css</code></td><td>React and React DOM</td></tr>' +
    '<tr><td>Panel definition</td><td><code>@panelkiit/core</code></td><td>Core SDK only</td></tr>' +
    '<tr><td>Express adapter</td><td><code>@panelkiit/core/express</code></td><td>Express 5 peer; install Express in the host</td></tr>' +
    '<tr><td>Prisma CRUD</td><td><code>@panelkiit/core/prisma</code></td><td>Prisma Client and its generated model are host dependencies</td></tr>' +
    '<tr><td>File audit sink</td><td><code>@panelkiit/core/audit</code></td><td>Node file system; choose protected writable storage</td></tr>' +
    '<tr><td>Spring renderer and connected adapter</td><td><code>dev.panelkit.Ui</code>, <code>dev.panelkit.PanelController</code></td><td>Maven artifact plus Spring and Hibernate dependencies provided by the app</td></tr>' +
    '<tr><td>ASP.NET renderer and connected adapter</td><td><code>PanelKit.Ui</code>, <code>PanelKit.PanelHost</code></td><td>NuGet package plus ASP.NET Core and EF Core provider in the app</td></tr>' +
    '</tbody></table></div>' +
    h("Function dependencies") +
    '<div class="table-wrap"><table><thead><tr><th>Function or type</th><th>What it needs</th><th>What it returns or does</th></tr></thead><tbody>' +
    '<tr><td><code>panelKit({panel, origin, identity, handle})</code></td><td>Panel config, canonical HTTPS origin, trusted identity resolver and async resource handler; mount its Express router after your session/auth middleware</td><td>Admin router and runtime plugin installer</td></tr>' +
    '<tr><td><code>prismaCrud(panel, bindings, options)</code></td><td>Generated Prisma Client models, resource-to-model bindings, and an optional tenant resolver/audit callback</td><td>Async request handler for the configured CRUD routes</td></tr>' +
    '<tr><td><code>fileAudit(path)</code></td><td>A path writable by the service account with suitable access and retention policy</td><td>Async audit callback for supported mutation metadata</td></tr>' +
    '<tr><td><code>new HibernateCrud(panel, entityManager, txManager, bindings, tenantResolver)</code></td><td>JPA entities and mappings, an EntityManager, transaction manager, and optional tenant resolver</td><td>PanelKit data handler for Spring; call <code>audit(...)</code> to attach a sink</td></tr>' +
    '<tr><td><code>new EntityCrud&lt;TContext&gt;(panel, tenantResolver)</code></td><td>EF Core DbContext registered in ASP.NET dependency injection; call <code>Map&lt;TEntity&gt;(...)</code> for each resource</td><td>CRUD handler delegate for <code>PanelHost</code>; call <code>Audit(...)</code> to attach a sink</td></tr>' +
    '</tbody></table></div>' +
    h("Published versions and source versions") +
    p("The four published SDKs share version 2.3.0. Install the backend package for your framework. Add @panelkiit/react only for a separate React frontend.") +
    h("Database provider choices") +
    p("A database engine is not bundled by PanelKit. Use the provider supported by your ORM: Prisma provider configuration and generated client for JavaScript; a JDBC driver and Hibernate dialect for Java; or an EF Core provider for .NET. Keep credentials in environment or secret storage, apply migrations through your existing process, and test provider-specific query behavior before production.") +
    h("Install only what you use") +
    p("A frontend-only React app needs the React package and its peer dependencies. A server-only app can use its native SDK without React. The CLI is optional. Choose one server adapter and ORM; installing multiple language SDKs does not combine their runtime dependencies into one process.") +
    h("Documentation references") +
    p('PanelKit groups its guides around resources, forms, tables, actions, widgets and backend integration. This follows a useful component-first documentation pattern in <a href="https://filamentphp.com/docs">Filament</a>; the query and export guide also explains how PanelKit differs from the richer list controller and data-provider model in <a href="https://marmelab.com/react-admin/List.html">React-admin</a> and <a href="https://refine.dev/core/docs/data/data-provider/">Refine</a>. For backend security and audit design, see the <a href="https://refine.dev/core/docs/guides-concepts/authorization/">Refine authorization guide</a> and <a href="https://refine.dev/core/docs/audit-logs/audit-log-provider/">audit provider guide</a>.')
  );
}

function architectureGuide() {
  return (
    h("Request lifecycle") +
    '<ol><li>The application mounts PanelKit routes in its existing server and supplies the panel definition.</li><li>The host authenticates the request and provides the user identity to the adapter.</li><li>PanelKit checks configured resource and action permissions before invoking the configured ORM binding or callback.</li><li>The ORM executes the bounded query or mutation using the host connection and returns the records allowed by the resource scope.</li><li>For supported CRUD mutations, the optional audit sink records a metadata event after the database operation succeeds.</li></ol>' +
    h("Ownership boundaries") +
    '<div class="table-wrap"><table><thead><tr><th>PanelKit supplies</th><th>Your application supplies</th></tr></thead><tbody>' +
    '<tr><td>Panel and resource definitions, UI rendering, query parameter validation, configured CRUD adapters, role checks and callback registration</td><td>Identity provider, login/session lifecycle, database connection, schema and migrations, tenant isolation, secret storage, transport policy and backups</td></tr>' +
    '<tr><td>Optional local JSONL audit sink for supported CRUD mutations</td><td>Retention, access controls, centralized collection, integrity policy and audit of custom callback side effects</td></tr>' +
    '<tr><td>Field and resource customization hooks</td><td>Business validation, payment processing, external API integrations and transaction policy for custom actions</td></tr>' +
    '</tbody></table></div>' +
    h("Query contract") +
    p("Connected ORM adapters accept searchField, search, filterField, filterValue, sort, direction, limit and offset. Search and filter fields must be declared for the resource; sort direction is asc or desc. Invalid input returns HTTP 400. Search targets one string field and exact filtering targets one typed field. The optional limit is capped at 100. When limit is omitted, ORM adapters can return an unbounded result set; set a limit for large or user-facing datasets. Offset pagination can become expensive at high offsets, so use a host cursor endpoint for very large tables.") +
    h("Authorization and tenant scope") +
    p("PanelKit role checks are not a substitute for row ownership. Derive the identity from a trusted authenticated session, then scope every ORM query and mutation by tenant or owner. Never accept a role, user ID or tenant ID from an untrusted form field as proof of access. Apply the same rule inside custom action callbacks.") +
    h("Audit timing and limits") +
    p("The built-in file audit sinks record supported CRUD mutation metadata after the database operation has committed. They do not record GET requests or field values. A file append can fail after a successful database mutation, so this sink is not a transactional outbox. For durable distributed audit, publish an event from the same transaction or use your platform's event pipeline. Custom callback side effects need their own audit logging.") +
    h("Production checklist") +
    '<ul><li>Use TLS and an exact allowed origin for browser requests.</li><li>Connect a maintained identity provider and enforce least-privilege roles.</li><li>Add tenant and record ownership predicates to every read, update and delete.</li><li>Set query limits, indexes and timeouts; profile high-offset pagination.</li><li>Validate custom action input and make retries idempotent where needed.</li><li>Manage migrations, secrets, backup and restore outside PanelKit.</li><li>Choose a centralized audit strategy if files on one host are insufficient.</li><li>Run the integration tests against the exact ORM and database provider versions you deploy.</li></ul>' +
    h("Troubleshooting by layer") +
    '<div class="table-wrap"><table><thead><tr><th>Symptom</th><th>Check</th></tr></thead><tbody>' +
    '<tr><td>Package resolves but an import fails</td><td>Check the package version and its export path, then verify peer dependencies and the bundler module mode.</td></tr>' +
    '<tr><td>Request returns 400</td><td>Check query parameter names, single values, allowed resource fields, direction and numeric limit/offset.</td></tr>' +
    '<tr><td>Records are missing</td><td>Check authenticated resource permission and tenant predicates in the host ORM binding.</td></tr>' +
    '<tr><td>Writes work but audit entry is absent</td><td>Check the sink path, permissions and application logs; the file sink runs after the database operation.</td></tr>' +
    '<tr><td>Database behavior differs across providers</td><td>Check collation and substring semantics, field mapping, indexes, provider version and generated SQL.</td></tr>' +
    '</tbody></table></div>' +
    h("Related reference material") +
    p('The docs structure borrows the component groupings used by <a href="https://filamentphp.com/docs">Filament</a>, the list/query/export explanations from <a href="https://marmelab.com/react-admin/List.html">React-admin</a>, and the clear data-provider, authorization and audit boundaries in <a href="https://refine.dev/core/docs/data/data-provider/">Refine</a>. PanelKit has its own smaller API and does not provide every feature in those frameworks.')
  );
}

function article() {
  if (slug === "dependencies") return dependencyGuide();
  if (slug === "architecture") return architectureGuide();
  if (slug === "data") return dataGuide();
  if (slug === "connected") return connectedGuide();
  if (slug === "nativeui") return nativeGuide();
  if (slug === "react")
    return (
      note(
        '<a href="components.html">Explore all 49 live examples</a> with live previews, customization and copyable React code.',
      ) +
      h("Install the package") +
      p(
        'In your React 18 or newer project, add <a href="https://www.npmjs.com/package/@panelkiit/react">PanelKit React</a>. This package works independently of the optional core SDK.',
      ) +
      code("npm install @panelkiit/react@2.3.0") +
      h("Build a catalog") +
      p(
        "Render this component in a React project that supports CSS imports. Add a product, then search and sort the list. This first example keeps changes in memory until you reload.",
      ) +
      code(
        `import { useState } from 'react'
import { AdminPanel, Dashboard, StatCard, Chart, Widget,
  Table, Form, TextInput, Select, Button } from '@panelkiit/react'
import '@panelkiit/react/styles.css'

export default function CatalogAdmin() {
  const [rows, setRows] = useState([
    {id: 1, name: 'Notebook', category: 'Paper'},
    {id: 2, name: 'Pencil', category: 'Tools'}
  ])
  return (
    <AdminPanel brand="Studio" theme="light"
      tokens={{accent: '#6255ee', radius: '16px', gap: '16px'}}>
      <main>
        <h1>Catalog</h1>
        <Dashboard>
          <StatCard title="Products" value={rows.length}/>
          <StatCard title="Orders" value={23} data={[2,5,3,7,6]}/>
        </Dashboard>
        <Chart title="Daily orders" type="area" data={[2,5,3,7,6]}
          labels={['Mon','Tue','Wed','Thu','Fri']}/>
        <Widget>
          <Form onValues={data => setRows(old => [...old, {
            id: old.length + 1, name: data.get('name'),
            category: data.get('category')
          }])}>
            <TextInput name="name" label="Product name" required/>
            <Select name="category" label="Category"
              options={['Paper','Tools']}/>
            <Button className="primary">Add product</Button>
          </Form>
          <Table rows={rows} columns={['name','category']}
            searchable sortable paginated pageSize={5}/>
        </Widget>
      </main>
    </AdminPanel>
  )
}`,
        "CatalogAdmin.jsx",
      ) +
      h("Customize your panel") +
      p(
        "Set theme to dark or light. Change tokens for accent, on, link, paper, ink, bg, font, gap, padding, radius and side. Supply icons as a map of names to React components. Use the sidebar and navbar slots for navigation. Pass a render function in each table column to customize its cells.",
      ) +
      h("Explore the components") +
      p(
        'The <a href="https://github.com/roshansu/panelkit/blob/main/sdk/react/gallery.jsx">interactive example source</a> covers tabs, bulk actions, calendar events, Kanban, uploads, rich text, drawers and the form builder. The <a href="https://github.com/roshansu/panelkit/blob/main/sdk/react/index.d.ts">API reference</a> lists the props. Your application manages storage and permissions.',
      ) +
      h("Serve the data") +
      p(
        "Mount this Express handler after authentication and product read authorization. The example assumes a PostgreSQL pool and a products table with id and name. Pages start at zero.",
      ) +
      code(
        `app.get('/api/products', async (req,res,next) => {
  const page = Number(req.query.page ?? 0)
  const size = Number(req.query.size ?? 50)
  if (!Number.isSafeInteger(page) || page < 0 || page > 1000000 ||
      !Number.isInteger(size) || size < 1 || size > 100)
    return res.sendStatus(400)
  try {
    const {rows} = await pool.query(
      'select id,name from products order by id desc limit $1 offset $2',
      [size,page*size])
    const count = await pool.query('select count(*) as n from products')
    res.json({rows,total:Number(count.rows[0].n)})
  } catch (error) { next(error) }
})`,
        "server.mjs",
      ) +
      h("Render the catalog") +
      p(
        "Render Catalog in your app. VirtualList mounts the visible rows and a small buffer. Supply fixed pixel heights. Pagination uses the server total.",
      ) +
      code(
        `import {useResource, Pagination, VirtualList} from '@panelkiit/react'
import {useState} from 'react'

export function Catalog(){
 const [page,setPage]=useState(0)
 const {data,loading,error,refresh}=useResource('/api/products?page='+page+'&size=50')
 if(error)return <button onClick={refresh}>Retry</button>
 if(loading)return <p>Loading…</p>
 return <>
  <VirtualList items={data.rows} height={320} rowHeight={40} renderRow={item=><b>{item.name}</b>}/>
  <Pagination page={page} size={50} total={data.total} onChange={setPage}/>
 </>
}`,
        "Catalog.jsx",
      ) +
      h("Refresh and customize") +
      p(
        "Style your row component with your own theme. Pass {delay: 150} as the second argument to useResource for a debounced search. A URL change cancels the previous request. Call refresh after a successful save. Use null as the URL while the query is disabled.",
      ) +
      h("Measure large datasets") +
      p(
        'The React package handles fetching and rendering. Your server controls cache isolation, invalidation, database indexing and exports. <a href="platform.html">Platform guide and local benchmarks</a> · <a href="performance.html">Read the 100,000 and one million order measurements</a>.',
      )
    );

  if (slug === "deployment") return deployment();
  if (hosts[slug]) return crudGuide(slug);
  const [label, req, check, install, run, url, registry, tools] = langs[lang];
  const [[file, source], [manifest, project]] = Object.entries(samples[lang]);
  const download =
    '<a class="download" href="' +
    lang +
    '.zip" download>' +
    icons.Download +
    "Download " +
    label +
    " project</a>";
  const local = () =>
    h("Preview the panel") +
    p(
      "With the " +
        go("cli", "PanelKit CLI") +
        " installed, run this from the folder containing <code>panelkit.json</code>.",
    ) +
    code("panelkit preview") +
    p(
      "Open the HTML file printed by the command. The preview uses temporary records that reset on reload. You can also try the same configuration here.",
    ) +
    preview;
  const build = () =>
    h("Run the example") +
    p(
      "Run from the project root. This writes <code>panelkit.json</code> in the current directory, replacing any existing copy.",
    ) +
    code(run) +
    p(
      "Check the resources array for <strong>Customers</strong> and <strong>Invoices</strong>. The postgres setting describes the intended database. This example needs no database connection.",
    );
  if (slug === "installation")
    return (
      note(
        go("connected", "Run a PanelKit 2.3.0 admin panel") +
          " with persistent data and server actions.",
      ) +
      note(
        '<a href="' +
          galleryLink() +
          '">Try the live UI components</a> and copy a customized example for ' +
          label +
          ". " +
          (lang === "javascript"
            ? ""
            : go("nativeui", "Set up the 2.3.0 UI SDK") +
              "."),
      ) +
      h("Requirements") +
      p(
        'You’ll need <a href="' +
          tools +
          '">' +
          req +
          "</a>" +
          (lang === "java"
            ? ' (<a href="https://maven.apache.org/download.cgi">get Maven</a>)'
            : "") +
          ". Check your versions in a terminal.",
      ) +
      code(check) +
      h("Install PanelKit") +
      p(
        "Start in an empty project folder. " +
          (lang === "java"
            ? "Save this Maven project as <code>pom.xml</code>, then resolve dependencies."
            : lang === "dotnet"
              ? "Create a console app and add the PanelKit package."
              : "Initialize a Node.js project and install the official SDK."),
      ) +
      (lang === "java" ? code(project, manifest) : "") +
      code(install) +
      note(
        'This guide uses SDK <strong>2.3.0</strong> from <a href="' +
          url +
          '">' +
          registry +
          "</a>." +
          (lang === "javascript"
            ? " The scope <code>@panelkiit</code> has two i’s."
            : ""),
      ) +
      h("Create your first panel") +
      p(
        "Save the following as <code>" +
          file +
          "</code>" +
          (lang === "java"
            ? " (create the source folders first)"
            : lang === "dotnet"
              ? " (replace the generated contents)"
              : "") +
          ". Or extract the complete project into a separate folder and " +
          go("example", "follow the walkthrough") +
          ".",
      ) +
      download +
      code(source, file) +
      build() +
      local()
    );
  if (slug === "example")
    return (
      h("Get the starter") +
      p(
        "Install " +
          req +
          " using the " +
          go("installation", "installation guide") +
          ". Extract this ZIP and open a terminal in the extracted folder.",
      ) +
      download +
      code(
        lang === "javascript"
          ? "npm install"
          : lang === "java"
            ? "mvn dependency:resolve"
            : "dotnet restore",
      ) +
      h("Read the source") +
      p(
        "The Customers resource defines contact details. Invoices adds a customer picker, a status action and an amount summary.",
      ) +
      code(source, file) +
      build() +
      local() +
      h("Try the workflow") +
      p(
        "Create a customer, then add a draft invoice for that customer. Enter 100 for Amount. Save and choose Mark paid. Check that Status changes to Paid and the sum stays the same.",
      )
    );
  if (slug === "cli")
    return (
      h("Install the CLI") +
      p(
        'Use the command for your operating system. The installer selects the platform binary. Review the <a href="' +
          base +
          '/blob/main/install.ps1">PowerShell</a> or <a href="' +
          base +
          '/blob/main/install.sh">shell installer</a> before running it.',
      ) +
      code(
        "irm https://raw.githubusercontent.com/roshansu/panelkit/main/install.ps1 | iex",
        "Windows · PowerShell",
      ) +
      code(
        "curl -fsSL https://raw.githubusercontent.com/roshansu/panelkit/main/install.sh | sh",
        "macOS & Linux",
      ) +
      h("Verify installation") +
      p("Open a new terminal to pick up changes to PATH.") +
      code("panelkit version") +
      note(
        "The v1.2.0 binaries do not have a Windows publisher signature or Apple notarization. Follow your organization’s software policy.",
      ) +
      h("Generate a configuration") +
      p(
        "Follow " +
          go("example") +
          " to write the invoice configuration. For a separate blank project, run this command in a new folder instead.",
      ) +
      code("panelkit init") +
      local()
    );
  if (snippets[slug]) {
    const [line, info, exercise] = snippets[slug];
    return (
      h("How it works") +
      p(info) +
      code(
        lang === "dotnet"
          ? line.replace(/\.([a-z])/g, (_, c) => "." + c.toUpperCase())
          : line,
        label + " · excerpt",
      ) +
      h("Try it") +
      p(exercise) +
      preview +
      h("Complete example") +
      p(
        "Edit <code>" +
          file +
          "</code> in the " +
          go("example", "starter project") +
          ". Regenerate the configuration after each edit.",
      ) +
      download +
      code(source, file) +
      code(run + "\npanelkit preview")
    );
  }
  if (slug === "hosting")
    return (
      h("Choose a host") +
      p(
        "For " +
          label +
          ", use " +
          {
            javascript:
              "Express with the @panelkiit/core/express export and Prisma",
            java: "Spring Boot with Hibernate",
            dotnet: "ASP.NET Core with Entity Framework Core",
          }[lang] +
          ". The downloaded project generates a configuration. It does not launch a server.",
      ) +
      h("Connect the application") +
      p(
        "Mount the admin routes at <code>/admin</code> behind HTTPS. Resolve the current user from your authenticated session. In your data handler, enforce resource permissions and tenant boundaries on every request.",
      ) +
      p(
        '<a href="' +
          base +
          '/blob/main/HOSTING.md">Host integration examples ↗</a> · <a href="' +
          base +
          '/blob/main/V06.md">ORM adapters ↗</a>',
      ) +
      h("Before deployment") +
      p(
        "Verify signed-out requests are denied. Test read-only and editor roles separately and check that one tenant cannot access another tenant’s rows. Keep credentials out of the generated JSON.",
      ) +
      p(
        '<a href="' +
          base +
          '/blob/main/SECURITY.md">Read the security guide ↗</a>',
      )
    );
  return (
    h("Package not found") +
    p(
      'Check your package source and version against <a href="' +
        url +
        '">' +
        registry +
        "</a>. " +
        {
          javascript: "Use @panelkiit/core with two i’s and an .mjs extension.",
          java: "The group ID is io.github.roshansu. Java imports still use dev.panelkit. Check that Maven uses JDK 17.",
          dotnet:
            "Install the .NET SDK, not just the runtime. Run dotnet restore next to your .csproj.",
        }[lang],
    ) +
    code(check) +
    h("No configuration file") +
    p(
      "Run the " +
        go("example", "example") +
        " from the project root. Look for panelkit.json there before running preview.",
    ) +
    code(run) +
    h("Missing records") +
    p(
      "The preview resets on reload. For durable data, connect a " +
        go("hosting", "backend") +
        ". If a new field is missing, regenerate the JSON and open the newest HTML file.",
    ) +
    p('<a href="' + base + '/issues">Report a problem on GitHub ↗</a>')
  );
}
function render() {
  const [id, l] = location.hash.slice(1).split("/");
  slug = Object.hasOwn(pages, id) ? id : "installation";
  lang = hosts[slug]?.lang || (Object.hasOwn(langs, l) ? l : "javascript");
  if (slug === "nativeui" && lang === "javascript") lang = "java";
  headings = [];
  const [group, title, , intro] = pages[slug];
  document.title = title + " · " + langs[lang][0] + " · PanelKit Docs";
  let last = "";
  $("nav").innerHTML =
    Object.entries(pages)
      .map(([k, [g, t, i]]) => {
        const ui =
          k === "nativeui"
            ? '<a href="' +
              galleryLink() +
              '">' +
              icons.Blocks +
              "UI components<small>Live</small></a>"
            : "";
        const label = last === g ? "" : "<strong>" + g + "</strong>";
        last = g;
        return (
          label +
          ui +
          '<a href="' +
          link(k) +
          '" ' +
          (slug === k ? 'aria-current="page"' : "") +
          ">" +
          icons[i] +
          t +
          "</a>"
        );
      })
      .join("") +
    '<a class="live" target="_blank" href="demo.html?v=1.3" rel="noopener">' +
    icons.Play +
    "Live demo" +
    icons.ArrowUpRight +
    "</a>";
  let next =
    slug === "cli"
      ? hostFor(lang)
      : Object.keys(pages)[Object.keys(pages).indexOf(slug) + 1] ||
        "installation";
  $("content").innerHTML =
    '<div class="hero"><div class="crumb">' +
    group +
    icons.ChevronRight +
    "</div><h1>" +
    title +
    "</h1><p>" +
    intro +
    "</p></div>" +
    (["cli", "react"].includes(slug)
      ? ""
      : '<div class="langs" aria-label="SDK language">' +
        Object.keys(langs)
          .filter((k) => slug !== "nativeui" || k !== "javascript")
          .map(
            (k) =>
              "<a " +
              (k === lang ? 'aria-current="true"' : "") +
              ' href="' +
              link(hosts[slug] ? hostFor(k) : slug, k) +
              '">' +
              badge[k] +
              langs[k][0] +
              "</a>",
          )
          .join("") +
        "</div>") +
    article() +
    (slug === "installation" || slug === "example"
      ? note(
          "Ready for a database? " +
            go(
              hostFor(lang),
              "Build a working CRUD app with authentication and role permissions",
            ) +
            ".",
        )
      : "") +
    '<footer><a href="' +
    base +
    '/tree/main/docs">View source ' +
    icons.ArrowUpRight +
    '</a><a href="' +
    link(next) +
    '">' +
    pages[next][1] +
    icons.ArrowRight +
    "</a></footer>";
  $("toc").innerHTML =
    "<strong>" +
    icons.List +
    "On this page</strong>" +
    headings
      .map((t, i) => '<button data-index="' + (i + 1) + '">' + t + "</button>")
      .join("") +
    '<hr><a href="' +
    base +
    '/issues">' +
    icons.CircleHelp +
    "Get help " +
    icons.ArrowUpRight +
    "</a>";
  $("nav").classList.remove("open");
  scrollTo(0, 0);
  track();
}
function track() {
  let current = 1;
  document.querySelectorAll("h2").forEach((el, i) => {
    if (el.getBoundingClientRect().top < 160) current = i + 1;
  });
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4)
    current = headings.length;
  document
    .querySelectorAll("[data-index]")
    .forEach((el) =>
      el.classList.toggle("active", +el.dataset.index === current),
    );
}
document
  .querySelectorAll("[data-icon]")
  .forEach((el) => (el.innerHTML = icons[el.dataset.icon]));
function mode(dark) {
  document.documentElement.classList.toggle("dark", dark);
  $("theme").innerHTML = dark ? icons.Sun : icons.Moon;
  try {
    localStorage.setItem("pkDocsTheme", dark ? "dark" : "light");
  } catch {}
}
try {
  mode(localStorage.getItem("pkDocsTheme") === "dark");
} catch {
  mode(false);
}
$("theme").onclick = () =>
  mode(!document.documentElement.classList.contains("dark"));
$("menu").onclick = () => $("nav").classList.toggle("open");
document.addEventListener("click", async (e) => {
  if (!e.target.closest("#menu")) $("nav").classList.remove("open");
  const jump = e.target.closest("[data-index]");
  if (jump) $("section" + jump.dataset.index).scrollIntoView();
  const btn = e.target.closest(".copy");
  if (btn) {
    const pre = btn.closest(".code").querySelector("pre");
    try {
      await navigator.clipboard.writeText(pre.innerText);
      btn.innerHTML = icons.Check + "Copied";
    } catch {
      getSelection().selectAllChildren(pre);
      btn.textContent = "Press Ctrl/Cmd+C";
    }
    setTimeout(() => (btn.innerHTML = icons.Copy), 1800);
  }
});
function search() {
  const q = $("query").value.toLowerCase().trim();
  const rows = [];
  for (const [id, [g, t, , description]] of Object.entries(pages)) {
    const terms = [
      g,
      t,
      description,
      id === "deployment"
        ? "postgresql mysql sql server mongodb mtls roles authentication migration linux systemd deploy spring boot express asp.net core certificates production"
        : "",
      hosts[id]
        ? "authentication permissions roles database CRUD create read update delete " +
          hosts[id].orm +
          " " +
          hosts[id].db
        : "",
      ...(snippets[id] || []),
      id === "hosting"
        ? "Spring Boot Express Prisma Entity Framework Hibernate ASP.NET"
        : id === "cli"
          ? "Windows Linux macOS"
          : id === "installation"
            ? "SDK npm NuGet Maven dotnet node panelkiit"
            : "",
    ]
      .join(" ")
      .toLowerCase();
    for (const l of hosts[id]
      ? [hosts[id].lang]
      : [lang, ...Object.keys(langs).filter((k) => k !== lang)]) {
      if (
        q
          .split(/\s+/)
          .every((w) =>
            (
              terms +
              " " +
              langs[l][0].toLowerCase() +
              " " +
              l +
              " " +
              langs[l][6].toLowerCase()
            ).includes(w),
          )
      ) {
        rows.push(
          '<a href="' +
            link(id, l) +
            '">' +
            icons[pages[id][2]] +
            t +
            "<small>" +
            langs[l][0] +
            "</small></a>",
        );
        break;
      }
    }
  }
  const uiLang = /asp\.net|dotnet|c#|\.net/.test(q)
    ? "dotnet"
    : /spring|\bjava\b/.test(q)
      ? "java"
      : lang;
  for (const [name, group] of window.panelExamples || []) {
    if (
      q &&
      q
        .split(/\s+/)
        .every((w) =>
          (
            "react java spring boot c# dotnet asp.net core ui component " +
            name +
            " " +
            group
          )
            .toLowerCase()
            .includes(w),
        )
    )
      rows.push(
        '<a href="components.html#' +
          name +
          (uiLang === "javascript" ? "" : "/" + uiLang) +
          '">' +
          icons.Blocks +
          name +
          "<small>Live UI</small></a>",
      );
  }
  $("matches").innerHTML =
    rows.join("") || "<p>No matches. Try “forms” or “CLI”.</p>";
}
$("search").onclick = () => {
  $("query").value = "";
  search();
  $("finder").showModal();
  $("query").focus();
};
$("query").oninput = search;
$("close").onclick = () => $("finder").close();
$("matches").onclick = () => $("finder").close();
document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    $("search").click();
  }
  if (e.key === "Escape") $("nav").classList.remove("open");
  if (e.target === $("query") && e.key === "Enter")
    $("matches").querySelector("a")?.click();
});
addEventListener("hashchange", render);
addEventListener("scroll", track, { passive: true });
render();
