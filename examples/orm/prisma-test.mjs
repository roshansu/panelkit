import { PrismaClient } from "@prisma/client";
import { Panel, Field, Resource } from "./index.mjs";
import { prismaCrud } from "./prisma.mjs";
import assert from "node:assert/strict";
const db = new PrismaClient();
try {
  const panel = Panel.make("postgres").resources(
    Resource.make("Orders").form(
      Field.make("title"),
      Field.make("quantity", "number"),
    ),
  );
  const events = [];
  const handler = prismaCrud(
    panel,
    {
      Orders: {
        model: db.order,
        tenantField: "tenant",
        types: { id: process.env.MATRIX_ENGINE==="mongodb"?"String":"Int", quantity: "Int" },
      },
    },
    { tenant: (ctx) => ctx.user.tenant, audit: (e) => events.push(e) },
  );
  const call = (method, tenant, body) =>
    handler({
      resource: "Orders",
      method,
      user: { id: "user", tenant },
      body,
      query: {},
    });
  await call("POST", "A", { values: ["Desk", "3"] });
  const [item] = await call("GET", "A");
  assert.deepEqual(item.values, ["Desk", "3"]);
  assert.deepEqual(await call("GET", "B"), []);
  await assert.rejects(call("DELETE", "B", item), { panelStatus: 404 });
  await assert.rejects(call("PUT", "B", item), { panelStatus: 404 });
  await assert.rejects(call("GET", ""), { panelStatus: 403 });
  await call("PUT", "A", { id: item.id, values: ["Chair", "2"] });
  assert.equal((await call("GET", "A"))[0].values[0], "Chair");
  await call("DELETE", "A", item);
  assert.deepEqual(await call("GET", "A"), []);
  assert.equal(events.length, 3);
  console.log("Prisma CRUD and tenant checks passed");
} finally {
  await db.$disconnect();
}
