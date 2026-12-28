import {randomUUID} from "node:crypto";

// One dedicated synchronous SQLite connection per repository, serialized async callbacks.
export function sqliteHistory(db,tenant,resource){
  if(!tenant||!resource)throw Error("Tenant and resource required");
  db.exec(`
    CREATE TABLE IF NOT EXISTS pk_records(scope TEXT,id TEXT,version INTEGER,body TEXT,PRIMARY KEY(scope,id));
    CREATE TABLE IF NOT EXISTS pk_history(scope TEXT,id TEXT,version INTEGER,body TEXT,PRIMARY KEY(scope,id,version));
    CREATE TABLE IF NOT EXISTS pk_jobs(scope TEXT,id TEXT,body TEXT,PRIMARY KEY(scope,id));
  `);
  const scope=JSON.stringify([tenant,resource]);
  let queue=Promise.resolve();
  function serialize(fn){
    const result=queue.then(fn);
    queue=result.catch(()=>{});
    return result;
  }
  function history(id,limit=50,offset=0){
    if(!Number.isSafeInteger(limit)||limit<1||limit>100||!Number.isSafeInteger(offset)||offset<0)throw Error("Invalid page");
    return db.prepare("SELECT body FROM pk_history WHERE scope=? AND id=? ORDER BY version DESC LIMIT ? OFFSET ?")
      .all(scope,String(id),limit,offset).map(r=>JSON.parse(r.body));
  }
  return {
    create(id,values,actor){
      return this.transaction(tx=>{
        const row={id,version:1,values,deletedAt:null};
        db.prepare("INSERT INTO pk_records VALUES(?,?,?,?)").run(scope,String(id),1,JSON.stringify(row));
        tx.append({actor,recordId:id,version:1,occurredAt:new Date().toISOString(),operation:"create",before:{},after:values});
        return row;
      });
    },
    transaction(fn){
      return serialize(async()=>{
        db.exec("BEGIN IMMEDIATE");
        try{
          const result=await fn({
            history,
            lock(id){
              const row=db.prepare("SELECT body FROM pk_records WHERE scope=? AND id=?").get(scope,String(id));
              return row&&JSON.parse(row.body);
            },
            save(row,expected){
              const update=db.prepare("UPDATE pk_records SET version=?,body=? WHERE scope=? AND id=? AND version=?")
                .run(row.version,JSON.stringify(row),scope,String(row.id),expected);
              if(update.changes!==1)throw Error("Version conflict");
            },
            append(event){
              db.prepare("INSERT INTO pk_history VALUES(?,?,?,?)").run(scope,String(event.recordId),event.version,JSON.stringify(event));
            }
          });
          db.exec("COMMIT");
          return result;
        }catch(error){db.exec("ROLLBACK");throw error;}
      });
    },
    saveReport(report){
      return serialize(()=>{
        const id=randomUUID();
        db.prepare("INSERT INTO pk_jobs VALUES(?,?,?)").run(scope,id,JSON.stringify(report));
        return id;
      });
    },
    report(id){
      return serialize(()=>{
        const result=db.prepare("SELECT body FROM pk_jobs WHERE scope=? AND id=?").get(scope,id);
        return result&&JSON.parse(result.body);
      });
    }
  };
}

// Mount after authentication. Resolve a scoped store on each request.
export function auditEndpoint(resolve,authorize,project){
  return async(req,res)=>{
    res.set("Cache-Control","no-store");
    const id=req.params.id;
    if(!id||!await authorize(req,id))return res.sendStatus(403);
    const limit=Number(req.query.limit??50),offset=Number(req.query.offset??0);
    if(!Number.isSafeInteger(limit)||limit<1||limit>100||!Number.isSafeInteger(offset)||offset<0)return res.sendStatus(400);
    const store=await resolve(req);
    const rows=await store.transaction(tx=>tx.history(id,limit,offset));
    res.json(await Promise.all(rows.map(row=>project(req,row))));
  };
}

export function liveEvents(subscribe,authorize){
  return async(req,res)=>{
    if(!await authorize(req))return res.sendStatus(403);
    res.set({"Content-Type":"text/event-stream","Cache-Control":"no-store","X-Accel-Buffering":"no"});
    res.flushHeaders();
    const timer=setInterval(()=>res.write(": heartbeat\n\n"),20000);
    let unsubscribe;
    res.once("close",()=>{clearInterval(timer);unsubscribe?.();});
    try{
      unsubscribe=subscribe(req,resource=>{
        if(!res.destroyed&&!res.write("data: "+JSON.stringify({resource})+"\n\n"))res.end();
      });
    }catch(e){res.end();throw e;}
  };
}

// Dedicated SQLite connection. Each chunk is independently validated and committed.
// Commit must deduplicate by id in the same transaction as its domain writes.
export function importQueue(db,tenant,resource){
  if(!tenant||!resource)throw Error("Missing scope");
  const scope=JSON.stringify([tenant,resource]);
  db.exec(`CREATE TABLE IF NOT EXISTS pk_imports(
    scope TEXT NOT NULL,id TEXT PRIMARY KEY,format TEXT,payload TEXT,
    state TEXT,lease TEXT,expires INTEGER,report TEXT);
    CREATE INDEX IF NOT EXISTS pk_pending ON pk_imports(scope,state,expires)`);
  return {
    enqueue(text,format="csv"){
      if(typeof text!=="string"||Buffer.byteLength(text)>4194304||!["csv","json"].includes(format))throw Error("Invalid chunk");
      const id=randomUUID();
      db.prepare("INSERT INTO pk_imports VALUES(?,?,?,?,'queued',NULL,0,NULL)").run(scope,id,format,text);
      return id;
    },
    status(id){
      const job=db.prepare("SELECT state,report FROM pk_imports WHERE scope=? AND id=?").get(scope,id);
      if(job)return {state:job.state,report:JSON.parse(job.report)};
    },
    async runNext({mapping,validate,commit}){
      if(typeof commit!=="function"||typeof validate!=="function")throw Error("Worker callbacks required");
      const lease=randomUUID(), now=Date.now();
      const job=db.prepare(`UPDATE pk_imports SET state='running',lease=?,expires=? WHERE rowid=(
        SELECT rowid FROM pk_imports WHERE scope=? AND state IN ('queued','running')
        AND expires<=? ORDER BY rowid LIMIT 1) RETURNING id,payload,format`).get(lease,now+300000,scope,now);
      if(!job)return;
      function finish(state,report){
        const result=db.prepare("UPDATE pk_imports SET state=?,report=?,payload=NULL,lease=NULL WHERE scope=? AND id=? AND lease=?")
          .run(state,JSON.stringify(report),scope,job.id,lease);
        if(!result.changes)throw Error("Import lease lost");
      }
      let report;
      try{
        const {importRows}=await import("./operations.mjs");
        report=await importRows({text:job.payload,format:job.format,mapping,validate,commit:rows=>commit(rows,job.id)});
      }catch(error){
        finish("failed",{message:"Worker failed"});
        throw error;
      }
      finish(report.committed?"completed":"invalid",{valid:report.valid,errors:report.errors});
      return job.id;
    }
  };
}
