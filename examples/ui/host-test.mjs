import { chromium } from "playwright-core";
import { catalog } from "./catalog.mjs";
import { sample } from "./generate-hosts.mjs";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || "msedge",
});
try {
  for (const port of [8361, 8362]) {
    const p = await browser.newPage({ viewport: { width: 1100, height: 800 } });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.text().includes("Content Security Policy"))
        errors.push(m.text().slice(0, 120));
    });
    p.setDefaultTimeout(6000);
    const url = "http://127.0.0.1:" + port + "/";
    const loc = (s) => p.locator(s);
    const click = (name) =>
      p.getByRole("button", { name, exact: true }).click();
    for (const c of catalog) {
      const r = await p.goto(url + c.name);
      assert.equal(r.status(), 200);
      assert.equal(r.headers()["cache-control"], "no-store");
      const data = await loc("#ui").getAttribute("data-ui");
      assert.deepEqual(
        JSON.parse(Buffer.from(data, "base64")),
        sample(c),
        c.name,
      );
      await loc("[data-panelkit]").waitFor();
      assert.deepEqual(errors, []);
      switch (c.name) {
        case "Table":
          await loc("th button").first().click();
          await loc("th button").first().click();
          assert.match(await loc("tbody tr").first().innerText(), /Trail mug/);
          await loc("input[type=search]").fill("Trail");
          assert.equal(await loc("tbody tr").count(), 1);
          await p.getByLabel("Select page").check();
          await click("Select (1)");
          await loc("output").filter({ hasText: "1 selected" }).waitFor();
          break;
        case "Pagination":
          await click("Next");
          await p.getByText("Canvas tote").waitFor();
          break;
        case "VirtualList":
          assert((await loc("[role=listitem]").count()) < 40);
          break;
        case "Chart":
          await click("Compare");
          await loc(".plot").press("ArrowRight");
          await loc(".tooltip").waitFor();
          break;
        case "DonutChart":
          await loc(".legend button").first().click();
          await p.getByText("Delivered · 84").waitFor();
          break;
        case "Form":
          await click("Save product");
          await p.getByText("Submitted").waitFor();
          break;
        case "Select":
          await loc("select").selectOption("Draft");
          break;
        case "TextInput":
        case "TextArea":
          await loc("input,textarea").first().fill("demo@example.org");
          break;
        case "FileUpload":
          await loc("input").setInputFiles({
            name: "sample.txt",
            mimeType: "text/plain",
            buffer: Buffer.from("test"),
          });
          await p.getByText("sample.txt").waitFor();
          break;
        case "Repeater":
          await click("Add size");
          assert.equal(await loc("input").count(), 3);
          break;
        case "RichTextEditor":
          await loc("textarea").selectText();
          await click("Bold");
          assert((await loc("textarea").inputValue()).startsWith("**"));
          break;
        case "FormBuilder":
          await click("Add field");
          assert.equal(await p.getByLabel("Field label").count(), 3);
          break;
        case "SchemaFields":
          await loc("input").fill("Trial");
          await click("Read values");
          await p.getByText("Submitted").waitFor();
          break;
        case "AdminPanel":
          await click("Orders");
          await p.getByText("240").waitFor();
          break;
        case "Sidebar":
          await click("Orders");
          await loc("button.selected").filter({ hasText: "Orders" }).waitFor();
          break;
        case "Tabs":
          await p.getByRole("tab", { name: "Inventory" }).click();
          await p.getByText("42 units available").waitFor();
          break;
        case "Button":
        case "Navbar":
          await loc("button").first().click();
          await loc("button").filter({ hasText: "· 1" }).waitFor();
          break;
        case "Alert":
          await click("Dismiss");
          await click("Show alert");
          break;
        case "Notification":
          await click("Show notification");
          await click("Dismiss");
          break;
        case "Drawer":
        case "Modal":
          await loc("button").first().click();
          await loc("dialog").waitFor();
          await p.keyboard.press("Escape");
          await loc("dialog").waitFor({ state: "hidden" });
          break;
        case "Confirmation":
          await click("Archive product");
          await click("Archive");
          await p.getByText("Confirmed").waitFor();
          break;
        case "Calendar":
          await click("2028-02-29");
          await p.getByText("2028-02-29").waitFor();
          break;
        case "Kanban":
          await loc(".pk-board article")
            .first()
            .dragTo(loc(".pk-board section").nth(1), {
              sourcePosition: { x: 8, y: 8 },
            });
          await loc(".pk-board section").nth(1).locator("article").waitFor();
          break;
        case "MediaManager":
          await loc("img").click();
          await click("Remove Sample artwork");
          assert.equal(await loc("img").count(), 0);
          break;
        case "useResource":
          await loc("output").filter({ hasText: "Trail mug" }).waitFor();
          break;
      }
      assert.deepEqual(errors, [], c.name);
    }
    console.log(
      port,
      catalog.length,
      "hosted components and interactions passed",
    );
    await p.close();
  }
} finally {
  await browser.close();
}
