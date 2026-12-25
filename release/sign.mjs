// Run from panelkit after building dist. Keep the release signing key outside the repository.
import {readFileSync,writeFileSync} from 'node:fs'
import {createHash,createPrivateKey,createPublicKey,sign} from 'node:crypto'
const version=process.argv[2]
if(!/^\d+\.\d+\.\d+$/.test(version))throw Error('Pass release version e.g. 0.6.0')
const key=createPrivateKey(readFileSync(process.env.PANELKIT_SIGNING_KEY))
if(key.asymmetricKeyType!=='ed25519')throw Error('Expected Ed25519 private key')
const binaries={}
for(const os of ['windows','darwin','linux'])for(const cpu of ['amd64','arm64']){
 const platform=os+'-'+cpu
 const bytes=readFileSync('dist/'+platform+'/panelkit'+(os==='windows'?'.exe':''))
 binaries[platform]=createHash('sha256').update(bytes).digest('hex')
}
const manifest=Buffer.from(JSON.stringify({version,binaries}))
writeFileSync('dist/release.json',manifest)
writeFileSync('dist/release.sig',sign(null,manifest,key))
const registry=readFileSync("registry.json")
writeFileSync("dist/registry.json",registry)
writeFileSync("dist/registry.sig",sign(null,registry,key))
const publicKey=Buffer.from(createPublicKey(key).export({format:"jwk"}).x,"base64url").toString("base64")
writeFileSync("dist/panelkit-channel.json",JSON.stringify({base:process.env.PANELKIT_RELEASES||"https://raw.githubusercontent.com/roshansu/panelkit/channel",key:publicKey,auto:true}))
console.log('Public key:',Buffer.from(createPublicKey(key).export({format:'jwk'}).x,'base64url').toString('base64'))
