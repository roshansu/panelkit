// Install after authentication and before the application's fallback routes.
export function mountAdmin(app,host,path="/admin"){
  if(typeof app.use!=="function"||typeof host.router!=="function")throw Error("Express-compatible middleware required");
  app.use(path,host.router);
  return app;
}
export async function fastifyAdmin(app,host,expressPlugin,path="/admin"){
  await app.register(expressPlugin);
  return mountAdmin(app,host,path);
}
export function pluginRegistry(host,grants=[]){
  const installed=new Map();
  const allowed=new Set(grants);
  return {
    async install(plugin,settings={}){
      const {name,version,apiVersion,permissions=[]}=plugin;
      if(apiVersion!==1||!Number.isSafeInteger(version)||version<1||!/^[A-Za-z][A-Za-z0-9]{0,47}$/.test(name)||installed.has(name))throw Error("Unsupported plugin");
      if(!permissions.every(p=>allowed.has(p)))throw Error("Permission denied");
      const config=Object.freeze(structuredClone(settings));
      await plugin.validate?.(config);
      const actions=await plugin.actions(config);
      if(actions.some(a=>!permissions.includes("action:"+a.resource)))throw Error("Undeclared resource");
      const remove=host.install({name,actions});
      try{await plugin.start?.(config);}catch(error){remove();throw error;}
      installed.set(name,{plugin,config,remove});
    },
    async remove(name){
      const item=installed.get(name);
      if(!item)return;
      item.remove();installed.delete(name);
      await item.plugin.stop?.(item.config);
    },
    async upgrade(plugin){
      const old=installed.get(plugin.name);
      if(!old||plugin.version<=old.plugin.version)throw Error("Expected newer plugin");
      const settings=await plugin.migrate?.(structuredClone(old.config),old.plugin.version)??old.config;
      await this.remove(plugin.name);
      try{await this.install(plugin,settings);}
      catch(error){await this.install(old.plugin,old.config);throw error;}
    }
  };
}
export function pluginHarness(grants){
  const actions=new Map();
  const registry=pluginRegistry({install({name,actions:list}){
    actions.set(name,list);return ()=>actions.delete(name);
  }},grants);
  return {registry,actions};
}
