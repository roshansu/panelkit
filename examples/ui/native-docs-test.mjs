import { chromium } from "playwright-core";
import { unzipSync, strFromU8 } from "fflate";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import assert from "node:assert/strict";
import { catalog } from "./catalog.mjs";
import { nativeSource, tree, javaFile } from "./native-code.mjs";
import { sample } from "./generate-hosts.mjs";
const base = process.argv[2] || "http://127.0.0.1:8329/";
const b = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || "msedge",
});
try {
  const page = await b.newPage({
    permissions: ["clipboard-read", "clipboard-write"],
  });
  page.setDefaultTimeout(12000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const loc = (s) => page.locator(s),
    inside = (s) => page.frameLocator("#canvas").locator(s);
  await page.goto(base + "components.html");
  for (const lang of ["java", "dotnet"]) {
    await page.setViewportSize({ width: 1366, height: 920 });
    await loc("[data-lang=" + lang + "]").click();
    for (const c of catalog) {
      await page.evaluate(
        (route) => (location.hash = route),
        c.name + "/" + lang,
      );
      await page.waitForFunction(
        (name) => document.querySelector("h1").textContent === name,
        c.name,
      );
      await inside(".pk.native").waitFor();
      const expected = nativeSource(lang, sample(c));
      assert.equal(
        (await loc("#jsx").textContent()) === expected,
        true,
        c.name + " source",
      );
      await loc("#copy").click();
      const copied = (
        await page.evaluate(() => navigator.clipboard.readText())
      ).replaceAll("\r\n", "\n");
      assert.equal(copied === expected, true, c.name + " clipboard");
      await loc("#fields [name=theme]").selectOption("dark");
      await inside(".native.dark").waitFor();
      assert((await loc("#jsx").textContent()).includes('"dark"'));
      await loc("#reset").click();
      await inside(".native:not(.dark)").waitFor();
    }
    await loc("#find").fill("Table");
    await loc('#entries a[href="#Table/' + lang + '"]').click();
    await inside("tbody").waitFor();
    await inside("th button").first().click();
    await loc("#fields [name=pageSize]").selectOption("2");
    await inside("tbody tr:nth-child(3)").waitFor({ state: "detached" });
    assert.equal(await inside("tbody tr").count(), 2);
    const wait = page.waitForEvent("download");
    await loc("#bundle").click();
    const archive = unzipSync(await readFile(await (await wait).path()));
    const file = lang === "java" ? javaFile : "Program.cs";
    assert.equal(strFromU8(archive[file]), await loc("#jsx").textContent());
    assert(
      Object.hasOwn(archive, lang === "java" ? "pom.xml" : "Playground.csproj"),
    );
    if (process.env.PK_STARTERS) {
      for (const [name, bytes] of Object.entries(archive)) {
        assert(
          [
            "pom.xml",
            javaFile,
            "src/main/resources/application.properties",
            "Program.cs",
            "Playground.csproj",
          ].includes(name),
        );
        const path = process.env.PK_STARTERS + "/" + lang + "/" + name;
        await mkdir(path.substring(0, path.lastIndexOf("/")), {
          recursive: true,
        });
        await writeFile(path, bytes);
      }
    }
    await page.setViewportSize({ width: 360, height: 800 });
    for (const c of catalog) {
      await page.evaluate(
        (route) => (location.hash = route),
        c.name + "/" + lang,
      );
      await page.waitForFunction(
        (name) => document.querySelector("h1").textContent === name,
        c.name,
      );
      await page.evaluate(
        () =>
          new Promise((r) =>
            requestAnimationFrame(() => requestAnimationFrame(r)),
          ),
      );
      const w = await inside("body").evaluate(
        (el) => el.scrollWidth - el.clientWidth,
      );
      if (
        w > 1 ||
        !(await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ))
      )
        errors.push(lang + " " + c.name + " overflow " + w);
    }
    console.log(
      lang,
      catalog.length,
      "native examples checked, including copy, themes, download and mobile width",
    );
  }
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
