const el = (id) => document.getElementById(id);
const iconsFor = {
  "Data display": "Table2",
  Dashboards: "LayoutDashboard",
  "Layout and navigation": "Layers",
  Feedback: "Zap",
  Forms: "FileText",
  Tools: "Blocks",
  "Commerce UI": "Package",
  Hooks: "Braces",
};
let language = "react";
const platforms = {
  react: {
    label: "React",
    file: "App.jsx",
    install: "npm install --install-links ./panelkit/sdk/react",
    heading: "Install from the PanelKit source folder",
    note: "In a React 18+ project, first run git clone --depth 1 https://github.com/roshansu/panelkit.git then run the install command above. The npm release predates these layouts.",
  },
  java: {
    label: "Spring Boot",
    file: "Demo.java",
    install: dependency,
    heading: "Add to pom.xml → dependencies",
    note: "Use JDK 17. For RelationshipManager, build the checkout with mvn -f sdk/java/pom.xml install using an isolated Maven repository and change the sample dependency to 2.2.0 there. Run mvn spring-boot:run and open http://localhost:8080.",
  },
  dotnet: {
    label: "ASP.NET Core",
    file: "Program.cs",
    install: "dotnet add package PanelKit --version 1.9.0",
    heading: "Install in a .NET 8 web project",
    note: "Use .NET 8. For RelationshipManager, remove the package reference and run dotnet add reference /path/to/panelkit/sdk/dotnet/PanelKit.csproj. Run dotnet run --urls http://localhost:5080.",
  },
};
const suffix = () => (language === "react" ? "" : "/" + language);
function platform() {
  const spec = platforms[language];
  el("install").textContent = spec.install;
  el("setupLabel").textContent = spec.heading;
  el("fileName").textContent = spec.file;
  el("save").download = spec.file;
  el("runNote").textContent = spec.note;
  el("bundle").hidden = language === "react";
  el("guide").href =
    language === "react" ? "./#react/javascript" : "./#nativeui/" + language;
  el("sdkName").textContent = spec.label;
  el("sdkName").href = el("guide").href;
  for (const b of document.querySelectorAll("[data-lang]"))
    b.setAttribute("aria-pressed", String(b.dataset.lang === language));
}
el("bundle").onclick = () => {
  const files =
    language === "java"
      ? {
          "pom.xml": pom,
          [javaFile]: source,
          "src/main/resources/application.properties":
            "server.address=127.0.0.1\n",
        }
      : { "Playground.csproj": project, "Program.cs": source };
  const bytes = zipSync(
    Object.fromEntries(
      Object.entries(files).map(([path, content]) => [path, strToU8(content)]),
    ),
  );
  const link = document.createElement("a");
  link.href = URL.createObjectURL(
    new Blob([bytes], { type: "application/zip" }),
  );
  link.download = "PanelKit-" + current.name + "-" + language + ".zip";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 5000);
};
for (const b of document.querySelectorAll("[data-lang]"))
  b.onclick = () => {
    language = b.dataset.lang;
    history.replaceState(null, "", "#" + current.name + suffix());
    platform();
    navigation();
    adjacentLinks();
    update();
  };
const names = catalog.map((c) => c.name);
let current,
  options,
  root,
  revision = 0,
  source,
  download;
let docsDark = false;
try {
  docsDark = localStorage.getItem("pkDocsTheme") === "dark";
} catch {}
function mode() {
  document.documentElement.classList.toggle("dark", docsDark);
  el("theme").innerHTML = docsDark ? icons.Sun : icons.Moon;
}
mode();
el("theme").onclick = () => {
  docsDark = !docsDark;
  mode();
  try {
    localStorage.setItem("pkDocsTheme", docsDark ? "dark" : "light");
  } catch {}
};
for (const item of document.querySelectorAll("[data-icon]"))
  item.innerHTML = icons[item.dataset.icon];
function navigation() {
  const query = el("find").value.trim().toLowerCase().replace(/\s/g, "");
  let group = "",
    html = "";
  for (const c of catalog) {
    if (
      ![c.name, c.group, c.info]
        .join(" ")
        .toLowerCase()
        .replace(/\s/g, "")
        .includes(query)
    )
      continue;
    if (c.group !== group) {
      group = c.group;
      html += "<strong>" + group + "</strong>";
    }
    html +=
      '<a href="#' +
      c.name +
      suffix() +
      '" ' +
      (c === current ? 'aria-current="page"' : "") +
      ">" +
      icons[iconsFor[group]] +
      c.name +
      "</a>";
  }
  el("entries").innerHTML = html || "<p>No results</p>";
}
if (/Mac|iPhone|iPad/.test(navigator.platform))
  document.querySelector("kbd").textContent = "⌘ K";
