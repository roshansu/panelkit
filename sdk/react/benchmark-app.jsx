import React, { createElement as h } from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { VirtualList } from "./core.js";

const buildStart = performance.now();
const items = Array.from({ length: 1_000_000 }, (_, id) => ({
  id,
  label: `Order ${String(id + 1).padStart(7, "0")}`,
}));
const datasetMs = performance.now() - buildStart;

window.__panelKitBenchmark = async () => {
  const host = document.getElementById("root");
  const root = createRoot(host);
  const start = performance.now();
  flushSync(() => root.render(h(VirtualList, {
    items,
    height: 600,
    rowHeight: 30,
    overscan: 5,
    label: "One million orders",
    renderRow: (item) => h("span", null, item.label),
  })));
  const mountMs = performance.now() - start;
  const list = host.querySelector('[role="list"]');
  const initialRows = list.querySelectorAll('[role="listitem"]').length;
  const scrollStart = performance.now();
  list.scrollTop = list.scrollHeight;
  list.dispatchEvent(new Event("scroll", { bubbles: true }));
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  const scrollMs = performance.now() - scrollStart;
  const visible = [...list.querySelectorAll('[role="listitem"]')];
  const lastPosition = Number(visible.at(-1)?.getAttribute("aria-posinset") ?? 0);
  root.unmount();
  return { mountMs, scrollMs, initialRows, scrollRows: visible.length, lastPosition };
};
window.__panelKitDatasetMs = datasetMs;
