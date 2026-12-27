import express from "express";
import { createServer } from "node:https";
import { readFileSync } from "node:fs";
import { randomBytes, timingSafeEqual } from "node:crypto";
import { PrismaClient } from "@prisma/client";
import { Panel, Resource, Field } from "@panelkiit/core";
import { panelKit } from "@panelkiit/core/express";
import {fileAudit} from "@panelkiit/core/audit";
import { prismaCrud } from "@panelkiit/core/prisma";

const app = express();
const db = new PrismaClient();
const origin = "https://127.0.0.1:8443";
const accounts = new Map();
for (const role of ["viewer", "editor", "admin"]) {
  const password = randomBytes(24).toString("hex");
  accounts.set(role, Buffer.from(password));
  console.log("LOCAL LOGIN", role, password);
}

app.use("/admin", (req, res, next) => {
  const token = /^Basic ([A-Za-z0-9+/=]+)$/i.exec(req.get("authorization") ?? "");
  const decoded = Buffer.from(token?.[1] ?? "", "base64").toString();
  const split = decoded.indexOf(":");
  const name = decoded.slice(0, split);
  const given = Buffer.from(decoded.slice(split + 1));
  const stored = accounts.get(name);
  if (split < 1 || !stored || given.length !== stored.length || !timingSafeEqual(given, stored)) {
    res.set("WWW-Authenticate", 'Basic realm="Local orders"');
    return res.sendStatus(401);
  }
  req.user = { id: name, role: name };
  next();
});

const panel = Panel.make("sqlite").resources(
  Resource.make("Orders").form(
    Field.make("title").required(),
    Field.make("status").options("Draft", "Paid")
  )
);
const handle = prismaCrud(panel, {
  Orders: { model: db.order, types: { id: "Int" } }
}, {audit:fileAudit("audit.jsonl")});
const host = panelKit({
  panel, origin, handle, connected: true,
  identity: req => req.user
});
host.install({name: "Orders", actions: [{
  resource: "Orders", key: "reset", label: "Reset to draft", roles: ["admin"],
  async run({id}) {
    if (!/^[1-9][0-9]*$/.test(id) || Number(id)>2147483647) throw Object.assign(new Error(), {panelStatus: 400});
    const result = await db.order.updateMany({where: {id: Number(id)}, data: {status: "Draft"}});
    if (!result.count) throw Object.assign(new Error(), {panelStatus: 404});
  }
}]});
app.use("/admin", host.router);
await db.$connect();
createServer({
  cert: readFileSync("cert.pem"),
  key: readFileSync("key.pem")
}, app).listen(8443, "127.0.0.1", () => console.log(origin + "/admin/"));
