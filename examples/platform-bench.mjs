import {importRows,exportRows} from "../sdk/javascript/operations.mjs";
import {performance} from "node:perf_hooks";
const rows=Array.from({length:10000},(_,id)=>({id,name:"Item "+id}));
const text=JSON.stringify(rows);
for(const mode of ["csv","json","preview"]){
 const times=[];
 for(let i=0;i<11;i++){
   const start=performance.now();
   if(mode==="preview"){
     const result=await importRows({text,format:"json",mapping:{id:"id",name:"name"},validate:r=>!r.name});
     if(result.valid!==rows.length)throw Error();
   }else{
     let bytes=0;
     for await(const chunk of exportRows({rows,columns:["id","name"],format:mode}))bytes+=Buffer.byteLength(chunk);
     if(!bytes)throw Error();
   }
   if(i)times.push(performance.now()-start);
 }
 times.sort((a,b)=>a-b);
 console.log(mode,{p50ms:times[4],p95ms:times[9],rowsPerSecond:Math.round(10000000/times[4])});
}
