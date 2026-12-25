import {readFileSync} from "node:fs";
import {createHash, createPublicKey, verify} from "node:crypto";

const key=createPublicKey({format:"jwk",key:{
  kty:"OKP", crv:"Ed25519", x:"BDsOUwvqeUCDb--dUWb523s98jGs3C8ivsN63fB4PNk"
}});
const manifest=readFileSync("channel/release.json");
if(!verify(null,manifest,key,readFileSync("channel/release.sig")))throw Error("Invalid release signature");
const {version,binaries}=JSON.parse(manifest);
if(version!==process.argv[2])throw Error("Unexpected channel version");
for(const name of ["windows","darwin"]){
  for(const cpu of ["amd64","arm64"]){
    const id=name+"-"+cpu;
    const bytes=readFileSync("channel/"+id+"/panelkit"+(name==="windows"?".exe":""));
    if(createHash("sha256").update(bytes).digest("hex")!==binaries[id])throw Error("Invalid digest "+id);
    console.log("Verified",id,version);
  }
}
