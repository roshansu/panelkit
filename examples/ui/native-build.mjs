import { build } from "esbuild";
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
const bundle = await build({
  stdin: {
    contents: `
 import {createRoot} from 'react-dom/client'
 import {createElement} from 'react'
 import {Connected} from './connected.jsx'
 import {NativePage} from './native.jsx'
 const bytes=Uint8Array.from(atob(document.getElementById('ui').dataset.ui),c=>c.charCodeAt(0))
 const nodes=JSON.parse(new TextDecoder().decode(bytes))
 createRoot(document.getElementById('ui')).render(createElement(nodes.native ? Connected : NativePage,{nodes}))
`,
    resolveDir: process.cwd(),
  },
  bundle: true,
  tsconfigRaw: { compilerOptions: { jsx: "react-jsx", target: "ES2022" } },
  write: false,
  minify: true,
  define: { "process.env.NODE_ENV": '"production"' },
  legalComments: "none",
});
const js = bundle.outputFiles[0].text;
if (/<\/script/i.test(js)) throw Error("Invalid inline script");
const hash = createHash("sha256").update(js).digest("base64");
const css = readFileSync(
  "node_modules/@panelkiit/react/styles.css",
  "utf8",
).replaceAll("\r", "");
const dir = "../../sdk/ui/";
mkdirSync(dir, { recursive: true });
writeFileSync(
  dir + "panelkit-ui.html",
  `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'sha256-${hash}'; style-src 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self' data:; form-action 'self'; base-uri 'none'"><title>PanelKit</title><style>body{margin:0}${css}</style></head><body><div id="ui" data-ui="__PK_NODES__"></div><script>${js}</script></body></html>\n`,
);
writeFileSync(
  dir + "NOTICE.txt",
  ["react", "react-dom", "scheduler", "@panelkiit/react"]
    .map(
      (n) =>
        n +
        "\n" +
        readFileSync("node_modules/" + n + "/LICENSE", "utf8").replaceAll(
          "\r",
          "",
        ),
    )
    .join("\n"),
);
