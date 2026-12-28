export function resilientProvider(provider,{retries=1,delay=150}={}){
  if(!Number.isInteger(retries)||retries<0||retries>5)throw Error("Invalid retry limit");
  const active=new Map();
  async function latest(key,resource,query={}){
    active.get(key)?.abort();
    const task=new AbortController();
    active.set(key,task);
    const signal=query.signal?AbortSignal.any([query.signal,task.signal]):task.signal;
    try{
      for(let i=0;;i++){
        signal.throwIfAborted();
        try{
          const data=await provider.list(resource,{...query,signal});
          signal.throwIfAborted();
          return data;
        }catch(error){
          signal.throwIfAborted();
          if(i>=retries||![429,502,503,504].includes(error.status))throw error;
          await new Promise((resolve,reject)=>{
            const cancel=()=>{clearTimeout(timer);reject(signal.reason);};
            const timer=setTimeout(()=>{signal.removeEventListener("abort",cancel);resolve();},delay*2**i);
            signal.addEventListener("abort",cancel,{once:true});
          });
        }
      }
    }finally{if(active.get(key)===task)active.delete(key);}
  }
  const pending=new Set();
  return {...provider,latest,cancel:key=>active.get(key)?.abort(),
    async optimistic(key,apply,commit){
      if(pending.has(key))throw Error("Mutation in progress");
      pending.add(key);
      try{
        const rollback=apply();
        try{return await commit();}catch(error){rollback();throw error;}
      }finally{pending.delete(key);}
    }
  };
}
export function connectInvalidation(cache,channel){
  const listener=event=>{
    if(typeof event.data?.resource==="string")cache.invalidate(event.data.resource);
  };
  channel.addEventListener("message",listener);
  return {
    invalidate(resource){cache.invalidate(resource);channel.postMessage({resource});},
    close(){channel.removeEventListener("message",listener);}
  };
}
