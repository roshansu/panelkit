import { readFileSync, writeFileSync } from "node:fs";
const read = (name) =>
  readFileSync(new URL("../" + name, import.meta.url), "utf8");
const page = read("preview.html")
  .replace(
    "/*__STUDIO__*/",
    () =>
      read("studio.js") +
      "\n" +
      read("designer.js") +
      "\n" +
      read("market.js").replace("__REGISTRY__", () => read("registry.json")),
  )
  .replace("<script>", '<script nonce="__NONCE__">')
  .replace(
    "__CONFIG__",
    "JSON.parse(new TextDecoder().decode(Uint8Array.from(atob('__PANEL__'), c=>c.charCodeAt(0))))",
  );
writeFileSync(new URL("javascript/panelkit.html", import.meta.url), page);
