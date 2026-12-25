import test from "node:test";
import assert from "node:assert/strict";
import { createElement as h } from "react";
import { renderToStaticMarkup as render } from "react-dom/server";
import { VirtualList, Pagination } from "./index.js";

test("only the visible window and overscan mount", () => {
  let rendered = 0;
  const html = render(
    h(VirtualList, {
      items: new Array(1000000).fill("row"),
      rowHeight: 40,
      height: 200,
      renderRow: (item) => {
        rendered++;
        return item;
      },
    }),
  );
  assert.ok(rendered >= 5 && rendered < 20);
  assert.match(html, /aria-setsize="1000000"/);
});

test("last page ends at the exact total", () => {
  const html = render(h(Pagination, { page: 2, size: 10, total: 23 }));
  assert.match(html, /21–23 of 23/);
  assert.match(html, /disabled="">Next/);
});
