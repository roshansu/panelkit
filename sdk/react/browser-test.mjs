import { chromium } from "playwright-core";
import { build } from "esbuild";
import assert from "node:assert/strict";
const bundle = await build({
  entryPoints: ["gallery.jsx"],
  bundle: true,
  write: false,
  jsx: "automatic",
});
const browser = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || "msedge",
});
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.setDefaultTimeout(4000);
  await page.setContent('<div id="root"></div>');
  await page.addStyleTag({ path: "styles.css" });
  await page.addScriptTag({ content: bundle.outputFiles[0].text });
  const loc = (x) => page.locator(x),
    label = (name) => page.getByLabel(name, { exact: true }),
    click = (name) => page.getByRole("button", { name, exact: true }).click(),
    output = async (text) =>
      assert.equal(await loc("output").textContent(), text);
  await loc(".garden").first().waitFor();
  assert.equal(
    await loc(".kpi").evaluate((el) => getComputedStyle(el).borderRadius),
    "22px",
  );
  // Native file pickers have different intrinsic widths across platforms.
  const widePicker = await page.addStyleTag({
    content: 'input[type="file"] { width: 310px; }',
  });
  for (const width of [320, 375, 430, 768, 1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    const clipped = await page.evaluate(() => {
      const selectors =
        "html, main, header, .box, .pk-row, .fields, .pk-month, .pk-board, .pk-gallery, [role=tablist], [role=toolbar], .filters, .metrics";
      return [...document.querySelectorAll(selectors)]
        .filter((el) => el.clientWidth && el.scrollWidth > el.clientWidth + 2)
        .map((el) => [
          el.className || el.tagName,
          el.scrollWidth - el.clientWidth,
        ]);
    });
    assert.deepEqual(
      clipped,
      [],
      "Overflow at " + width + "px: " + JSON.stringify(clipped),
    );
  }
  await widePicker.evaluate((style) => style.remove());
  await loc("aside button").click();
  await output("home");
  assert.match(await loc("aside").textContent(), /◆/);
  await click("Theme");
  await loc(".pk.dark").waitFor();
  await click("Next");
  assert.equal(await loc("tbody tr").count(), 1);
  await click("Previous");
  await loc("th button").first().click();
  assert.match(await loc("tbody tr").first().textContent(), /Aster/);
  await label("Category").selectOption("Flower");
  await label("Select page").check();
  await click("Send (2)");
  await output("Aster,Iris");
  await label("Search rows").fill("no-match");
  await page.getByText("No records found").waitFor();
  await loc("[role=tab]").first().press("ArrowRight");
  assert.equal(await loc(".plot rect").count(), 3);
  await loc(".plot").press("ArrowRight");
  await loc(".tooltip").waitFor();
  await click("Compare");
  await loc(".legend button").click();
  await output("Ready");
  await label("Title").fill("Seed");
  await label("Shade").selectOption("Blue");
  await label("Notes").fill("Water");
  await click("Save");
  await output("SeedBlue");
  const file = {
    name: "leaf.png",
    mimeType: "image/png",
    buffer: Buffer.from("abcd"),
  };
  await label("Small file").setInputFiles(file);
  await output("File too large");
  await label("Small file").setInputFiles({
    ...file,
    buffer: Buffer.from("a"),
  });
  await output("leaf.png");
  await label("Content").selectText();
  await click("Bold");
  assert.equal(await label("Content").inputValue(), "**Hello**");
  await click("Add row");
  await label("Line 1").fill("Water");
  await click("Remove row 1");
  assert.equal(await label("Line 0").inputValue(), "Water");
  await click("2028-02-29");
  assert.equal(await label("2028-02-29").getAttribute("aria-pressed"), "true");
  await click("Next month");
  await click("2028-03-01");
  await loc(".pk-board article").dragTo(loc(".pk-board section").last(), {
    sourcePosition: { x: 8, y: 8 },
  });
  await loc(".pk-board section").last().locator("article").waitFor();
  await label("Move Order").selectOption("a");
  await loc(".pk-board section").first().locator("article").waitFor();
  await label("Upload media").setInputFiles({
    ...file,
    buffer: Buffer.from(
      "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=",
      "base64",
    ),
  });
  await loc(".pk-gallery img").click();
  await output("leaf.png");
  await click("Remove leaf.png");
  assert.equal(await loc(".pk-gallery article").count(), 0);
  const rows = loc(".pk-row[draggable]");
  await rows.first().dragTo(rows.last(), {
    sourcePosition: { x: 5, y: 5 },
    targetPosition: { x: 5, y: 5 },
  });
  assert.equal(await label("Field label").first().inputValue(), "Color");
  await click("Add field");
  await label("Field label").last().fill("Flavor");
  await label("Field type").last().selectOption("select");
  await label("Comma separated options").fill("Fresh,Sweet");
  await label("Flavor").selectOption("Sweet");
  await label("Move up").last().click();
  assert.equal(await label("Field label").nth(1).inputValue(), "Flavor");
  await click("Drawer");
  await loc("dialog [role=alert]").waitFor();
  await page.keyboard.press("Escape");
  await click("Confirm");
  await click("Accept");
  await output("Confirmed");
  await click("Toast");
  await click("Dismiss");
  await page.setViewportSize({ width: 375, height: 820 });
  await click("Open navigation");
  await widePicker.evaluate((style) => style.remove());
  await loc("aside button").click();
  await loc("aside").waitFor({ state: "hidden" });
  assert(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  );
  assert.deepEqual(errors, []);
  console.log(
    "UI interactions, theme overrides, keyboard, drag and drop and mobile layout passed",
  );
} finally {
  await browser.close();
}
