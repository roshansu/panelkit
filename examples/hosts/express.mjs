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
const auditEvents = [];
const actionTrace = [];
const validationErrors=[];
let transactionCalls=0;
let resourceRuns=0;
const db=process.env.TEST_PRISMA ? new (await import("@prisma/client")).PrismaClient() : null;
app.get("/workflow.js",(_req,res)=>res.type("js").send(`
  PanelKitV1.page("workflow","Workflow",node=>{
    node.textContent="Review queue";
    return ()=>document.body.dataset.cleaned="yes";
  });
  PanelKitV1.field("Orders.Status",(node,{value,setValue})=>{
    const input=document.createElement("input");
    input.setAttribute("aria-label","Custom status");input.placeholder="Custom status";
    input.value=value;
    input.oninput=()=>setValue(input.value);
    node.append(input);
  });
  PanelKitV1.action("Billing_reindex",node=>{
    const input=document.createElement("input");
    input.name="reason";input.required=true;node.append(input);
  });
`));
const host = panelKit({
  extensionScript:"/workflow.js",
  inbox:db?.panelKitInbox,
  audit:event=>auditEvents.push(event),
  fieldAccess: ({user,field,operation,recordId})=>{
    if(field!=="Status")return true;
    if(operation==="read"&&user.role==="viewer")return false;
    if(operation==="update"&&recordId==="2")return false;
    return true;
  },
  panel: Panel.make("postgres").resources(
    Resource.make("Orders").form(
      Field.make("Status").views({list:true,detail:true,create:true,edit:true,filter:true}).access({read:["admin","editor","viewer"],update:["admin"]}),
      Field.make("InternalNote").views({list:false,detail:true,create:false,edit:false,filter:false}).access({read:["admin"],filter:["admin"]}),
    ).roles("admin","editor","viewer")
      .permissions({read:["admin","editor","viewer"],create:["admin","editor"],update:["admin","editor"],delete:["admin"]}),
    Resource.make("Secrets").form(Field.make("Token")).roles("admin"),
  ),
  origin,
  identity(req) {
    for (const [role, token] of users)
      if (req.headers.cookie === "test=" + token) return { id: role, role };
  },
  handle: ({ method }) => {
    if (method === "GET") return [{ id: "1", values: [status,"Private launch plan"] }];
    if(method === "DELETE") status="Deleted";
    return undefined;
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
      before({ id }) { assert.equal(id, "1"); actionTrace.push("before"); },
      authorize({ id }) { return id === "1"; },
      run({ user, id }) {
        actionTrace.push("run");
        assert.equal(user.role, "admin");
        assert.equal(id, "1");
        status = "Paid";
      },
      after() { actionTrace.push("after"); },
      onError(_ctx,error) { validationErrors.push(error.message); },
      transaction: async (_ctx, execute) => {
        const previous=status;
        try { await execute(); transactionCalls++; }
        catch(error) { status=previous; throw error; }
      },
    },
    {key:"fail",resource:"Orders",label:"Validate",run(){throw new Error("invalid order details")},onError(_ctx,error){validationErrors.push(error.message)}},
    {key:"reindex",resource:"Orders",scope:"resource",label:"Reindex catalogue",run({id,request}){assert.equal(id,undefined);assert.ok(request.body.payload);resourceRuns++;}},
  ],
});
function request(path, role, method = "GET", source = origin, id = "1", values = ["Active","Private launch plan"], customBody) {
  const body=method==="GET"?undefined:JSON.stringify(customBody??(path==="/inbox"?{revision:0,payload:JSON.stringify({events:[]})}:values===null?{id}:{id,values}));
  return new Promise((resolve, reject) => {
    const req = https.request(
      origin + "/admin" + path,
      {
        ca: tls.cert,
        agent: false,
        method,
        headers: {
          Cookie: "test=" + users.get(role),
          Origin: source,
          "X-PanelKit": "1",
          "Content-Type": "application/json",
          ...(body?{"Content-Length":Buffer.byteLength(body)}:{}),
        },
      },
      (res) => {
        let data = "";
        res.on("data", (b) => (data += b));
        res.on("end", () => resolve({ code: res.statusCode, data }));
      },
    );
    req.on("error", error=>reject(new Error(`${method} ${path}: ${error.message}`,{cause:error})));
    req.end(body);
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
  assert.equal((await request("/api/Secrets","viewer")).code,403);
  assert.equal((await request("/api/Secrets","editor")).code,403);
  for(const [role,method,expected] of [
    ["viewer","GET",200],["viewer","POST",403],["viewer","PUT",403],["viewer","DELETE",403],
    ["editor","GET",200],["editor","POST",204],["editor","PUT",403],["editor","DELETE",403],
    ["admin","GET",200],["admin","POST",204],["admin","PUT",204],["admin","DELETE",204],
  ]) assert.equal((await request("/api/Orders",role,method)).code,expected,`${role} ${method}`);
  assert.equal((await request("/api/Orders","admin","POST",origin,"1",[])).code,400,"malformed field arrays must not bypass field policy");
  for(const query of ["filterField=InternalNote&filterValue=x","searchField=InternalNote&search=x","sort=InternalNote","search=x"])
    assert.equal((await request("/api/Orders?"+query,"viewer")).code,403,query);
  const viewerRows=JSON.parse((await request("/api/Orders","viewer")).data);
  assert.deepEqual(viewerRows[0].values,["",""]);
  assert.equal((await request("/api/Orders","admin","PUT",origin,"2")).code,403);
  if (process.env.TEST_PLAYWRIGHT) {
    const { chromium } = await import(process.env.TEST_PLAYWRIGHT);
    const browser = await chromium.launch({
      channel: process.env.BROWSER_CHANNEL||"msedge",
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
      async function accessibility(){
        if(!process.env.PANELKIT_AXE)return;
        if(!await page.evaluate(()=>Boolean(window.axe)))await page.evaluate(readFileSync(process.env.PANELKIT_AXE,"utf8"));
        const violations=await page.evaluate(async()=> (await axe.run({runOnly:{type:"rule",values:["button-name","label","aria-dialog-name","aria-valid-attr","aria-required-attr","html-has-lang","duplicate-id-aria"]}})).violations.map(v=>[v.id,v.nodes.map(n=>n.target)]));
        assert.deepEqual(violations,[]);
      }
      await page.locator("td").first().waitFor();
      await accessibility();
      assert.deepEqual(await page.locator("th").allTextContents(),["Status","Actions"]);
      await page.getByText("Workflow",{exact:true}).click();
      await page.getByText("Review queue",{exact:true}).waitFor();
      await page.getByText("Back to records").click();
      await page.waitForFunction(()=>document.body.dataset.cleaned==="yes");
      await page.locator("#batch button").filter({hasText:"Reindex catalogue"}).click();
      await page.locator('input[name="reason"]').fill("Review");
      await page.getByRole("button",{name:"Run",exact:true}).click();
      await page.locator("dialog").waitFor({state:"hidden"});
      assert.equal(resourceRuns,1);
      await page.locator("#add").click();
      await page.getByPlaceholder("Custom status").waitFor();
      await accessibility();
      await page.locator("dialog").waitFor();
      assert.doesNotMatch((await page.locator("dialog label:visible").allTextContents()).join(" "),/InternalNote/);
      await page.getByRole("button",{name:"Cancel",exact:true}).click();
      await page.locator('td button[aria-label="Edit"]').click();
      await page.locator("dialog").waitFor();
      assert.doesNotMatch((await page.locator("dialog label:visible").allTextContents()).join(" "),/InternalNote/);
      await page.getByRole("button",{name:"Cancel",exact:true}).click();
      await page.locator('td button:text("Mark paid")').click();
      await page.waitForSelector('td:has-text("Paid")');
      await page.locator('td button:text("View")').click();
      await page.locator("dialog").waitFor();
      assert.match(await page.locator("dialog").textContent(),/Private launch plan/);
      await page.getByRole("button",{name:"Close",exact:true}).click();
      const viewerPage=await browser.newPage({ignoreHTTPSErrors:true});
      await viewerPage.context().addCookies([{name:"test",value:users.get("viewer"),url:origin,secure:true}]);
      await viewerPage.goto(origin+"/admin/");
      await viewerPage.locator('td button:text("View")').click();
      await viewerPage.locator("dialog").waitFor();
      assert.doesNotMatch(await viewerPage.locator("dialog").textContent(),/InternalNote|Private launch plan/);
      await viewerPage.close();
      console.log("Edge rendered the mounted panel and invoked a callback");
    } finally {
      await browser.close();
    }
  } else assert.equal((await request(endpoint, "admin", "POST")).code, 204);
  assert.equal(status, "Paid");
  assert.equal((await request(endpoint,"admin","POST",origin,"2")).code,403,"record action policy must reject direct API call");
  assert.equal((await request(endpoint+"/bulk","admin","POST",origin,"1",undefined,{ids:["1"]})).code,204);
  assert.equal(transactionCalls,1,"the host must wrap an atomic batch in the supplied transaction");
  assert.equal((await request(endpoint+"/bulk","admin","POST",origin,"1",undefined,{ids:["1","2"]})).code,403,"bulk authorization must check every record before transaction");
  assert.equal((await request("/api/Orders/actions/Billing_fail/bulk","admin","POST",origin,"1",undefined,{ids:["1"]})).code,501,"atomic bulk must require a transaction wrapper");
  const failedAction=await request("/api/Orders/actions/Billing_fail","admin","POST");
  assert.equal(failedAction.code,500);
  assert.deepEqual(validationErrors,["invalid order details"]);
  assert.equal(failedAction.data.includes("invalid order details"),false,"server response must not expose validation internals");
  const actionRuns=2;
  assert.deepEqual(actionTrace,Array.from({length:actionRuns},()=>["before","run","after"]).flat());
  assert.deepEqual(auditEvents.at(-1),{
    version:1,occurredAt:auditEvents.at(-1).occurredAt,actor:"admin",tenant:null,
    resource:"Orders",operation:"action",recordId:"1",time:auditEvents.at(-1).occurredAt,
    method:"ACTION",id:"1",
  });
  assert.equal((await request("/api/Orders/actions/Billing_reindex/resource","admin","POST",origin,"1",undefined,{payload:{source:"test"}})).code,204);
  assert.equal(resourceRuns,process.env.TEST_PLAYWRIGHT?2:1);
  uninstall();
  assert.equal((await request(endpoint, "admin", "POST")).code, 403);
  console.log("Express HTTPS passed");
} finally {
  server.closeAllConnections();
  server.close();
}
