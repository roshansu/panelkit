import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const accounts = JSON.parse(readFileSync(0, "utf8"));
const browser = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || "msedge",
});
try {
  for (const username of ["editor", "viewer", "admin"]) {
    const p = await browser.newPage({
      ignoreHTTPSErrors: true,
      httpCredentials: { username, password: accounts[username] },
    });
    p.setDefaultTimeout(8000);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.text().includes("Content Security Policy"))
        errors.push(m.text().slice(0, 130));
    });
    p.on("dialog", (d) => d.accept());
    const button = (name) => p.getByRole("button", { name, exact: true });
    await p.goto(process.argv[2] + "/admin/");
    await p.getByRole("heading", { name: "Orders" }).waitFor();
    if (username === "editor") {
      await button("Create").click();
      await p.getByLabel(/title/i).fill("Sample desk");
      await p.locator("form select").selectOption("Draft");
      await button("Save").click();
      await button("Edit").click();
      await p.locator("form select").selectOption("Paid");
      await button("Save").click();
      await p.getByText("Paid", { exact: true }).waitFor();
      assert.equal(await button("Reset to draft").count(), 0);
      await p.getByLabel("Contains", { exact: true }).fill("Sample");
      await button("Apply").click();
      await p.getByText("Sample desk", { exact: true }).waitFor();
      await button("Save view").click();
      await p.reload();
      assert.equal(
        await p.getByLabel("Contains", { exact: true }).inputValue(),
        "Sample",
      );
      await p.getByText("Sample desk", { exact: true }).waitFor();
      const download = p.waitForEvent("download");
      await button("Export CSV").click();
      const csv = readFileSync(await (await download).path(), "utf8");
      assert(csv.includes("Sample desk") && csv.includes("Paid"));
      await button("Reset view").click();
    } else {
      await p.getByText("Sample desk").waitFor();
      if (username === "viewer") {
        for (const name of ["Edit", "Delete", "Create", "Reset to draft"])
          assert.equal(await button(name).count(), 0);
      } else {
        await button("Reset to draft").click();
        await p.getByText("Draft", { exact: true }).waitFor();
        await button("Delete").click();
        await p.getByText("No records", { exact: true }).waitFor();
      }
    }
    assert.deepEqual(errors, []);
    await p.close();
  }
} finally {
  await browser.close();
}
