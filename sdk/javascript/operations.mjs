import {randomUUID} from "node:crypto";
import {createWriteStream,createReadStream} from "node:fs";
import {pipeline} from "node:stream/promises";
import {join} from "node:path";
import {unlink} from "node:fs/promises";

function key(id){
  if(!/^[a-f0-9-]{36}$/.test(id)) throw Error("Invalid storage key");
  return id;
}
export function localStorageAdapter(directory){
  return {
    async put(body){
      const id=randomUUID(),path=join(directory,id);
      try {await pipeline(body,createWriteStream(path,{flags:"wx",mode:0o600}));}
      catch(e){if(e.code!=="EEXIST")await unlink(path).catch(()=>{});throw e;}
      return id;
    },
    get:id=>createReadStream(join(directory,key(id))),
    remove:id=>unlink(join(directory,key(id)))
  };
}
export function objectStorage({client,bucket,PutObjectCommand,GetObjectCommand,DeleteObjectCommand}){
  const send=(Command,id,extra)=>client.send(new Command({Bucket:bucket,Key:key(id),...extra}));
  return {
    async put(Body){const id=randomUUID();await send(PutObjectCommand,id,{Body});return id;},
    async get(id){return (await send(GetObjectCommand,id)).Body;},
    remove:id=>send(DeleteObjectCommand,id)
  };
}
function csv(value){
  const s=String(value??"");
  return '"'+(/^[\s]*[=+@-]/.test(s)?"'":"")+s.replaceAll('"','""')+'"';
}
export async function* exportRows({rows,columns,format="csv"}){
  if(!["json","csv"].includes(format)||!columns.length)throw Error("Invalid export");
  const json=format==="json";
  yield json?"[":columns.map(csv).join(",")+"\r\n";
  let first=true;
  for await(const row of rows){
    const values=columns.map(k=>row[k]);
    yield json?(first?"":",")+JSON.stringify(Object.fromEntries(columns.map((k,i)=>[k,values[i]]))):values.map(csv).join(",")+"\r\n";
    first=false;
  }
  if(json)yield "]";
}
function parse(text){
  const rows=[];
  let row=[],value="",quoted=false,end=false;
  for(let i=0;i<text.length;i++){
    const c=text[i];
    if(quoted){
      if(c!=='"')value+=c;
      else if(text[i+1]==='"'){value+=c;i++;}
      else {quoted=false;end=true;}
    }else if(c===","||c==="\n"||c==="\r"){
      row.push(value);value="";end=false;
      if(c!==","){rows.push(row);row=[];if(c==="\r"&&text[i+1]==="\n")i++;}
    }else if(end)throw Error("Invalid CSV");
    else if(c==='"'){if(value)throw Error("Invalid quote");quoted=true;}
    else value+=c;
    if(rows.length>10001||row.length>256)throw Error("Import too large");
  }
  if(quoted)throw Error("Unclosed quote");
  if(row.length||value||end)rows.push([...row,value]);
  const headers=rows.shift();
  if(!headers?.length||headers.includes("")||new Set(headers).size!==headers.length)throw Error("Invalid headers");
  return rows.map(r=>{
    if(r.length!==headers.length)throw Error("Column mismatch");
    return Object.fromEntries(headers.map((h,i)=>[h,r[i]]));
  });
}
export async function importRows({text,format="csv",mapping,validate,commit}){
  if(Buffer.byteLength(text)>4194304||!["csv","json"].includes(format))throw Error("Invalid import");
  text=text.replace(/^\uFEFF/,"");
  const rows=format==="csv"?parse(text):JSON.parse(text);
  if(!Array.isArray(rows)||rows.length>10000||!Object.keys(mapping).length)throw Error("Invalid rows");
  const accepted=[],errors=[];
  for(const [index,row] of rows.entries()){
    if(!row||typeof row!=="object"||Array.isArray(row))throw Error("Invalid record");
    const item=Object.fromEntries(Object.entries(mapping).map(([to,from])=>[to,Object.hasOwn(row,from)?row[from]:undefined]));
    const error=await validate(item,index);
    if(error)errors.push({row:index+1,error:String(error)});
    else accepted.push(item);
  }
  if(commit&&!errors.length)await commit(accepted);
  return {preview:accepted.slice(0,25),valid:accepted.length,errors,committed:!!commit&&!errors.length};
}
// The repository supplies transaction isolation, tenant scope and durable storage.
export function versionedRecords(repository,authorize){
  return async (actor,id,operation,version,patch={})=>repository.transaction(async tx=>{
    const record=await tx.lock(id);
    if(!record||!await authorize(actor,operation,structuredClone(record),patch))throw Error("Forbidden");
    if(operation==="history")return tx.history(id);
    if(record.version!==version)throw Error("Version conflict");
    if(!["update","delete","restore"].includes(operation)||Boolean(record.deletedAt)!==(operation==="restore"))throw Error("Invalid transition");
    const time=new Date().toISOString();
    const next={...record,version:version+1,deletedAt:operation==="delete"?time:null,
      values:operation==="update"?{...record.values,...patch}:record.values};
    const changes=Object.entries(next.values).filter(([k,v])=>!Object.is(v,record.values[k]));
    const event={actor:actor.id,recordId:id,operation,occurredAt:time,version:next.version,
      before:Object.fromEntries(changes.map(([k])=>[k,record.values[k]])),after:Object.fromEntries(changes),deletedAt:next.deletedAt};
    await tx.save(next,version);
    await tx.append(event);
    return next;
  });
}
