const {chromium}=require("playwright-core")
const assert=require("node:assert/strict")
;(async()=>{
 const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||"msedge"})
 try{
 const page=await browser.newPage({viewport:{width:360,height:740}})
 await page.goto(require("url").pathToFileURL("setup.html").href)
 assert.equal(await page.locator("section").count(),6)
 await page.locator("input").first().check()
 await page.reload()
 assert.match(await page.locator("output").innerText(),/^1 of /)
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 }finally{await browser.close()}
})()
