import { readFileSync as read, writeFileSync as write } from "node:fs";
import { build } from "esbuild";
import { format } from "prettier";
import "./native-build.mjs";
import { catalog } from "./catalog.mjs";
import * as SDK from "@panelkiit/react";
import assert from "node:assert/strict";
const out = "../../docs/";
const text = (f) => read(f, "utf8").replaceAll("\r\n", "\n");
// Utility helpers and the React-only CSV picker do not have native Java/.NET component previews.
export const sharedPreviewExports = Object.keys(SDK).filter((name) =>
  !["resilientProvider","connectInvalidation","createDataProvider", "createGraphQLProvider", "createRelationshipProvider", "withQueryCache", "subscribeToEvents", "parseCsv", "serializeCsv", "CsvImportButton", "AuditLog"].includes(name),
);
assert.deepEqual(catalog.map((c) => c.name).sort(), sharedPreviewExports.sort());
const imports =
  'import React, { useState } from "react";\nimport * as UI from "@panelkiit/react";\n';
const entries = [];
for (const item of catalog) {
  const { name, source } = item;
  const [bindings, view] = source.includes("//view")
    ? source.split("//view")
    : ["", source];
  const own = ["AdminPanel", "AdminLoginPage", "Icon", "usePanel"].includes(name);
  const spark = ["Spark", "StatCard"].includes(name);
  const style = spark
    ? '<style>{".sample .spark{display:block!important;width:30%}.sample .spark:only-child{width:100%;height:100%;inset:0}"}</style>'
    : "";
  const jsx = own
    ? view
    : `<UI.AdminPanel className="sample" theme={p.theme} tokens={tokens} style={{display:"grid",alignItems:"center",padding:"clamp(12px, 4vw, 32px)"}}>
 ${style}
 <div style={{minWidth:0,width:"100%",maxWidth:${["Table", "Dashboard", "Kanban", "Chart", "FormBuilder", "Tabs"].includes(name) ? 980 : ["StatCard", "Spark", "Avatar", "Badge"].includes(name) ? 400 : 560},margin:"auto",overflowWrap:"anywhere"}}>${view}</div></UI.AdminPanel>`;
  const code = await format(
    `function Demo({p}){
 const tokens={accent:p.accent,link:p.accent,radius:p.radius+'px'}
 ${bindings}
 return (${jsx})
 }`,
    { parser: "babel", printWidth: 80 },
  );
  assert(code.includes("UI." + name), name);
  const body = code.slice(code.indexOf("\n") + 1);
  item.source =
    imports +
    'import "@panelkiit/react/styles.css";\n\nexport default function App() {\n  const p = __OPTIONS__;\n' +
    body;
  entries.push(code.replace("function Demo(", "function Demo" + name + "("));
}
const registry = catalog.map((c) => c.name + ":Demo" + c.name).join(",");
const entry =
  imports +
  'import {createRoot} from "react-dom/client";\n' +
  'import {NativePage} from "./native.jsx"; import {tree,nativeSource,dependency,pom,project,javaFile} from "./native-code.mjs"; import {zipSync,strToU8} from "fflate";\n' +
  entries.join("\n") +
  "const demos={" +
  registry +
  "};const catalog=" +
  JSON.stringify(catalog) +
  ";\n" +
  text("site.js");
await build({
  stdin: { contents: entry, loader: "jsx", resolveDir: process.cwd() },
  bundle: true,
  alias: {
    react: "./node_modules/react",
    "react-dom": "./node_modules/react-dom",
  },
  tsconfigRaw: { compilerOptions: { jsx: "react-jsx", target: "ES2022" } },
  minify: true,
  define: { "process.env.NODE_ENV": '"production"' },
  outfile: out + "components.js",
  legalComments: "none",
});
write(out + "components.css", text("site.css"));
write(out + "preview.css", text("node_modules/@panelkiit/react/styles.css"));
write(
  out + "component-licenses.txt",
  ["react", "react-dom", "scheduler", "@panelkiit/react", "fflate"]
    .map((n) => n + "\n" + text("node_modules/" + n + "/LICENSE"))
    .join("\n"),
);
write(
  out + "component-index.js",
  "window.panelExamples=" +
    JSON.stringify(catalog.map(({ name, group }) => [name, group])) +
    ";\n",
);
console.log("Built " + catalog.length + " live examples");
