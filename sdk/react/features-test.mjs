import { chromium } from "playwright-core";
import { build } from "esbuild";
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
const bundle = await build({
  stdin: {
    contents: `
import React from 'react';import {createRoot} from 'react-dom/client';import {AdminPanel,Table} from './index.js';
const rows=Array.from({length:12},(_,i)=>({id:i,title:i===11?'=1+2':i===10?'Quote "test"\\nUnicode é':'Item '+i}));
createRoot(document.getElementById('root')).render(<AdminPanel><Table rows={rows} columns={['title']} searchable sortable paginated pageSize={3} exportable viewKey="test-account.orders"/></AdminPanel>);
`,
    resolveDir: process.cwd(),
    loader: "jsx",
  },
  bundle: true,
  write: false,
  jsx: "automatic",
});
const browser = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || "msedge",
});
try {
  const p = await browser.newPage();
  await p.route("http://panelkit.test/**", (r) =>
    r.fulfill({
      contentType: "text/html",
      body:
        '<div id="root"></div><script>' +
        bundle.outputFiles[0].text +
        "</script>",
    }),
  );
  await p.goto("http://panelkit.test/");
  await p.getByRole("button", { name: "Export CSV", exact: true }).waitFor();
  let download = p.waitForEvent("download");
  await p.getByRole("button", { name: "Export CSV", exact: true }).click();
  const csv = await readFile(await (await download).path(), "utf8");
  assert(
    csv.includes("'=1+2") &&
      csv.includes('""test""') &&
      csv.includes("Unicode é") &&
      csv.includes("Item 9"),
  );
  await p.getByRole("searchbox").fill("Item 1");
  await p.getByRole("button", { name: "Save view", exact: true }).click();
  await p.reload();
  await p.waitForFunction(
    () => document.querySelector('input[type="search"]').value === "Item 1",
  );
  assert.equal(await p.locator("tbody tr").count(), 1);
  await p.getByRole("button", { name: "Reset view", exact: true }).click();
  await p.reload();
  await p.waitForFunction(
    () => document.querySelector('input[type="search"]').value === "",
  );
  assert.equal(await p.locator("tbody tr").count(), 3);
  console.log(
    "CSV quoting, formula escaping, all filtered pages and persisted view reset passed",
  );
} finally {
  await browser.close();
}