el("find").oninput = navigation;
el("jump").onclick = () => {
  el("code").scrollIntoView();
  el("codeBox").focus({ preventScroll: true });
};
el("menu").onclick = () => el("nav").classList.toggle("open");
document.addEventListener("click", (e) => {
  if (!e.target.closest("#nav,#menu") || e.target.closest("#entries a"))
    el("nav").classList.remove("open");
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") el("nav").classList.remove("open");
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    el("nav").classList.add("open");
    el("find").focus();
    el("find").select();
  }
  if (e.key === "Enter" && e.target === el("find"))
    el("entries").querySelector("a")?.click();
});
const frame = el("canvas");
function highlight(text) {
  const nodes = text.split(
    /("(?:[^"\\]|\\.)*"|\b(?:import|from|const|export|default|function|return|false|true|new)\b|\b[A-Z]\w*\b)/g,
  );
  const fragment = document.createDocumentFragment();
  nodes.forEach((part, i) => {
    if (i % 2) {
      const span = document.createElement("span");
      span.className = part.startsWith('"')
        ? "str"
        : /^[A-Z]/.test(part)
          ? "type"
          : "key";
      span.textContent = part;
      fragment.append(span);
    } else fragment.append(document.createTextNode(part));
  });
  el("jsx").replaceChildren(fragment);
}
function update() {
  const literal = JSON.stringify(options, null, 2).replaceAll("\n", "\n  ");
  const nodes = language === "react" ? null : tree(current.name, options);
  source = nodes
    ? nativeSource(language, nodes)
    : current.source.replace("__OPTIONS__", () => literal);
  highlight(source);
  if (download) URL.revokeObjectURL(download);
  download = URL.createObjectURL(new Blob([source], { type: "text/plain" }));
  el("save").href = download;
  el("copyLabel").textContent = "Copy code";
  frame.style.background = options.theme === "dark" ? "#10121a" : "#f7f8fc";
  if (root)
    root.render(
      React.createElement(nodes ? NativePage : demos[current.name], {
        nodes,
        p: { ...options },
        key: ++revision,
      }),
    );
}
function control(key, values) {
  const row = document.createElement("label");
  const label =
    key === "maxMB"
      ? "Max MB"
      : key
          .replace(/[A-Z]/g, (c) => " " + c.toLowerCase())
          .replace(/^./, (c) => c.toUpperCase());
  row.textContent = label;
  const select = Array.isArray(values);
  const field = document.createElement(select ? "select" : "input");
  field.name = key;
  if (select) {
    for (const v of values) field.add(new Option(String(v), v));
    field.value = options[key];
  } else if (typeof values === "boolean") {
    field.type = "checkbox";
    field.checked = options[key];
  } else {
    field.type = key === "accent" ? "color" : "text";
    field.value = options[key];
    field.maxLength = 80;
  }
  field.oninput = () => {
    options[key] =
      field.type === "checkbox"
        ? field.checked
        : select
          ? values[field.selectedIndex]
          : field.value;
    update();
  };
  row.append(field);
  return row;
}
function reset() {
  const fields = {
    ...current.controls,
    theme: ["light", "dark"],
    accent: "#635bff",
    radius: [15, 0, 8, 24],
  };
  options = Object.fromEntries(
    Object.entries(fields).map(([k, v]) => [k, Array.isArray(v) ? v[0] : v]),
  );
  if (docsDark) options.theme = "dark";
  el("fields").replaceChildren(
    ...Object.entries(fields).map(([k, v]) => control(k, v)),
  );
  update();
}
function route() {
  const [name, lang] = location.hash.slice(1).split("/");
  language = Object.hasOwn(platforms, lang) ? lang : "react";
  platform();
  current = catalog.find((c) => c.name === name) || catalog[0];
  el("find").value = "";
  navigation();
  el("nav").classList.remove("open");
  const active = el("entries").querySelector("[aria-current]");
  if (active) active.scrollIntoView({ block: "nearest" });
  el("name").textContent = current.name;
  el("category").textContent = current.group;
  el("intro").textContent = current.info;
  frame.title = current.name + " live preview";
  document.title = current.name + " · PanelKit UI";
  adjacentLinks();
  el("stage").classList.remove("phone");
  el("device").setAttribute("aria-pressed", "false");
  el("deviceText").textContent = "Mobile";
  el("codeBox").scrollTo(0, 0);
  reset();
  window.scrollTo(0, 0);
}
function attach() {
  const doc = frame.contentDocument;
  if (!doc || !doc.getElementById("mount") || root) return;
  root = createRoot(doc.getElementById("mount"));
  update();
}
el("reset").onclick = reset;
el("device").onclick = () => {
  const slim = el("stage").classList.toggle("phone");
  el("device").setAttribute("aria-pressed", String(slim));
  el("deviceText").textContent = slim ? "Full width" : "Mobile";
};
el("expand").onclick = () => {
  const big = el("workbench").classList.toggle("wide");
  el("expand").setAttribute("aria-pressed", String(big));
  el("expand").title = big ? "Restore controls" : "Expand preview";
};
function copy(id, get, target, caption) {
  el(id).onclick = async () => {
    try {
      await navigator.clipboard.writeText(get());
      el(caption).textContent = "Copied";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(el(target));
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      el(caption).textContent = "Ctrl/Cmd+C";
    }
    setTimeout(
      () => (el(caption).textContent = id === "copy" ? "Copy code" : "Copy"),
      1600,
    );
  };
}
copy("copy", () => source, "jsx", "copyLabel");
copy("copyInstall", () => el("install").textContent, "install", "installLabel");
window.addEventListener("hashchange", route);
route();
frame.onload = attach;
frame.srcdoc =
  '<!doctype html><html lang="en"><head><link rel="stylesheet" href="preview.css?v=2.0.2"><style>body{margin:0} ::-webkit-scrollbar{width:7px;height:7px}::-webkit-scrollbar-thumb{background:#959aad66;border-radius:8px}</style></head><body><div id="mount"></div></body></html>';

function adjacentLinks() {
  const index = names.indexOf(current.name);
  for (const [id, offset] of [
    ["prev", -1],
    ["next", 1],
  ]) {
    const adjacent = names[(index + offset + names.length) % names.length];
    el(id).href = "#" + adjacent + suffix();
    el(id).textContent =
      (offset < 0 ? "← " : "") + adjacent + (offset > 0 ? " →" : "");
  }
  el("position").textContent = index + 1 + " / " + catalog.length;
}
