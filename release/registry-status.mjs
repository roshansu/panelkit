import {readFileSync} from 'node:fs'
const {version:v,name}=JSON.parse(readFileSync(new URL('../sdk/javascript/package.json',import.meta.url)))
if(!/^\d+\.\d+\.\d+$/.test(v))throw Error('Invalid release version')
const checks={
 npm:['https://registry.npmjs.org/'+encodeURIComponent(name)+'/'+v,async r=>{
 const x=await r.json();return x.name===name&&x.version===v}],
 central:[`https://repo.maven.apache.org/maven2/io/github/roshansu/panelkit-spring/${v}/panelkit-spring-${v}.pom`,async r=>{
 const xml=await r.text();return ['<groupId>io.github.roshansu</groupId>','<artifactId>panelkit-spring</artifactId>',`<version>${v}</version>`].every(s=>xml.includes(s))}],
 nuget:['https://api.nuget.org/v3-flatcontainer/panelkit/index.json',async r=>(await r.json()).versions.includes(v)]
}
const selected=process.argv[2]
if(selected&&!Object.hasOwn(checks,selected))throw Error('Expected npm, central or nuget')
await Promise.all((selected?[selected]:Object.keys(checks)).map(async id=>{
 const [url,match]=checks[id]
 try{
 const res=await fetch(url,{signal:AbortSignal.timeout(15000),redirect:'error'})
 if(res.status!==404&&!res.ok)throw Error('HTTP '+res.status)
 const found=res.ok&&await match(res)
 console.log(id,v,found?'listed':'not confirmed',url)
 if(!found)process.exitCode ||= 1
 }catch(e){console.error(id,v,'unknown',e.cause?.code||e.message);process.exitCode=2}
}))
