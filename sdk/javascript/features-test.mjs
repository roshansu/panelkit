import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileAudit } from "./audit.mjs";
import { prismaCrud } from "./prisma.mjs";
import { Panel, Resource, Field } from "./index.mjs";
test("file audit appends complete records across concurrent requests and reopen", async () => {
  const dir = await mkdtemp(join(tmpdir(), "panelkit-audit-"));
  try {
    const path = join(dir, "audit.jsonl"),
      write = fileAudit(path);
    await Promise.all(
      Array.from({ length: 30 }, (_, i) => write({ id: i, actor: "a\nb" })),
    );
    await fileAudit(path)({ id: 30 });
    const records = (await readFile(path, "utf8"))
      .trim()
      .split("\n")
      .map(JSON.parse);
    assert.deepEqual(
      records.map((x) => x.id),
      Array.from({ length: 31 }, (_, i) => i),
    );
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
test("queries retain tenant scope and reject undeclared fields", async () => {
  const panel = Panel.make("postgres").resources(
    Resource.make("Orders").form(Field.make("title")),
  );
  let request;
  const crud = prismaCrud(
    panel,
    {
      Orders: {
        model: {
          findMany: async (q) => {
            request = q;
            return [];
          },
        },
        types: { id: "Int" },
        tenantField: "tenant",
      },
    },
    { tenant: () => "tenant-a" },
  );
  const call = (query) =>
    crud({ resource: "Orders", method: "GET", user: { id: "a" }, query });
  await call({
    sort: "title",
    direction: "desc",
    searchField: "title",
    search: "needle",
    filterField: "title",
    filterValue: "needle",
  });
  assert.equal(request.where.tenant, "tenant-a");
  assert.equal(request.where.AND.length, 2);
  assert.deepEqual(request.orderBy, [{ title: "desc" }, { id: "asc" }]);
  for (const query of [
    { sort: "tenant" },
    { sort: "__proto__" },
    { sort: ["title"] },
    { direction: "bogus" },
    { searchField: "title" },
    { filterField: "tenant", filterValue: "tenant-b" },
  ])
    await assert.rejects(call(query), (e) => e.panelStatus === 400);
});
