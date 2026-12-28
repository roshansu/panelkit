const { chromium } = require("playwright-core")
const assert = require("node:assert/strict")
const { pathToFileURL } = require("node:url")
;(async () => {
 const browser = await chromium.launch({channel:process.env.BROWSER_CHANNEL || "msedge"})
 try {
  const errors=[]
  const page = await browser.newPage({viewport:{width:1400,height:950}})
  page.setDefaultTimeout(7000)
  page.on("pageerror",e=>errors.push(e.message))
  const url = process.argv[2] || pathToFileURL("docs/index.html").href
  await page.goto(url)
  await page.waitForSelector("h1")
  await page.evaluate(()=>document.fonts.ready)
  if(process.env.DOCS_SCREENSHOT)await page.screenshot({path:process.env.DOCS_SCREENSHOT})
  for(const [lang,name] of [["Java","App.java"],[".NET","Program.cs"],["JavaScript","app.mjs"]]){
    await page.locator(".langs a").filter({hasText:new RegExp(lang+"$")}).click()
    await page.waitForSelector('a[download][href="'+({"Java":"java",".NET":"dotnet","JavaScript":"javascript"})[lang]+'.zip"]')
    assert((await page.locator("main").innerText()).includes(name))
    assert((await page.locator("main").innerText()).includes("2.3.0"))
  }
  await page.keyboard.press("Control+k")
  await page.fill("#query","relationships")
  await page.keyboard.press("Enter")
  await page.waitForSelector("h1:text('Relationships')")
  await page.click("#theme")
  assert(await page.locator("html.dark").count())
  await page.setViewportSize({width:360,height:740})
  for(const href of await page.locator("nav a[href^='#']").evaluateAll(as=>as.map(a=>a.href))){
    await page.goto(href)
    await page.waitForFunction(()=>document.querySelector('nav [aria-current]').href===location.href)
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),href)
  }
  for (const [language,app] of [["java","spring"],["javascript","express"],["dotnet","aspnet"]]) {
    await page.goto(url.split("#")[0]+"#connected/"+language)
    await page.waitForSelector('main a[download][href="'+app+'-connected.zip"]')
    assert((await page.locator("main").innerText()).includes("2.3.0"))
    for (const db of ["postgres","mysql","sqlserver","mongodb"]) {
      await page.goto(url+"#deployment/"+language+"/"+db)
      await page.waitForSelector('a[download][href="'+app+'-production.zip"]')
      await page.waitForSelector('.dbselect [aria-current][href$="/'+db+'"]')
      const content=await page.locator("main").innerText()
      assert(content.includes("ENGINE="+db))
      assert(content.includes("migrations/"+db+"/001_orders"))
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
    }
  }
  await page.click("#menu")
  await page.click("nav a[href^='#example']")
  await page.waitForSelector('a.primary')
  await page.goto(new URL("demo.html?v=1.3",url).href)
  await page.getByText("Invoices",{exact:true}).first().waitFor()
  await page.setViewportSize({width:1280,height:800})
  await page.getByText("Invoices",{exact:true}).first().click()
  const first=page.locator("table tr:has(td)").first()
  await first.getByText("Draft",{exact:true}).waitFor()
  page.on("dialog",d=>d.accept())
  await first.getByText("Mark paid",{exact:true}).click()
  await first.getByText("Paid",{exact:true}).waitFor()
  assert.deepEqual(errors,[])
 }finally{await browser.close()}
})()
