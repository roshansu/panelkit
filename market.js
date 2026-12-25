// Numeric reducers have no imports, memory, tables, globals or start functions.
function reducerBytes(code) {
  if (typeof code !== "string" || !code.length || code.length > 10924) throw Error();
  const bytes = Uint8Array.from(atob(code), c=>c.charCodeAt(0));
  if(bytes.length>8192 || !WebAssembly.validate(bytes)) throw Error();
  let i=8;
  const sections=[];
  while(i<bytes.length){
    const id=bytes[i++];
    let length=0,shift=0,b;
    do {
      b=bytes[i++];
      length+=(b&127)*2**shift;
      shift+=7;
    }while(b&128);
    if(id!==0) sections.push(id);
    i+=length;
  }
  if(sections.join(",")!=="1,3,7,10")throw Error();
  return bytes;
}
function reducerWorker(){
  self.onmessage=({data})=>{
    try{
      const module=new WebAssembly.Module(data.bytes);
      const {step}=new WebAssembly.Instance(module,{}).exports;
      if(typeof step!=="function" || step.length!==2) throw Error();
      let result=0;
      for(const value of data.values){
        result=step(result,value);
        if(!Number.isFinite(result))throw Error();
      }
      self.postMessage(result);
    }catch{self.postMessage(null)}
  };
}
let activeReducers=0;
function calculateReducer(code,values){
  return new Promise((resolve,reject)=>{
    if(cfg.disableExecutables || activeReducers>=8 || values.length>10000) throw Error();
    const bytes=reducerBytes(code);
    const url=URL.createObjectURL(new Blob(["("+reducerWorker.toString()+")()"],{type:"text/javascript"}));
    let worker;
    try{worker=new Worker(url)}finally{URL.revokeObjectURL(url)}
    activeReducers++;
    let done=false;
    function finish(value){
      if(done)return;
      done=true;
      clearTimeout(timer);
      worker.terminate();
      activeReducers--;
      if(Number.isFinite(value))resolve(value);
      else reject(Error("Invalid or timed-out reducer"));
    }
    const timer=setTimeout(()=>finish(null),1000);
    worker.onmessage=e=>finish(e.data);
    worker.onerror=()=>finish(null);
    worker.postMessage({bytes,values});
  });
}
function drawReducer(card,w,vals){
  const result=el(card,"h2","…");
  const pack=profile.installed?.[w.plugin];
  if(role!=="admin" || !pack?.wasm){
    result.textContent="Plugin unavailable";
    return;
  }
  el(card,"p",pack.name+" · "+w.field);
  calculateReducer(pack.wasm,vals.map(Number).filter(Number.isFinite))
    .then(value=>result.textContent=value.toLocaleString(undefined,{maximumFractionDigits:4}))
    .catch(()=>result.textContent="Plugin stopped");
}
const builtins = __REGISTRY__;
const hosted = live && !cfg.native;
const storageID =
  "panelkit.v7:" +
  location.pathname +
  ":" +
  (cfg.account || "preview") +
  ":" +
  role;
function emptyProfile() {
  return { events: [], installed: {} };
}
let imported = [];
let profile = emptyProfile(),
  queue = Promise.resolve(),
  remotePacks = [],
  inboxRefresh;
