import "reflect-metadata";
import {NestFactory} from "@nestjs/core";
import {Module} from "@nestjs/common";
import Fastify from "fastify";
import bridge from "@fastify/express";
import express from "express";
import assert from "node:assert/strict";
import {mountAdmin,fastifyAdmin} from "../../sdk/javascript/integrations.mjs";
import {panelKit} from "../../sdk/javascript/express.mjs";
import {Field,Panel,Resource} from "../../sdk/javascript/index.mjs";
import {readFileSync} from "node:fs";
const https={key:readFileSync(process.env.TEST_KEY),cert:readFileSync(process.env.TEST_CERT)};
import {get} from "node:https";
class App {}
Module({})(App);
for(const framework of ["nest","fastify"]){
 const nest=framework==="nest";
 const app=nest?await NestFactory.create(App,{httpsOptions:https,logger:false,bodyParser:false}):Fastify({https});
 const outer=express();
 const mount={router:outer};
 if(nest)mountAdmin(app,mount);
 else await fastifyAdmin(app,mount,bridge);
 try{
   if(nest)await app.listen(0,"127.0.0.1");
   else await app.listen({port:0,host:"127.0.0.1"});
   const port=(nest?app.getHttpServer():app.server).address().port;
   const origin="https://127.0.0.1:"+port;
   const panel=Panel.make("postgres").resources(Resource.make("Orders").form(Field.make("Status")));
   outer.use(panelKit({panel,origin,identity:()=>({role:"viewer",id:"test"}),handle:()=>[{id:"1",values:["Paid"]}]}).router);
   const result=await new Promise((resolve,reject)=>get(origin+"/admin/api/Orders",{ca:https.cert},res=>{
     let body="";res.on("data",b=>body+=b);res.on("end",()=>resolve([res.statusCode,body]));
   }).on("error",reject));
   assert.equal(result[0],200);assert.equal(JSON.parse(result[1])[0].values[0],"Paid");
   console.log(framework,"HTTPS list passed");
 }finally{await app.close();}
}
