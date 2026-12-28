import test from "node:test";
import assert from "node:assert/strict";
import { createElement as h } from "react";
import { renderToStaticMarkup as render } from "react-dom/server";
import { AdminPanel, AuditLog, Money, VirtualList, Pagination, SchemaFields, Table, RelationshipManager, createDataProvider, createGraphQLProvider, createRelationshipProvider, subscribeToEvents, withQueryCache, parseCsv, serializeCsv } from "./index.js";

test("only the visible window and overscan mount", () => {
  let rendered = 0;
  const html = render(
    h(VirtualList, {
      items: new Array(1000000).fill("row"),
      rowHeight: 40,
      height: 200,
      renderRow: (item) => {
        rendered++;
        return item;
      },
    }),
  );
  assert.ok(rendered >= 5 && rendered < 20);
  assert.match(html, /aria-setsize="1000000"/);
});

test("last page ends at the exact total", () => {
  const html = render(h(Pagination, { page: 2, size: 10, total: 23 }));
  assert.match(html, /21–23 of 23/);
  assert.match(html, /disabled="">Next/);
});

test("AdminPanel message catalog translates shared table and pagination labels", () => {
  const html = render(h(AdminPanel, { locale: "fr-FR", messages: {
    "table.search": "Rechercher…",
    "table.empty": "Aucun résultat",
    "pagination.previous": "Précédent",
    "pagination.next": "Suivant",
  } }, h(Table, { rows: [], columns: ["name"], searchable: true, paginated: true })));
  assert.match(html, /placeholder="Rechercher…"/);
  assert.match(html, /Aucun résultat/);
  assert.match(html, /Précédent/);
  assert.match(html, /Suivant/);
});

test("Money uses the AdminPanel locale unless a component locale is supplied", () => {
  const inherited = render(h(AdminPanel, { locale: "de-DE" }, h(Money, { value: 1234.5, currency: "EUR" })));
  const explicit = render(h(AdminPanel, { locale: "de-DE" }, h(Money, { value: 1234.5, currency: "EUR", locale: "en-US" })));
  assert.match(inherited, /1\.234,50/);
  assert.match(explicit, /1,234\.50/);
});

test("server table renders only the supplied rows and uses remote totals", () => {
  const html = render(h(Table, {
    rows: [{id:1,name:"A"},{id:2,name:"B"}],
    columns: ["name"],
    searchable: true,
    sortable: true,
    paginated: true,
    server: {total:35,page:2,pageSize:10},
    onQueryChange: () => {},
  }));
  assert.match(html, /A/);
  assert.match(html, /B/);
  assert.match(html, /21–30 of 35/);
});

test("relationship manager exposes attach and detach workflows", () => {
  const html = render(h(RelationshipManager, {
    title: "Order items",
    rows: [{id:1,name:"Notebook"}],
    columns: ["name"],
    onAttach: () => {},
    onDetach: () => {},
  }));
  assert.match(html, /Order items/);
  assert.match(html, /Attach existing/);
  assert.match(html, /Detach/);
});

test("audit log shows durable event metadata and field snapshots accessibly", () => {
  const html = render(h(AuditLog, { events: [{
    occurredAt: "2026-12-24T12:00:00Z", actor: "sam", operation: "update",
    resource: "Orders", recordId: "42", before: { status: "Draft" }, after: { status: "Paid" },
  }] }));
  assert.match(html, /Audit history/);
  assert.match(html, /sam/);
  assert.match(html, /View changes/);
  assert.match(html, /Draft/);
  assert.match(html, /Paid/);
});

test("SchemaFields honors per-view visibility settings", () => {
  const html = render(h(SchemaFields, { view: "edit", role: "viewer", fields: [
    { id: "name", label: "Name", type: "text" },
    { id: "internal", label: "Internal note", type: "text", views: { edit: false } },
    { id: "billing", label: "Billing note", type: "text", access: { update: ["admin"] } },
  ] }));
  assert.match(html, /Name/);
  assert.doesNotMatch(html, /Internal note/);
  assert.doesNotMatch(html, /Billing note/);
});

test("data provider maps paged table state to the shared query contract", async () => {
  const calls = [];
  const provider = createDataProvider({
    baseUrl: "/admin",
    headers: { "X-PanelKit": "1" },
    fetcher: async (url, options) => {
      calls.push({ url: String(url), options });
      return { ok: true, status: 200, headers: { get: () => "application/json" }, json: async () => ({ rows: [], total: 81, offset: 20, limit: 20 }) };
    },
  });
  const page = await provider.list("Order items", {
    search: "blue mug",
    filters: { status: "Paid", empty: "" },
    sort: { field: "createdAt", order: "desc" },
    page: 1,
    pageSize: 20,
  });
  assert.equal(page.total, 81);
  const url = new URL(calls[0].url, "https://panel.test");
  assert.equal(url.pathname, "/admin/api/Order%20items");
  assert.deepEqual(Object.fromEntries(url.searchParams), {
    meta: "1", offset: "20", limit: "20", search: "blue mug",
    sort: "createdAt", order: "desc", "filter.status": "Paid",
  });
  assert.equal(calls[0].options.headers["X-PanelKit"], "1");
});