function toast(message) {
  const box = $("#toast");
  box.hidden = false;
  box.textContent = message;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => (box.hidden = true), 3500);
}
async function profileFetch(path, cmd) {
  const headers = { "Content-Type": "application/json" };
  if (token) headers.Authorization = "Bearer " + token;
  const response = await fetch("/_panel/" + path, {
    method: cmd ? "POST" : "GET",
    headers,
    body: cmd ? JSON.stringify(cmd) : undefined,
    credentials: "same-origin",
    redirect: "error",
    cache: "no-store",
  });
  if (!response.ok) throw Error("Service unavailable");
  return response.status === 204 ? null : response.json();
}
async function nativeInbox(body) {
  const headers = {"X-PanelKit":"1","Content-Type":"application/json"};
  if(cfg.csrf) headers[cfg.csrf.header]=cfg.csrf.value;
  const res=await fetch("/admin/inbox",{headers,method:body?"POST":"GET",
    body:body && JSON.stringify(body),cache:"no-store",redirect:"error",credentials:"same-origin"});
  if(!res.ok) throw Error("Inbox unavailable");
  return body ? null : res.json();
}
function syncProfile(cmd) {
  queue = queue
    .then(async () => {
      if (hosted) profile = await profileFetch("profile", cmd);
      else {
        let snapshot;
        if(live && cfg.inboxDB){
          snapshot=await nativeInbox();
          profile=snapshot.payload ? JSON.parse(snapshot.payload) : emptyProfile();
          profile.installed=JSON.parse(localStorage.getItem(storageID+":plugins") || "{}");
        } else try {
          profile = JSON.parse(localStorage.getItem(storageID)) || profile;
        } catch {}
        if (cmd) {
          if (cmd.op === "install" || cmd.op === "uninstall") {
            const pack = cmd.pack;
            if (pack) profile.installed[pack.id] = pack;
            else delete profile.installed[cmd.id];
            cmd = {
              op: "notify",
              message: pack
                ? "Installed " + pack.name + " " + pack.version
                : "Removed " + cmd.id,
            };
          }
          if (cmd.op === "notify") {
            profile.events.unshift({
              id: crypto.randomUUID(),
              message: cmd.message,
              read: false,
              at: new Date().toISOString(),
            });
            profile.events.splice(200);
          }
          if (cmd.op === "read")
            for (const entry of profile.events)
              if (cmd.id === "*" || cmd.id === entry.id) entry.read = true;
          if (cmd.op === "delete")
            profile.events = profile.events.filter(
              (entry) => cmd.id !== "*" && entry.id !== cmd.id,
            );
          if(snapshot){
            await nativeInbox({revision:snapshot.revision,payload:JSON.stringify({events:profile.events})});
            localStorage.setItem(storageID+":plugins",JSON.stringify(profile.installed));
          }else localStorage.setItem(storageID, JSON.stringify(profile));
        }
      }
      profile.installed ??= {};
      $("#alerts").textContent =
        "Inbox · " + profile.events.filter((e) => !e.read).length;
      inboxRefresh?.();
      return true;
    })
    .catch(() => {
      toast("Unable to sync activity. Check storage or sign in again.");
      return false;
    });
  return queue;
}
function notice(message) {
  toast(message);
  return syncProfile({ op: "notify", message });
}
function inbox() {
  if (dialog.open) return;
  openTool("Notifications");
  let unread = false;
  const toolbar = el(form, "div");
  toolbar.className = "inline tabs";
  const filterBtn = button(toolbar, "Unread", () => {
    unread = !unread;
    filterBtn.classList.toggle("active", unread);
    inboxRefresh();
  });
  button(toolbar, "Mark all read", () => syncProfile({ op: "read", id: "*" }));
  button(toolbar, "Clear all", () => {
    if (confirm("Delete your notifications?"))
      syncProfile({ op: "delete", id: "*" });
  });
  const list = el(form, "div");
  list.className = "messages";
  inboxRefresh = () => {
    list.replaceChildren();
    for (const entry of profile.events.filter((e) => !unread || !e.read)) {
      const row = el(list, "article");
      row.className = "message" + (entry.read ? "" : " fresh");
      const copy = el(row, "div");
      el(copy, "strong", entry.message);
      el(copy, "p", new Date(entry.at).toLocaleString());
      if (!entry.read)
        button(row, "Mark read", () =>
          syncProfile({ op: "read", id: entry.id }),
        );
      button(row, "Delete", () => syncProfile({ op: "delete", id: entry.id }));
    }
    if (!list.children.length)
      el(list, "p", unread ? "You’re all caught up." : "No notifications yet.");
  };
  dialog.addEventListener("close", () => (inboxRefresh = null), { once: true });
  inboxRefresh();
  show("Done", () => dialog.close());
}
function versionNumber(v) {
  const [a, b, c] = v.split(".").map(Number);
  return a * 1e8 + b * 1e4 + c;
}
function validPack(p) {
  return (
    p &&
    !(cfg.disableExecutables && (p.wasm || p.script)) &&
    typeof p.id === "string" &&
    /^[a-z][a-z0-9_]{0,47}$/.test(p.id) &&
    !Object.hasOwn(Object.prototype, p.id) &&
    [p.name, p.publisher, p.category, p.info].every(
      (s) => typeof s === "string" && s.length > 0 && s.length <= 160,
    ) &&
    typeof p.version === "string" &&
    /^\d{1,4}\.\d{1,4}\.\d{1,4}$/.test(p.version) &&
    Array.isArray(p.widgets) &&
    (p.widgets.length>0 || (p.script && scriptPack(p))) &&
    (p.script===undefined || scriptPack(p)) &&
    p.widgets.length <= 20 &&
    p.widgets.every(
      (w) =>
        typeof w.name === "string" &&
        w.name.trim() && w.name.length <= 55 &&
        ((w.op==="script" && p.script && p.hooks.includes("widget")) || catalog.some((c) => c.op === w.op) || (w.op==="wasm" && typeof p.wasm==="string")),
    )
  );
}
async function marketplace() {
  if (role !== "admin" || dialog.open || busy) return;
  openTool("Plugin marketplace");
  const tools = el(form, "div");
  tools.className = "inline tabs";
  const query = el(tools, "input");
  query.placeholder = "Search plugins and publishers";
  query.type = "search";
  const category = el(tools, "select");
  category.add(new Option("All categories", ""));
  let mine = false;
  const installed = button(tools, "Installed", () => {
    mine = !mine;
    installed.classList.toggle("active", mine);
    draw();
  });
  const status = el(
    form,
    "p",
    hosted ? "Checking signed registry…" : "Bundled catalog",
  );
  const upload=el(tools,"input");
  upload.type="file";upload.accept=".json";upload.hidden=true;
  button(tools,"Import plugin",()=>upload.click());
  upload.onchange=async()=>{
    const file=upload.files[0];upload.value="";
    if(!file)return;
    try{
      if(file.size>32768)throw Error();
      const raw=JSON.parse(await file.text());
      if(!validPack(raw)||raw.name.length>80||
        [...builtins,...remotePacks].some(p=>p.id===raw.id) ||
        Object.keys(raw).some(k=>!["id","name","version","publisher","category","info","widgets","wasm","script","hooks","resource","action"].includes(k))||
        raw.widgets.some(w=>Object.keys(w).some(k=>!["op","name"].includes(k))))throw Error();
      if(raw.wasm!==undefined || raw.widgets.some(w=>w.op==="wasm")){
        if(!raw.widgets.some(w=>w.op==="wasm"))throw Error();
        reducerBytes(raw.wasm);
      }
      const pack={...raw,publisher:"Local · "+raw.publisher};
      if(pack.publisher.length>160)throw Error();
      imported=imported.filter(p=>p.id!==pack.id).concat(pack);
      mine=false;installed.classList.remove("active");category.value="";query.value=pack.name;
      draw();toast("Review this third-party package before installing.");
    }catch{toast("Invalid plugin, duplicate catalog ID or unsupported widget.");}
  };
  const grid = el(form, "div");
  grid.className = "market";
  function draw() {
    grid.replaceChildren();
    const all = new Map();
    for (const p of [...builtins, ...remotePacks, ...imported.filter(x=>![...builtins,...remotePacks].some(y=>y.id===x.id))])
      if (
        validPack(p) &&
        (!all.has(p.id) ||
          versionNumber(p.version) >= versionNumber(all.get(p.id).version))
      )
        all.set(p.id, p);
    for (const p of Object.values(profile.installed))
      if (!all.has(p.id))
        all.set(p.id, {
          ...p,
          category: "Archived",
          publisher: "Installed",
          info: "No longer listed",
        });
    for (const p of all.values()) {
      if (![...category.options].some((o) => o.value === p.category))
        category.add(new Option(p.category, p.category));
      const prev = profile.installed[p.id],
        newer = prev && versionNumber(prev.version) < versionNumber(p.version);
      if (
        (mine && !prev) ||
        (category.value && category.value !== p.category) ||
        ![
          p.name,
          p.info,
          p.category,
          p.publisher,
          ...p.widgets.map((w) => w.name),
        ]
          .join(" ")
          .toLowerCase()
          .includes(query.value.trim().toLowerCase())
      )
        continue;
      const card = el(grid, "article"),
        top = el(card, "div");
      top.className = "inline";
      const tile = el(top, "span");
      tile.className = "tile";
      icon(
        tile,
        { Finance: "star", Operations: "box", Customers: "users" }[
          p.category
        ] || "grid",
      );
      const meta = el(top, "div");
      el(meta, "strong", p.name);
      el(meta, "p", p.publisher + " · v" + p.version);
      el(card, "p", p.info);
      if(p.script){
        el(card,"strong","JavaScript · "+p.hooks.join(" · "));
        const details=el(card,"details");
        el(details,"summary","Review source and access");
        el(details,"p",(p.hooks.includes("widget")?"Selected field values. ":"")+(p.resource?"Record fields on "+p.resource+".":""));
        const code=el(details,"pre",p.script);
        code.style.cssText="white-space:pre-wrap;overflow-wrap:anywhere;max-height:220px;overflow:auto";
      }
      if(p.wasm)el(card,"strong","Executable · WebAssembly · numeric field access");
      const tags = el(card, "div");
      tags.className = "inline";
      for (const w of p.widgets) el(tags, "span", w.name).className = "tag";
      const bar = el(card, "div");
      bar.className = "inline";
      if (!prev || newer)
        button(bar, newer ? "Update" : "Install", async (e) => {
          if(p.script){
            const access=(p.hooks.includes("widget")?"selected dashboard values ":"")+
              (p.hooks.some(h=>h!=="widget")?"all record fields on "+p.resource:"");
            if(!confirm("Allow "+p.name+" to run JavaScript with access to "+access+"? Review the source before approval."))return;
            try{await invokePlugin(p,{hook:"initialize"})}catch{toast("Plugin failed initialization.");return}
          }
          if(p.wasm && !confirm("Allow "+p.name+" to run WebAssembly on selected numeric fields? Only install plugins you trust."))return;
          if(p.wasm){
            try{await calculateReducer(p.wasm,[1,2])}
            catch{toast("Plugin failed its execution check.");return}
          }
          e.target.disabled = true;
          const pack = {
            id: p.id, wasm:p.wasm,
            ...(p.script?{script:p.script,hooks:p.hooks,action:p.action,resource:p.resource}:{}),
            name: p.name,
            version: p.version,
            widgets: p.widgets.map(({ op, name }) => ({ op, name })),
          };
          if (await syncProfile({ op: "install", pack }))
            toast(p.name + " ready in Dashboard builder → Catalog");
          draw();render();
        }).className = "primary";
      if (prev) {
        button(bar, "Uninstall", async () => {
          await syncProfile({ op: "uninstall", id: p.id });render();
          draw();
        });
        button(bar, "Use widgets", () => {
          dialog.close();
          dialog.addEventListener("close", () => designer("Catalog"), {
            once: true,
          });
        });
      }
    }
    if (!grid.children.length) el(grid, "p", "No matching plugins.");
  }
  category.onchange = query.oninput = draw;
  draw();
  show("Close", () => dialog.close());
  await syncProfile();
  if (hosted) {
    try {
      const list = await profileFetch("registry");
      if (list !== null && (!Array.isArray(list) || !list.every(validPack)))
        throw Error();
      remotePacks = list || [];
      status.textContent = list
        ? "Verified release channel · " + list.length + " packages"
        : "Bundled catalog";
    } catch {
      status.textContent =
        "Registry unavailable. Showing bundled and previously verified plugins.";
    }
  }
  draw();
}
$("#market").hidden = role !== "admin";
$("#market").onclick = marketplace;
$("#alerts").onclick = inbox;
syncProfile().then(()=>{if(!busy && resource() && (hooksFor("action").length || model()?.widgets?.some(w=>["wasm","script"].includes(w.op))))render()});
if (hosted || (live && cfg.inboxDB))
  setInterval(() => {
    if (!document.hidden) syncProfile();
  }, 30000);
else
  window.addEventListener("storage", (e) => {
    if (e.key === storageID) syncProfile();
  });
