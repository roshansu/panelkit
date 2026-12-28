import { chromium } from "playwright-core";
import { build } from "esbuild";
import os from "node:os";

const bundle = await build({
  entryPoints: ["benchmark-app.jsx"],
  bundle: true,
  write: false,
  jsx: "automatic",
});
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || "msedge", headless: true });
try {
  const page = await browser.newPage();
  await page.setContent('<main id="root"></main>');
  await page.addScriptTag({ content: bundle.outputFiles[0].text });
  await page.waitForFunction(() => typeof window.__panelKitBenchmark === "function");
  const runs = [];
  for (let i = 0; i < 9; i++) runs.push(await page.evaluate(() => window.__panelKitBenchmark()));
  const percentile = (values, p) => [...values].sort((a, b) => a - b)[Math.ceil(values.length * p) - 1];
  const mount = runs.map((r) => r.mountMs);
  const scroll = runs.map((r) => r.scrollMs);
  const summary = {
    benchmark: "PanelKit React VirtualList, one million in-memory rows",
    browser: await browser.version(),
    os: `${os.platform()} ${os.release()} ${os.arch()}`,
    node: process.version,
    records: 1_000_000,
    rowHeightPx: 30,
    viewportHeightPx: 600,
    runs: runs.length,
    datasetBuildMs: await page.evaluate(() => window.__panelKitDatasetMs),
    initialRenderMsP50: percentile(mount, 0.5),
    initialRenderMsP95: percentile(mount, 0.95),
    scrollRenderMsP50: percentile(scroll, 0.5),
    scrollRenderMsP95: percentile(scroll, 0.95),
    initialMountedRows: runs[0].initialRows,
    rowsAfterEndScroll: runs[0].scrollRows,
    lastAccessiblePosition: runs[0].lastPosition,
  };
  if (summary.initialMountedRows > 40 || summary.rowsAfterEndScroll > 40 || summary.lastAccessiblePosition !== 1_000_000)
    throw Error(`Virtualization benchmark invariant failed: ${JSON.stringify(summary)}`);
  console.log(JSON.stringify(summary, null, 2));
} finally {
  await browser.close();
}
