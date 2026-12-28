// Test-only loopback identity. No production credentials.
import express from "express";
import {createServer} from "node:https";
import {readFileSync} from "node:fs";
import {DatabaseSync} from "node:sqlite";
import {chromium} from "../../sdk/react/node_modules/playwright-core/index.mjs";
import {panelKit} from "../../sdk/javascript/express.mjs";
import {Panel,Resource,Field} from "../../sdk/javascript/index.mjs";
import {relationChange} from "../../sdk/javascript/relations.mjs";
import assert from "node:assert/strict";
const db=new DatabaseSync(":memory:");
db.exec("CREATE TABLE orders(id INTEGER PRIMARY KEY,title TEXT); CREATE TABLE items(id TEXT PRIMARY KEY); INSERT INTO items VALUES('x'); CREATE TABLE links(parent TEXT,child TEXT,PRIMARY KEY(parent,child))");
const app=express();
const server=createServer({key:readFileSync(process.env.TEST_KEY),cert:readFileSync(process.env.TEST_CERT)},app);
await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
const origin="https://127.0.0.1:"+server.address().port;
const panel=Panel.make("postgres").resources(Resource.make("Orders").form(Field.make("Title")));
const host=panelKit({panel,origin,identity:()=>({id:"fixture",role:"admin"}),audit:()=>{},handle({method,body}){
  if(method==="GET")return db.prepare("SELECT * FROM orders").all().map(r=>({id:String(r.id),values:[r.title]}));
  if(method==="POST")db.prepare("INSERT INTO orders(title) VALUES(?)").run(body.values[0]);
  if(method==="PUT")db.prepare("UPDATE orders SET title=? WHERE id=?").run(body.values[0],body.id);
  if(method==="DELETE")db.prepare("DELETE FROM orders WHERE id=?").run(body.id);
}});
host.install({name:"Items",actions:["attach","detach","delete"].map(key=>({
  resource:"Orders",key,label:key+" item",
  run({user,id}){
    db.exec("BEGIN");
    try{
      const plan=relationChange("junction",key,id,"x",db.prepare("SELECT * FROM links").all(),user.role==="admin",
        !!db.prepare("SELECT 1 FROM orders,items WHERE orders.id=? AND items.id='x'").get(id));
      db.prepare(plan.insert?"INSERT INTO links VALUES(?,'x')":"DELETE FROM links WHERE parent=? AND child='x'").run(id);
      if(plan.deleteChild)db.exec("DELETE FROM items WHERE id='x'");
      db.exec("COMMIT");
    }catch(error){db.exec("ROLLBACK");throw error;}
  }
}))});
app.use("/admin",host.router);
const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||"msedge"});
try{
 const page=await browser.newPage({ignoreHTTPSErrors:true});
 page.setDefaultTimeout(7000);
 page.on("dialog",d=>d.accept());
 await page.goto(origin+"/admin/");
 const click=name=>page.getByRole("button",{name,exact:true}).click();
 await click("New record");
 await page.getByLabel("Title",{exact:true}).fill("Draft");
 await click("Save");
 await page.locator("td").filter({hasText:"Draft"}).waitFor();
 await click("Edit");
 await page.getByLabel("Title",{exact:true}).fill("Final");
 await click("Save");
 await page.locator("td").filter({hasText:"Final"}).waitFor();
 for(const [op,links,items] of [["attach",1,1],["detach",0,1],["attach",1,1],["delete",0,0]]){
   const ready=page.waitForResponse(r=>r.request().method()==="GET"&&r.url().includes("/api/Orders"));
   await page.locator("td").getByRole("button",{name:op+" item",exact:true}).click();
   await ready;
   await page.waitForFunction(()=>!busy);
   assert.equal(db.prepare("SELECT * FROM links").all().length,links);
   assert.equal(db.prepare("SELECT * FROM items").all().length,items);
 }
 await click("Delete");
 await page.getByRole("cell",{name:"No matching records",exact:true}).waitFor();
 assert.equal(db.prepare("SELECT * FROM orders").all().length,0);
 console.log("Browser CRUD, attach, detach and child delete passed");
}finally{await browser.close();server.closeAllConnections();server.close();db.close();}
