import express from "express";
import { createServer } from "node:https";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { PrismaClient } from "@prisma/client";
import { Panel, Resource, Field } from "@panelkiit/core";
import { panelKit } from "@panelkiit/core/express";
import { prismaCrud } from "@panelkiit/core/prisma";

const { ENGINE, ORIGIN, KEY_DIR, DATABASE_URL } = process.env;
if (!["postgres","mysql","sqlserver","mongodb"].includes(ENGINE) || !KEY_DIR || !DATABASE_URL)
  throw Error("Missing database or key settings");
const read = file => readFileSync(KEY_DIR + "/" + file);
const grants = JSON.parse(read("roles.json"));
const panel = Panel.make(ENGINE).resources(Resource.make("Orders").form(
  Field.make("title").required(), Field.make("status").options("Draft","Paid")
));
const db = new PrismaClient();
const crud = prismaCrud(panel, {Orders:{model:db.order}});
const host = panelKit({
  panel, origin: ORIGIN,
  identity(req) {
    if (!req.socket.authorized) return null;
    const leaf = req.socket.getPeerX509Certificate();
    if (!leaf || Date.parse(leaf.validTo) <= Date.now()) return null;
    const id = createHash("sha256").update(leaf.raw).digest("hex");
    return Object.hasOwn(grants,id) ? {id, role:grants[id]} : null;
  },
  handle(ctx) {
    if (["POST","PUT"].includes(ctx.method)) {
      const title=ctx.body?.values?.[0];
      if (typeof title!=="string" || title.length>160)
        throw Object.assign(Error("Invalid title"),{panelStatus:400});
    }
    return crud(ctx);
  }
});
const app = express();
app.disable("x-powered-by");
app.use("/admin",host.router);
app.use((_err,_req,res,_next)=>res.sendStatus(500));
if (!(await db.migration.findUnique({where:{version:1}})))
  throw Error("Missing Orders migration 001");
await db.order.findFirst();
const server = createServer({
  cert:read("server.pem"), key:read("server.key"), ca:read("clients.pem"),
  requestCert:true, rejectUnauthorized:true, minVersion:"TLSv1.2"
},app);
server.listen(8443,"0.0.0.0");
process.on("SIGTERM",()=>server.close(()=>db.$disconnect()));
