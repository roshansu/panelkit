import { chromium } from "playwright-core";
import { build, transform } from "esbuild";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { catalog } from "./catalog.mjs";
const base = process.argv[2] || "http://127.0.0.1:8328/";
const browser = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || "msedge",
});
try {
  const context = await browser.newContext({
    viewport: { width: 1400, height: 900 },
    permissions: ["clipboard-read", "clipboard-write"],
  });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => (console.error(e),errors.push(e.message)));
  page.setDefaultTimeout(12000);
  const loc = (s) => page.locator(s);
  const frame = page.frameLocator("#canvas");
  const inside = (s) => frame.locator(s);
  const source = () => loc("#jsx").textContent();
  await page.goto(base + "components.html");
  await inside("[data-panelkit]").waitFor();
  const names = await loc("#entries a").allTextContents();
  assert.deepEqual([...names].sort(), catalog.map(c=>c.name).sort());
  const examples = {};
  async function visit(name) {
    await page.evaluate((n) => (location.hash = n), name);
    await page.waitForFunction(
      (n) => document.querySelector("h1").textContent === n,
      name,
    );
    await inside(".pk").waitFor().catch(error=>{throw new Error(name,{cause:error})});
  }
  for (const width of [1400, 360]) {
    await page.setViewportSize({ width, height: 850 });
    for (const name of names) {
      await visit(name);
      await page.evaluate(
        () =>
          new Promise((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
          ),
      );
      if (
        !(await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ))
      )
        errors.push(name + " page overflow " + width);
      const size = await inside("body").evaluate((el) => [
        el.scrollWidth,
        el.clientWidth,
        el.innerText.slice(0, 24),
      ]);
      if (size[0] > size[1] + 1)
        errors.push(name + " preview overflow " + size);
      if (name === "Table")
        assert(
          await inside(".scroll").evaluate(
            (el) => el.scrollWidth <= el.clientWidth,
          ),
          "table fits at " + width,
        );
      const initial = await source();
      assert(initial.includes("UI." + name), name);
      if (width === 1400) {
        const field = loc("#fields input,#fields select").first();
        const type = await field.evaluate((e) => e.type);
        if (type === "checkbox") await field.click();
        else if (type === "select-one") await field.selectOption({ index: 1 });
        else await field.fill('Blue "lake" <sample> $&');
        assert.notEqual(await source(), initial, name);
        await loc("#fields [name=theme]").selectOption("dark");
        await inside(".pk.dark").waitFor();
        await loc("#copy").click();
        const copied = (
          await page.evaluate(() => navigator.clipboard.readText())
        ).replaceAll("\r\n", "\n");
        assert.equal(copied, await source(), name);
        await transform(copied, { loader: "jsx" });
        examples[name] = copied;
        await loc("#reset").click();
        assert.equal(await source(), initial);
        await inside(".pk:not(.dark)").waitFor();
      }
    }
    console.log(names.length + " previews checked at " + width + "px");
  }
  assert.deepEqual(errors, []);
  await page.setViewportSize({ width: 1400, height: 920 });
  await visit("Table");
  await inside("input[type=search]").fill("Trail");
  assert.equal(await inside("tbody tr").count(), 1);
  await loc("#fields [name=pageSize]").selectOption("2");
  await inside("tbody tr:nth-child(2)").waitFor();
  assert.equal(await inside("tbody tr").count(), 2);
  await loc("#device").click();
  assert((await loc("#canvas").boundingBox()).width <= 375);
  await inside(".pk-stacked .pk-cell-label").first().waitFor();
  await loc("#fields [name=stacked]").uncheck();
  await inside(".pk-stacked").waitFor({ state: "detached" });
  await loc("#fields [name=stacked]").check();
  await loc("#expand").click();
  assert(!(await loc("#controls").isVisible()));
  await loc("#expand").click();
  await loc("#copyInstall").click();
  assert.equal(
    await page.evaluate(() => navigator.clipboard.readText()),
    "npm install --install-links ./panelkit/sdk/react",
  );
  const downloaded = page.waitForEvent("download");
  await loc("#save").click();
  const file = await downloaded;
  assert.equal(file.suggestedFilename(), "App.jsx");
  assert.equal(await readFile(await file.path(), "utf8"), await source());
  await loc("#find").fill("formbuilder");
  await loc("#find").press("Enter");
  await inside('button:has-text("Add field")').click();
  assert.equal(await inside('[aria-label="Field label"]').count(), 3);
  await visit("Drawer");
  await inside("button").first().click();
  await inside("dialog[open] .pk-form-actions").waitFor();
  await page.keyboard.press("Escape");
  await inside("dialog").waitFor({ state: "hidden" });
  await visit("Calendar");
  await inside('button[aria-label="2028-02-29"]').click();
  assert.equal(await inside("output").innerText(), "Selected: 2028-02-29");
  await visit("useResource");
  await inside('p:has-text("Trail mug")').waitFor();
  await page.goto(base);
  await loc("#search").click();
  await loc("#query").fill("kanban");
  await loc('#matches a[href$="#Kanban"]').click();
  await inside(".pk-board").waitFor();
  assert.deepEqual(errors, []);
  console.log(
    "Search, navigation, copy, reset, download, viewport and interaction checks passed",
  );
  // Mount the customized, copied source independently of the documentation UI.
  const bundle = await build({
    stdin: {
      contents:
        'import React from "react";import {createRoot} from "react-dom/client";' +
        names.map((n) => "import " + n + ' from "demo:' + n + '";').join("") +
        "const components={" +
        names.join(",") +
        '};const root=createRoot(document.getElementById("app"));window.mount=name=>root.render(React.createElement(components[name]))',
      loader: "jsx",
      resolveDir: process.cwd(),
    },
    plugins: [
      {
        name: "samples",
        setup(api) {
          api.onResolve({ filter: /^demo:/ }, (args) => ({
            path: args.path.slice(5),
            namespace: "example",
          }));
          api.onLoad({ filter: /.*/, namespace: "example" }, (args) => ({
            contents: examples[args.path],
            resolveDir: process.cwd(),
            loader: "jsx",
          }));
        },
      },
    ],
    jsx: "automatic",
    bundle: true,
    outdir: "out",
    write: false,
  });
  await page.goto("about:blank");
  await page.setContent('<div id="app"></div>');
  for (const file of bundle.outputFiles)
    if (file.path.endsWith(".css"))
      await page.addStyleTag({ content: file.text });
    else await page.addScriptTag({ content: file.text });
  for (const name of names) {
    await page.evaluate((n) => window.mount(n), name);
    await loc("#app .pk.dark").waitFor();
    await page.evaluate(
      () =>
        new Promise((r) =>
          requestAnimationFrame(() => requestAnimationFrame(() => r())),
        ),
    );
  }
  assert.deepEqual(errors, []);
  console.log(
    names.length + " copied examples compiled and rendered independently",
  );
} finally {
  await browser.close();
}
