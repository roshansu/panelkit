import { PrismaClient } from "@prisma/client";
import { Panel, Field, Resource } from "./index.mjs";
import { prismaCrud } from "./prisma.mjs";
import assert from "node:assert/strict";
import { relationChange } from "./relations.mjs";
const db = new PrismaClient();
try {
  for(const kind of ["one","many","junction"]){
    const parent=JSON.stringify(["tenant",kind]), child="c";
    const change=async(tx,op)=>{
      const links=await tx.edge.findMany();
      const plan=relationChange(kind,op,parent,child,links,true,true);
      if(plan.insert)await tx.edge.create({data:plan.insert});
      else await tx.edge.delete({where:{parent_child:plan.remove}});
    };
    await db.$transaction(tx=>change(tx,"attach"));
    await assert.rejects(db.$transaction(async tx=>{await change(tx,"detach");throw Error("rollback")}),/rollback/);
    assert.equal(await db.edge.count({where:{parent,child}}),1);
    await db.$transaction(tx=>change(tx,"detach"));
    assert.equal(await db.edge.count({where:{parent,child}}),0);
  }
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
    { tenant: (ctx) => ctx.user.tenant, audit: async (e) => {
      events.push(e);
      await db.panelKitAuditEvent.create({data:{version:e.version,occurredAt:new Date(e.occurredAt),
        actor:e.actor,tenant:e.tenant,resource:e.resource,operation:e.operation,recordId:e.recordId}});
    } },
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
  const page=await handler({resource:"Orders",method:"GET",user:{id:"user",tenant:"A"},body:null,
    query:{meta:"1",offset:"0",limit:"10",sort:"quantity",order:"desc",search:"air","filter.title":"Chair"}});
  assert.equal(page.total,1);assert.equal(page.rows[0].values[0],"Chair");
  await assert.rejects(handler({resource:"Orders",method:"GET",user:{id:"user",tenant:"A"},body:null,query:{sort:"tenant"}}),{panelStatus:400});
  assert.equal((await handler({resource:"Orders",method:"GET",user:{id:"user",tenant:"A"},query:{recordId:item.id}}))[0].id,item.id);
  await call("DELETE", "A", item);
  assert.deepEqual(await call("GET", "A"), []);
  assert.equal(events.length, 3);
  assert.deepEqual(events.map(e=>e.operation),["create","update","delete"]);
  assert.equal(events[0].version,1);
  assert.equal(events[0].actor,"user");
  assert.equal(events[0].tenant,"A");
  assert.equal(typeof events[0].recordId,"string");
  const stored=await db.panelKitAuditEvent.findMany({orderBy:{id:"asc"}});
  assert.deepEqual(stored.map(e=>e.operation),["create","update","delete"]);
  assert.equal(stored[0].actor,"user");assert.equal(stored[0].tenant,"A");
  console.log("Prisma CRUD and tenant checks passed");
} finally {
  await db.$disconnect();
}
