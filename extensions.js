// Trusted application bundle. Keep marketplace plugins in their worker.
const pkSlots = (() => {
  const slots = new Map(), pages = new Map();
  let current;
  const cleanup = new Map();
  new MutationObserver(() => dispose()).observe(document.body,{childList:true,subtree:true});
  function dispose() {
    for (const [target,fn] of cleanup) {
      if (target.isConnected && !(dialog.contains(target) && !dialog.open)) continue;
      cleanup.delete(target);
      try { fn(); } catch (error) { console.error(error); }
    }
  }
  function mount(key, target, props) {
    const render = slots.get(key);
    if (!render) return false;
    cleanup.get(target)?.();
    cleanup.delete(target);
    const release = render(target, props);
    if (typeof release === "function") cleanup.set(target,release);
    return true;
  }
  function route() {
    const slug = new URL(location.href).searchParams.get("pkPage");
    if (current) { dispose(); current.remove(); current = null; }
    $("main").hidden = false;
    if (!pages.has(slug)) return;
    $("main").hidden = true;
    current = el($("main").parentNode, "article");
    current.style.cssText = "margin:4%;padding:24px";
    el(current,"h1",pages.get(slug));
    button(current,"Back to records",()=>navigate(null));
    mount("page:" + slug, el(current,"div"), {role, api, navigate});
  }
  function navigate(slug) {
    const url = new URL(location.href);
    if (slug) url.searchParams.set("pkPage",slug);
    else url.searchParams.delete("pkPage");
    history.pushState(null,"",url);
    route();
  }
  function register(key, fn) {
    if (slots.has(key) || typeof fn !== "function") throw Error("Invalid extension " + key);
    slots.set(key, fn);
  }
  function nav() {
    for (const [slug,label] of pages) button($("nav"),label,()=>navigate(slug));
  }
  function invoke(action, record) {
    const key = "action:" + action.callback;
    if (!slots.has(key)) return record ? batch([record],action) : resourceAction(action);
    start(action.label);
    const target = el(form,"div");
    const payload = {};
    mount(key,target,{record,role,payload});
    show("Run",async ()=>{
      if (busy) return;
      busy=true;
      try {
        Object.assign(payload,Object.fromEntries(new FormData(form)));
        await api("POST",record ? {...payload,id:record.id} : {payload},
          resource().name + "/actions/" + action.callback + (record ? "" : "/resource"));
        dialog.close();
        await load();
      } catch(error) { $("dialog [role=alert]").textContent=error.message; }
      finally { busy=false; }
    });
  }
  dialog.addEventListener("close",()=>{ if(!current) dispose(); });
  addEventListener("popstate",route);
  addEventListener("DOMContentLoaded",()=>{if(resources.length){render();route();}},{once:true});
  window.PanelKitV1 = Object.freeze({
    page(slug,label,fn) {
      if (!/^[a-z][a-z0-9-]*$/.test(slug)) throw Error("Invalid page slug");
      register("page:"+slug,fn);
      pages.set(slug,label);
    },
    field:(name,fn)=>register("field:"+name,fn),
    action:(name,fn)=>register("action:"+name,fn),
    override(name,fn) {
      if (!["toolbar","details","rowActions"].includes(name)) throw Error("Unknown slot");
      register(name,fn);
    },
    react:(React,createRoot,Component)=>(target,props)=>{
      const root=createRoot(target);
      root.render(React.createElement(Component,props));
      return ()=>root.unmount();
    },
    navigate
  });
  return {nav,route,navigate,invoke,mount,dispose,has:key=>slots.has(key)};
})();
