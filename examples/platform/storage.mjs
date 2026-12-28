import S3rver from "s3rver";
import * as aws from "@aws-sdk/client-s3";
import {mkdtemp,rm} from "node:fs/promises";
import {tmpdir} from "node:os";
import {join} from "node:path";
import assert from "node:assert/strict";
import {objectStorage} from "../../sdk/javascript/operations.mjs";
const directory=await mkdtemp(join(tmpdir(),"panelkit-s3-"));
const server=new S3rver({port:0,address:"127.0.0.1",silent:true,directory});
const {port}=await server.run();
const client=new aws.S3Client({endpoint:"http://127.0.0.1:"+port,region:"us-east-1",forcePathStyle:true,
  requestChecksumCalculation:"WHEN_REQUIRED",responseChecksumValidation:"WHEN_REQUIRED",
  credentials:{accessKeyId:"S3RVER",secretAccessKey:"S3RVER"}});
try{
  const bucket="panelkit-fixture";
  await client.send(new aws.CreateBucketCommand({Bucket:bucket}));
  const store=objectStorage({...aws,client,bucket});
  const id=await store.put(Buffer.from("PanelKit"));
  assert.equal(await (await store.get(id)).transformToString(),"PanelKit");
  await store.remove(id);
  await assert.rejects(store.get(id),error=>error.$metadata.httpStatusCode===404);
  console.log("S3-compatible loopback upload, download and removal passed");
}finally{
  client.destroy();
  await server.close();
  await rm(directory,{recursive:true});
}
