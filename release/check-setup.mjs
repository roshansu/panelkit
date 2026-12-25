// Offline with --example. The live check uses the authenticated GitHub CLI.
import {execFileSync} from "node:child_process";
const targets={
 "platform-signing":{
  azure:["AZURE_CLIENT_ID","AZURE_TENANT_ID","AZURE_SUBSCRIPTION_ID","var:AZURE_SIGNING_ENDPOINT","var:AZURE_SIGNING_ACCOUNT","var:AZURE_CERTIFICATE_PROFILE"],
  pfx:["WINDOWS_PFX_BASE64","WINDOWS_PFX_PASSWORD"],
  apple:["APPLE_P12_BASE64","APPLE_P12_PASSWORD","APPLE_SIGN_IDENTITY","APPLE_API_KEY_BASE64","APPLE_KEY_ID","APPLE_ISSUER_ID"]
 },
 "sdk-publishing":{
  npm:["NPM_TOKEN"],
  central:["CENTRAL_USER","CENTRAL_TOKEN","MAVEN_GPG_PRIVATE_KEY","MAVEN_GPG_PASSPHRASE"],
  nuget:["NUGET_API_KEY"],
  "nuget-oidc":["var:NUGET_USER"]
 }
};
const example=process.argv.includes("--example");
const repo="roshansu/panelkit";
function names(route,key){
 const lines=execFileSync("gh",["api","--paginate","repos/"+repo+"/"+route,"--jq","."+key+"[].name"],{encoding:"utf8",stdio:["ignore","pipe","ignore"]});
 return lines.trim().split(/\r?\n/).filter(Boolean);
}
try{
 const environments=example?[]:names("environments","environments");
 for(const [environment,sets] of Object.entries(targets)){
  const exists=environments.includes(environment);
  const prefix="environments/"+environment+"/";
  const available=new Set(exists?[...names(prefix+"secrets","secrets"),...names(prefix+"variables","variables").map(k=>"var:"+k)]:[]);
  console.log(environment,exists?"configured":example?"required names":"missing environment");
  for(const [target,keys] of Object.entries(sets)){
   const missing=keys.filter(k=>!available.has(k));
   console.log(" ",target,missing.length?missing.join(", "):"names present");
  }
 }
 console.log("Credential validity, namespace ownership and external OIDC policies require separate verification.");
}catch{
 console.error("Cannot read environment metadata. Sign in with gh and verify repository settings access, or use --example.");
 process.exitCode=1;
}
