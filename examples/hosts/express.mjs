// Loopback-only integration fixture. Never deploy this test identity resolver.
import express from "express";
import https from "node:https";
import { readFileSync } from "node:fs";
import { randomUUID } from "node:crypto";
import { once } from "node:events";
import assert from "node:assert/strict";
import { Panel, Resource, Field } from "../../sdk/javascript/index.mjs";
import { panelKit } from "../../sdk/javascript/express.mjs";
const app = express();
const tls = {
  key: readFileSync(process.env.TEST_KEY),
  cert: readFileSync(process.env.TEST_CERT),
};
const server = https.createServer(tls, app);
server.listen(0, "127.0.0.1");
await once(server, "listening");
const origin = "https://127.0.0.1:" + server.address().port;
const users = new Map(
  ["admin", "viewer", "editor"].map((role) => [role, randomUUID()]),
);
let status = "Draft";
const db=process.env.TEST_PRISMA ? new (await import("@prisma/client")).PrismaClient() : null;
const host = panelKit({
  inbox:db?.panelKitInbox,
  panel: Panel.make("postgres").resources(
    Resource.make("Orders").form(Field.make("Status")),
  ),
  origin,
  identity(req) {
    for (const [role, token] of users)
      if (req.headers.cookie === "test=" + token) return { id: role, role };
  },
  handle: ({ method }) => {
    if (method !== "GET") throw Error("read only");
    return [{ id: "1", values: [status] }];
  },
});
app.use("/admin", host.router);
const uninstall = host.install({
  name: "Billing",
  actions: [
    {
      key: "pay",
      resource: "Orders",
      label: "Mark paid",
      run({ user, id }) {
        assert.equal(user.role, "admin");
        assert.equal(id, "1");
        status = "Paid";
      },
    },
  ],
});
function request(path, role, method = "GET", source = origin) {
  return new Promise((resolve, reject) => {
    const req = https.request(
      origin + "/admin" + path,
      {
        ca: tls.cert,
        method,
        headers: {
          Cookie: "test=" + users.get(role),
          Origin: source,
          "X-PanelKit": "1",
          "Content-Type": "application/json",
        },
      },
      (res) => {
        let data = "";
        res.on("data", (b) => (data += b));
        res.on("end", () => resolve({ code: res.statusCode, data }));
      },
    );
    req.on("error", reject);
    req.end(method === "POST" ? JSON.stringify(path==="/inbox"?{revision:0,payload:JSON.stringify({events:[]})}:{ id: "1" }) : undefined);
  });
}
try {
  if(db){
    assert.equal((await request("/inbox","viewer","POST")).code,204);
    assert.equal((await request("/inbox","viewer","POST")).code,409);
    assert.equal(JSON.parse((await request("/inbox","viewer")).data).revision,1);
    assert.equal(JSON.parse((await request("/inbox","editor")).data).revision,0);
    await db.$disconnect();
  }
  const endpoint = "/api/Orders/actions/Billing_pay";
  assert.equal((await request("/", "guest")).code, 401);
  assert.equal(
    (await request(endpoint, "admin", "POST", "https://other.example")).code,
    403,
  );
  for (const role of ["editor", "viewer"])
    assert.equal((await request(endpoint, role, "POST")).code, 403);
  assert.equal((await request("/", "admin")).code, 200);
  if (process.env.TEST_PLAYWRIGHT) {
    const { chromium } = await import(process.env.TEST_PLAYWRIGHT);
    const browser = await chromium.launch({
      channel: "msedge",
      headless: true,
    });
    try {
      const page = await browser.newPage({ ignoreHTTPSErrors: true });
      page.setDefaultTimeout(8000);
      page.on("pageerror", console.error);
      await page
        .context()
        .addCookies([
          {
            name: "test",
            value: users.get("admin"),
            url: origin,
            secure: true,
          },
        ]);
      page.on("dialog", (d) => d.accept());
      await page.goto(origin + "/admin/");
      await page.locator('td button:text("Mark paid")').click();
      await page.waitForSelector('td:has-text("Paid")');
      console.log("Edge rendered the mounted panel and invoked a callback");
    } finally {
      await browser.close();
    }
  } else assert.equal((await request(endpoint, "admin", "POST")).code, 204);
  assert.equal(status, "Paid");
  uninstall();
  assert.equal((await request(endpoint, "admin", "POST")).code, 403);
  console.log("Express HTTPS passed");
} finally {
  server.closeAllConnections();
  server.close();
}
