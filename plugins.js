// The worker and all runtime dependencies are embedded for offline and CSP-restricted hosts.
const runtimeSource = __WORKER__;
let runningPlugins = 0;
function invokePlugin(pack, input) {
  return new Promise((resolve,reject)=>{
    const payload=JSON.stringify(input);
    if(cfg.disableExecutables || role!=="admin" || !pack.script || payload.length>262144 || runningPlugins>=8)
      throw Error("Plugin capacity or permission limit");
    const url=URL.createObjectURL(new Blob([runtimeSource],{type:"text/javascript"}));
    let worker;
    try { worker=new Worker(url) } finally { URL.revokeObjectURL(url) }
    runningPlugins++;
    let done=false;
    const finish=value=>{
      if(done)return;
      done=true;
      clearTimeout(timer);
      worker.terminate();
      runningPlugins--;
      try{
        if(typeof value!=="string")throw Error();
        resolve(JSON.parse(value));
      }catch{reject(Error(pack.name+" could not complete. Check its inputs or uninstall the plugin."))}
    };
    const timer=setTimeout(()=>finish(null),3000);
    worker.onmessage=e=>finish(e.data);
    worker.onerror=()=>finish(null);
    worker.postMessage({payload,source:pack.script});
  });
}
function scriptPack(pack){
  return typeof pack.script==="string" && pack.script.trim().length>0 &&
    pack.script.length<=16384 && Array.isArray(pack.hooks) && pack.hooks.length>0 &&
    pack.hooks.length<=3 && pack.hooks.every(h=>["action","validate","widget"].includes(h)) &&
    new Set(pack.hooks).size===pack.hooks.length &&
    (!pack.hooks.some(h=>h!=="widget") || /^[A-Za-z][A-Za-z0-9_]{0,47}$/.test(pack.resource||"")) &&
    (!pack.hooks.includes("action") || (typeof pack.action==="string" && pack.action.trim() && pack.action.length<=60)) &&
    !pack.wasm;
}
function hooksFor(hook){
  if(cfg.disableExecutables || role!=="admin")return [];
  return Object.values(profile.installed||{}).filter(p=>scriptPack(p) &&
    p.hooks.includes(hook) && p.resource===resource().name);
}
function hookInput(hook,rec){
  return {hook,resource:resource().name,record:Object.fromEntries(resource().fields.map((f,i)=>[f,rec.values[i]]))};
}
async function validatePlugins(rec){
  for(const pack of hooksFor("validate")){
    const result=await invokePlugin(pack,hookInput("validate",rec));
    if(result!==true)throw Error(pack.name+" · "+(typeof result==="string"?result.slice(0,320):"Validation failed"));
  }
}
async function pluginAction(pack,rec){
  if(busy||dialog.open||profile.installed[pack.id]?.script!==pack.script)return;
  const target=resource();
  try{
    busy=true;
    const result=await invokePlugin(pack,hookInput("action",rec));
    if(target!==resource() || profile.installed[pack.id]?.script!==pack.script || dialog.open)return;
    if(result?.message && typeof result.message==="string")toast(result.message.slice(0,320));
    if(!result?.changes)return;
    const values=rec.values.slice();
    for(const [name,value] of Object.entries(result.changes)){
      const i=target.fields.indexOf(name);
      if(i<0 || typeof value!=="string" || value.length>4096 || ["image","file","richtext","repeater"].includes(spec(name).type))
        throw Error("Plugin returned an invalid field");
      values[i]=value;
    }
    busy=false;
    await edit({...rec,values});
  }catch(e){toast(e.message)}finally{busy=false}
}
function drawScriptWidget(card,w,values){
  const pack=profile.installed?.[w.plugin];
  const display=el(card,"h2","…");
  if(!pack || !scriptPack(pack) || !pack.hooks.includes("widget") || role!=="admin"){
    display.textContent="Plugin unavailable";
    return;
  }
  invokePlugin(pack,{hook:"widget",field:w.field,resource:resource().name,values})
    .then(output=>{
      if(!["string","number"].includes(typeof output?.value))throw Error();
      display.textContent=String(output.value).slice(0,120);
      if(typeof output.caption==="string")el(card,"p",output.caption.slice(0,300));
      if(Array.isArray(output.bars)){
        for(const bar of output.bars.slice(0,8)){
          if(typeof bar.label!=="string" || !Number.isFinite(bar.percent))continue;
          const line=el(card,"div");line.className="metric";
          el(line,"span",bar.label.slice(0,40));
          const track=el(line,"div");track.className="track";
          el(track,"i").style.width=Math.max(0,Math.min(100,bar.percent))+"%";
          el(line,"b",Math.round(bar.percent)+"%");
        }
      }
    }).catch(()=>display.textContent="Plugin stopped");
}