test("data provider sends CRUD and action requests with encoded paths", async () => {
  const calls = [];
  const provider = createDataProvider({
    fetcher: async (url, options) => {
      calls.push({ url: String(url), options });
      return { ok: true, status: 204, headers: { get: () => "" } };
    },
  });
  await provider.create("Orders", ["Draft"]);
  await provider.update("Orders", "a/1", ["Paid"]);
  await provider.remove("Orders", "a/1");
  await provider.action("Orders", "Billing_pay", "a/1", { reason: "manual" });
  await provider.resourceAction("Orders", "Catalog_reindex", { dryRun: true });
  assert.deepEqual(calls.map((call) => [call.options.method, call.url]), [
    ["POST", "/api/Orders"],
    ["PUT", "/api/Orders"],
    ["DELETE", "/api/Orders"],
    ["POST", "/api/Orders/actions/Billing_pay"],
    ["POST", "/api/Orders/actions/Catalog_reindex/resource"],
  ]);
  assert.deepEqual(JSON.parse(calls[3].options.body), { reason: "manual", id: "a/1" });
  assert.deepEqual(JSON.parse(calls[4].options.body), { payload: { dryRun: true } });
});

test("data provider reports server errors and rejects unsafe page sizes", async () => {
  const provider = createDataProvider({ fetcher: async () => ({ ok: false, status: 403 }) });
  await assert.rejects(provider.list("Orders"), (error) => error.status === 403);
  assert.throws(() => provider.list("Orders", { pageSize: 101 }), /Invalid page/);
});

test("bulk action preserves ordered partial results and reports progress", async () => {
  const attempted = [], progress = [];
  const provider = createDataProvider({ fetcher: async (_url, options) => {
    const id = JSON.parse(options.body).id;
    attempted.push(id);
    return { ok: id !== "2", status: id === "2" ? 503 : 204, headers: { get: () => "" } };
  } });
  const bulkAction = provider.bulkAction;
  const result = await bulkAction("Orders", "Billing_pay", [1, 2, 1, 3], {}, {
    onProgress: (entry) => progress.push(entry),
  });
  assert.deepEqual(attempted, ["1", "2", "3"]);
  assert.deepEqual(result.succeeded, ["1", "3"]);
  assert.equal(result.failed[0].id, "2");
  assert.deepEqual(progress.map((entry) => entry.completed), [1, 2, 3]);
});

test("atomic bulk action uses one server transaction endpoint", async () => {
  const calls = [];
  const provider = createDataProvider({ fetcher: async (url, options) => {
    calls.push({ url: String(url), body: JSON.parse(options.body) });
    return { ok: true, status: 204, headers: { get: () => "" } };
  } });
  const result = await provider.bulkAction("Orders", "Billing_pay", [1, 2, 1], { reason: "approved" }, { atomic: true });
  assert.deepEqual(result, { succeeded: ["1", "2"], failed: [] });
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, "/api/Orders/actions/Billing_pay/bulk");
  assert.deepEqual(calls[0].body, { ids: ["1", "2"], payload: { reason: "approved" } });
});

import {relationChange} from "../javascript/relations.mjs";
test("relationship cardinality, permission, endpoint and deletion checks",()=>{
  const change=(kind,op,p,c,allowed=true,exists=true)=>relationChange(kind,op,p,c,[{parent:"p",child:"c"},{parent:"b",child:"c"}],allowed,exists);
  assert.throws(()=>change("one","attach","p","d"));
  assert.throws(()=>change("many","attach","a","c"));
  assert.throws(()=>change("junction","delete","p","c"));
  assert.throws(()=>change("junction","detach","p","c",false));
  assert.throws(()=>change("junction","attach","p","d",true,false));
  assert.equal(change("junction","detach","p","c").deleteChild,false);
  assert.ok(change("junction","attach","a","c").insert);
  assert.ok(change("many","attach","p","d").insert);
});
test("relationship provider scopes server pages and dispatches parent actions", async () => {
  const calls = [];
  const provider = createDataProvider({ fetcher: async (url, options) => {
    calls.push({ url: String(url), options });
    return { ok: true, status: 204, headers: { get: () => "" } };
  } });
  const relation = createRelationshipProvider({
    provider,
    parentResource: "Orders",
    parentId: "order/8",
    relatedResource: "OrderItems",
    foreignKey: "orderId",
    attachAction: "Items_attach",
    detachAction: "Items_detach", deleteAction:"Items_delete",
  });
  await relation.list({ page: 2, pageSize: 15, filters: { status: "active" } });
  await relation.attach("item/3", { reason: "manual" });
  await relation.detach("item/3");
  await relation.deleteRelated("item/3");
  assert.match(calls[3].url,/Items_delete$/);
  const list = new URL(calls[0].url, "https://panel.test");
  assert.equal(list.pathname, "/api/OrderItems");
  assert.equal(list.searchParams.get("offset"), "30");
  assert.equal(list.searchParams.get("filter.orderId"), "order/8");
  assert.equal(list.searchParams.get("filter.status"), "active");
  assert.deepEqual(JSON.parse(calls[1].options.body), { reason: "manual", id: "order/8", relatedId: "item/3" });
  assert.equal(calls[1].url, "/api/Orders/actions/Items_attach");
  assert.equal(calls[2].url, "/api/Orders/actions/Items_detach");
});

