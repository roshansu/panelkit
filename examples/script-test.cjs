const {chromium}=require("playwright-core");
const {pathToFileURL}=require("url");
const assert=require("node:assert/strict");
(async()=>{
 const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL || "msedge",headless:true});
 try{
  const p=await browser.newPage();
  p.setDefaultTimeout(9000);
  p.on("pageerror",e=>console.error(e.message));
  await p.goto(process.env.STUDIO_URL || pathToFileURL("dist/v11/studio.html").href);
  await p.waitForFunction(()=>!busy);
  const types=await p.evaluate(()=>invokePlugin({script:"()=>[typeof fetch,typeof document,typeof process,typeof Worker,typeof globalThis.postMessage]"},{}));
  assert.deepEqual(types,Array(5).fill("undefined"));
  await assert.rejects(p.evaluate(()=>invokePlugin({script:"()=>{for(;;){}}"},{})),/could not complete/);
  await p.click("#market");
  await p.locator("dialog input[type=file]").setInputFiles("examples/customer-tools.json");
  const card=p.locator(".market article").filter({hasText:"Customer tools"});
  p.once("dialog",d=>d.accept());
  await card.getByText("Install",{exact:true}).click();
  await card.getByText("Use widgets").click();
  await p.locator("article.part").filter({hasText:"Distribution"}).getByText("+ Add widget").click();
  await p.getByRole("button",{name:"Apply",exact:true}).click();
  await p.locator("#insights").getByText("Unique values").waitFor();
  await assert.rejects(p.evaluate(()=>validatePlugins({values:["Test","invalid@example.invalid","A","B"]})),/valid customer email/);
  if(!process.env.STUDIO_URL){
    await p.getByRole("button",{name:"Normalize name"}).first().click();
    await p.locator("dialog[open]").getByText("Edit record").waitFor();
    const name=await p.locator("dialog input").first().inputValue();
    assert.equal(name,name.toUpperCase());
    assert(name.length>0);
    await p.keyboard.press("Escape");
  }
  await p.click("#market");
  await card.getByText("Uninstall").click();
  await p.locator("#insights").getByText("Plugin unavailable").waitFor();
  console.log("QuickJS isolation, timeout, import, widget, validation and uninstall passed");
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
