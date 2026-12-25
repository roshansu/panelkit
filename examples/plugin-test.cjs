const {chromium}=require("playwright-core"),{pathToFileURL}=require("url"),assert=require("node:assert/strict");
(async()=>{
 const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL || "msedge",headless:true});
 try{
 const p=await browser.newPage();p.setDefaultTimeout(9000);
 p.on("pageerror",e=>console.error(e.message));
 await p.goto(pathToFileURL("dist/v11/studio.html").href);
 await p.click("#market");
 const input=p.locator("dialog input[type=file]");
 await input.setInputFiles("examples/squares.json");
 const card=p.locator(".market article").filter({hasText:"Sum of squares"});
 p.once("dialog",dialog=>dialog.dismiss());
 await card.getByText("Install",{exact:true}).click();
 p.once("dialog",dialog=>dialog.accept());
 await card.getByText("Install",{exact:true}).click();
 await card.getByText("Use widgets").click();
 await p.locator("article.part").filter({hasText:"Sum of squares"}).getByText("+ Add widget").click();
 await p.getByRole("button",{name:"Apply",exact:true}).click();
 await p.locator("#insights article").filter({hasText:"Sum of squares"}).locator("h2").filter({hasText:/[0-9]/}).waitFor();
 assert.equal(await p.evaluate(()=>calculateReducer(profile.installed.square_sum.wasm,[3,4])),25);
 const loop=Buffer.from("0061736d0100000001070160027c7c017c03020100070801047374657000000a0b01090003400c000b20000b","hex");
 assert(WebAssembly.validate(loop));
 await assert.rejects(p.evaluate(code=>calculateReducer(code,[1]),loop.toString("base64")),/timed-out/);
 await p.click("#market");
 await card.getByText("Uninstall").click();
 await p.locator("#insights").getByText("Plugin unavailable").waitFor();
 console.log("Consent, dashboard execution, timeout, uninstall passed");
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
