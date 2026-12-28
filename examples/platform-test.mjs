import test from "node:test";
import assert from "node:assert/strict";
import {mkdtemp,rm} from "node:fs/promises";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {Readable} from "node:stream";
import {importRows,exportRows,versionedRecords,localStorageAdapter,objectStorage} from "../sdk/javascript/operations.mjs";
import {pluginHarness,fastifyAdmin,mountAdmin} from "../sdk/javascript/integrations.mjs";
import {createDataProvider,resilientProvider,connectInvalidation} from "../sdk/react/index.js";

test("mapped import preview and validation gate",async()=>{
 const options={text:'Name\r\n"A, B"\r\n"C\nD"',mapping:{name:"Name"},validate:r=>!r.name&&"required"};
 assert.deepEqual((await importRows(options)).preview,[{name:"A, B"},{name:"C\nD"}]);
 const report=await importRows({...options,text:'[{}]',format:"json",commit:assert.fail});
 assert.equal(report.errors[0].row,1);
 await assert.rejects(importRows({...options,text:'Name\n"broken'}));
 assert.ok((await importRows({...options,commit:rows=>assert.equal(rows.length,2)})).committed);
});
test("export excludes private fields and escapes CSV",async()=>{
 const rows=[{name:"=sum",private:"secret"}],columns=["name"];
 const csv=await Readable.from(exportRows({rows,columns})).toArray();
 assert.equal(csv.join(""),'"name"\r\n"\'=sum"\r\n');
 assert.deepEqual(JSON.parse((await Readable.from(exportRows({rows,columns,format:"json"})).toArray()).join("")),[{name:"=sum"}]);
});
test("local and object storage contracts",async()=>{
 const dir=await mkdtemp(join(tmpdir(),"pk-test-"));
 try{
   const local=localStorageAdapter(dir),id=await local.put(Readable.from(["hello"]));
   assert.equal((await local.get(id).toArray()).join(""),"hello");
   assert.throws(()=>local.get("../secret"));
   await local.remove(id);
   const calls=[];
   class Command{constructor(args){calls.push(args);}}
   const remote=objectStorage({client:{send:async()=>({Body:"ok"})},bucket:"test",PutObjectCommand:Command,GetObjectCommand:Command,DeleteObjectCommand:Command});
   const key=await remote.put("data");
   assert.equal(await remote.get(key),"ok");await remote.remove(key);
   assert.ok(calls.length===3&&calls.every(c=>c.Key===key&&c.Bucket==="test"));
 }finally{await rm(dir,{recursive:true});}
});
test("version, soft delete, restore, history and conflict",async()=>{
 let row={id:1,version:1,values:{state:"a"}},history=[];
 const run=versionedRecords({transaction:fn=>fn({lock:()=>row,save:r=>row=r,append:e=>history.push(e),history:()=>history})},a=>a.id===1);
 const actor={id:1};
 await assert.rejects(run({},1,"history"));
 await run(actor,1,"update",1,{state:"b"});
 await assert.rejects(run(actor,1,"delete",1));
 assert.ok((await run(actor,1,"delete",2)).deletedAt);
 assert.equal((await run(actor,1,"restore",3)).deletedAt,null);
 assert.equal((await run(actor,1,"history"))[0].before.state,"a");
});
test("plugin grants, upgrade recovery and host mount",async()=>{
 const {registry,actions}=pluginHarness(["action:Orders"]);
 const plugin={name:"Sales",apiVersion:1,version:1,actions:()=>[{resource:"Orders"}]};
 await assert.rejects(registry.install(plugin));
 plugin.permissions=["action:Orders"];await registry.install(plugin);
 await assert.rejects(registry.upgrade({...plugin,version:2,start(){throw Error("failed");}}));
 assert.ok(actions.has("Sales"));await registry.remove("Sales");assert.equal(actions.size,0);
 const app={register:async()=>{},use:path=>assert.equal(path,"/admin")},host={router(){}};
 assert.equal(mountAdmin(app,host),app);assert.equal(await fastifyAdmin(app,host,()=>{}),app);
});
test("provider retries, stale results, rollback and invalidation",async()=>{
 let calls=0,state=1,resolve;
 const provider=resilientProvider({list:async r=>{
   if(r==="old")return new Promise(done=>resolve=done);
   if(!calls++)throw Object.assign(Error(),{status:503});return r;
 }},{delay:1});
 const old=provider.latest("table","old");
 assert.equal(await provider.latest("table","new"),"new");resolve("old");await assert.rejects(old);
 await assert.rejects(provider.optimistic("item",()=>{state=2;return ()=>state=1;},async()=>{throw Error();}));
 assert.equal(state,1);
 const channel=new EventTarget();
 const listener=connectInvalidation({invalidate:()=>state++},channel);
 channel.dispatchEvent(new MessageEvent("message",{data:{resource:"Orders"}}));listener.close();
 assert.equal(state,2);
 const api=createDataProvider({fetcher:async url=>({ok:true,headers:{get:()=>"application/json"},json:async()=>[{id:new URL(url,"http://example.test").searchParams.get("recordId")}]})});
 assert.equal((await api.get("Orders","a/b")).id,"a/b");
});

test("SQLite state, audit rollback and import reports",async()=>{
 const {DatabaseSync}=await import("node:sqlite");
 const {sqliteHistory}=await import("../sdk/javascript/history.mjs");
 const db=new DatabaseSync(":memory:");
 try{
   const store=sqliteHistory(db,"A","Orders");
   await store.create("1",{title:"Draft"},"sam");
   const run=versionedRecords(store,()=>true);
   await run({id:"sam"},"1","update",1,{title:"Published"});
   await assert.rejects(store.transaction(tx=>{tx.append({recordId:"1",version:3});throw Error("abort");}));
   const history=await run({id:"sam"},"1","history");
   assert.equal(history.length,2);assert.equal(history[0].before.title,"Draft");
   assert.equal(await sqliteHistory(db,"B","Orders").transaction(tx=>tx.lock("1")),undefined);
   const id=await store.saveReport({valid:10});
   assert.equal((await store.report(id)).valid,10);
 }finally{db.close();}
});

test("persistent import queue isolates tenants, recovers leases and releases payloads",async()=>{
 const {DatabaseSync}=await import("node:sqlite");
 const {importQueue}=await import("../sdk/javascript/history.mjs");
 const db=new DatabaseSync(":memory:");
 try{
  const q=importQueue(db,"a","Orders"),other=importQueue(db,"b","Orders");
  const id=q.enqueue("Name\nChair");
  assert.equal(other.status(id),undefined);
  const writes=[];
  const worker={mapping:{name:"Name"},validate:r=>!r.name&&"required",commit:(rows,key)=>writes.push({rows,key})};
  assert.equal(await other.runNext(worker),undefined);
  db.exec("UPDATE pk_imports SET state='running',lease='expired'");
  await Promise.all([q.runNext(worker),q.runNext(worker)]);
  assert.deepEqual(writes,[{rows:[{name:"Chair"}],key:id}]);
  assert.equal(q.status(id).state,"completed");
  const invalid=q.enqueue("[{}]","json");
  await q.runNext(worker);
  assert.equal(q.status(invalid).report.errors[0].row,1);
  const bad=q.enqueue("bad","json");
  await assert.rejects(q.runNext(worker));
  assert.equal(q.status(bad).state,"failed");
  assert.equal(db.prepare("SELECT count(payload) AS n FROM pk_imports").get().n,0);
  assert.equal(writes.length,1);
 }finally{db.close()}
});