test("GraphQL provider adapts configured operations and surfaces GraphQL errors", async () => {
  const calls = [];
  const provider = createGraphQLProvider({
    endpoint: "/graphql",
    operations: {
      list: ({ resource, query }) => ({ document: "query Resources($skip:Int!){orders(skip:$skip){rows,total}}", variables: { skip: query.page * query.pageSize }, select: (data) => data.orders }),
      create: ({ resource, values }) => ({ document: "mutation Add($values:[String!]!){add(values:$values)}", variables: { values, resource } }),
    },
    fetcher: async (url, options) => {
      calls.push({ url, options });
      return { ok: true, status: 200, json: async () => ({ data: { orders: { rows: [], total: 4 }, add: "created" } }) };
    },
  });
  assert.deepEqual(await provider.list("Orders", { page: 2, pageSize: 25 }), { rows: [], total: 4 });
  await provider.create("Orders", ["Ready"]);
  assert.equal(calls[0].options.method, "POST");
  assert.equal(JSON.parse(calls[0].options.body).variables.skip, 50);
  assert.equal(JSON.parse(calls[1].options.body).variables.resource, "Orders");
  const failing = createGraphQLProvider({ endpoint: "/graphql", operations: { list: () => ({ document: "{x}" }) }, fetcher: async () => ({ ok: true, status: 200, json: async () => ({ errors: [{ message: "denied" }] }) }) });
  await assert.rejects(failing.list("Orders"), (error) => error.message === "denied");
});

test("query cache clones hits and invalidates a resource after writes", async () => {
  let now = 10, calls = 0;
  const base = createDataProvider({ fetcher: async (_url, options) => {
    if (options.method === "GET") calls++;
    return { ok: true, status: options.method === "GET" ? 200 : 204, headers: { get: () => options.method === "GET" ? "application/json" : "" }, json: async () => ({ rows: [{ id: String(calls), values: [] }], total: calls, offset: 0, limit: 25 }) };
  } });
  const cached = withQueryCache(base, { ttlMs: 100, now: () => now });
  const first = await cached.list("Orders");
  first.rows[0].id = "mutated";
  assert.equal((await cached.list("Orders")).rows[0].id, "1");
  assert.equal(calls, 1);
  await cached.update("Orders", "1", ["Paid"]);
  assert.equal((await cached.list("Orders")).rows[0].id, "2");
  now += 101;
  await cached.list("Orders");
  assert.equal(calls, 3);
});

test("SSE subscription parses events, forwards malformed messages and closes", () => {
  const received = [], errors = [];
  class FakeEventSource {
    constructor(url, options) { this.url = url; this.options = options; FakeEventSource.last = this; }
    close() { this.closed = true; }
  }
  const close = subscribeToEvents("/events", { EventSourceType: FakeEventSource, onEvent: (event) => received.push(event), onError: (error) => errors.push(error) });
  FakeEventSource.last.onmessage({ data: '{"resource":"Orders"}' });
  FakeEventSource.last.onmessage({ data: "not json" });
  assert.deepEqual(received, [{ resource: "Orders" }]);
  assert.equal(errors.length, 1);
  assert.equal(FakeEventSource.last.options.withCredentials, true);
  close();
  assert.equal(FakeEventSource.last.closed, true);
});

test("CSV parser handles BOM, quoted commas, escaped quotes and multiline values", () => {
  assert.deepEqual(parseCsv('\ufeffName,Notes\r\n"Blue mug","Has, a quote: ""yes""\nand second line"\r\n'), [
    { Name: "Blue mug", Notes: 'Has, a quote: "yes"\nand second line' },
  ]);
});

test("CSV parser rejects ambiguous or malformed imports", () => {
  assert.throws(() => parseCsv("name,name\na,b"), /unique/);
  assert.throws(() => parseCsv('name\n"unfinished'), /Unclosed/);
  assert.throws(() => parseCsv("name,price\nHat"), /expected 2/);
});

test("CSV export quotes values and blocks spreadsheet formula execution", () => {
  const csv = serializeCsv([
    { name: 'Mug, "blue"', note: "line one\nline two", value: "=HYPERLINK(\"https://invalid\")" },
  ], ["name", "note", "value"].map((key) => ({ key, label: key.toUpperCase() })));
  assert.equal(csv, '\ufeff"NAME","NOTE","VALUE"\r\n"Mug, ""blue""","line one\nline two","\'=HYPERLINK(""https://invalid"")"');
  assert.equal(serializeCsv([{ values: ["one", "two"] }]), '\ufeff"values"\r\n"[""one"",""two""]"');
});
