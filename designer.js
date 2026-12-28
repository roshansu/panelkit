// Designer uses field names for layout. Transport values always follow resource.fields.
function openTool(title) {
  start(title);
  dialog.classList.add("tool");
  dialog.onclose = () => {
    dialog.classList.remove("tool");
    dialog.onclose = null;
  };
}
function portable() {
  const data = structuredClone({ ...cfg, theme });
  delete data.csrf;
  delete data.account;
  delete data.native;
  for (const m of Object.values(data.models || {}))
    if (m.actions) m.actions = m.actions.filter((a) => !a.callback);
  return JSON.stringify(data, null, 2);
}
function searchable(row, r) {
  return row.values
    .filter(
      (_, i) =>
        !["image", "file"].includes(cfg.models?.[r.name]?.form?.[r.fields[i]]?.type) &&
        cfg.models?.[r.name]?.form?.[r.fields[i]]?.views?.filter !== false &&
        (!cfg.models?.[r.name]?.form?.[r.fields[i]]?.access?.filter || cfg.models?.[r.name]?.form?.[r.fields[i]]?.access?.filter.includes(role)),
    )
    .join(" ")
    .toLowerCase();
}
async function findAll() {
  if (busy || dialog.open) return;
  start("Search workspace");
  const query = input("Search across resources", "", "search"),
    results = el(form, "div");
  results.className = "hits";
  let data = null,
    loading = false;
  const update = () => {
    results.replaceChildren();
    if (!data) return;
    const q = query.value.toLowerCase().trim();
    if (!q) return;
    let hits = 0;
    for (const [i, list] of data.entries()) {
      if (!list) {
        el(results, "p", resources[i].name + " unavailable");
        continue;
      }
      for (const row of list) {
        if (!searchable(row, resources[i]).includes(q)) continue;
        if (hits++ >= 50) continue;
        button(
          results,
          resources[i].name + "  /  " + row.values[0].slice(0, 72),
          async () => {
            dialog.close();
            index = i;
            hidden = [];
            filter.replaceChildren();
            sort = -1;
            search.value = q;
            full = true;
            await load();
            const pos = filtered.findIndex((x) => x.id === row.id);
            if (pos >= 0) {
              page = Math.floor(pos / 7);
              render();
              $("table").rows[(pos % 7) + 1]?.classList.add("found");
            }
          },
        );
      }
    }
    el(
      results,
      "p",
      hits > 50 ? "Showing first 50 of " + hits : hits + " matches",
    );
  };
  query.oninput = async () => {
    if (loading) return;
    if (!data && query.value.trim()) {
      loading = true;
      results.textContent = "Searching…";
      const lists = await Promise.all(
        resources.map(async (r, i) => {
          try {
            return live ? await api("GET", undefined, r.name) : rows[i];
          } catch {
            return null;
          }
        }),
      );
      data = lists;
      loading = false;
    }
    update();
  };
  show("Close", () => dialog.close());
  query.focus();
}
$("#global").onclick = findAll;
document.addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    findAll();
  }
});
const catalog = [
  {
    name: "Category breakdown",
    op: "bars",
    info: "Compare the most frequent values.",
  },
  {
    name: "Share by group",
    op: "ring",
    info: "Highlight the largest category.",
  },
  { name: "Average", op: "avg", info: "Average numeric values." },
  { name: "Total", op: "sum", info: "Sum a numeric field." },
  { name: "Unique values", op: "distinct", info: "Count distinct entries." },
  { name: "Records", op: "count", info: "Count matching rows." },
];
function paint(card, w, data, fields) {
  el(card, "h3", w.label || w.op);
  const vals = data
    .map((r) => r.values[fields.indexOf(w.field)])
    .filter((v) => v !== undefined && v !== "");
  if(w.op==="script")return drawScriptWidget(card,w,vals);
  if(w.op==="wasm")return drawReducer(card,w,vals);
  const sum = vals.reduce((n, v) => n + (Number(v) || 0), 0);
  if (w.op === "bars" || w.op === "ring") {
    const counts = new Map();
    for (const v of vals) counts.set(v, (counts.get(v) || 0) + 1);
    const sorted = [...counts].sort((a, b) => b[1] - a[1]);
    if (!sorted.length) {
      el(card, "p", "No values");
      return;
    }
    if (w.op === "bars") {
      for (const [label, n] of sorted.slice(0, 4)) {
        const line = el(card, "div");
        line.className = "metric";
        el(line, "span", label);
        const track = el(line, "div");
        track.className = "track";
        el(track, "i").style.width = (100 * n) / vals.length + "%";
        el(line, "b", n);
      }
    } else {
      const [label, n] = sorted[0],
        percent = Math.round((100 * n) / vals.length);
      const line = el(card, "div");
      line.className = "inline";
      const ring = el(line, "div");
      ring.className = "ring";
      ring.style.setProperty("--pct", percent + "%");
      el(ring, "b", percent + "%");
      const desc = el(line, "div");
      el(desc, "strong", label);
      el(desc, "p", n + " of " + vals.length);
    }
  } else {
    const result = {
      count: data.length,
      distinct: new Set(vals).size,
      sum,
      avg: sum / (vals.length || 1),
    }[w.op];
    el(
      card,
      "h2",
      Number(result || 0).toLocaleString(undefined, {
        maximumFractionDigits: 2,
      }),
    );
    el(card, "p", w.op + " · " + w.field);
  }
}
function arranged(m, fields) {
  return [
    ...new Set([
      ...(m.order || []).filter((f) => fields.includes(f)),
      ...fields,
    ]),
  ];
}
function designer(tab) {
  if (busy || role !== "admin") return;
  const r = resource(),
    m = structuredClone(model()),
    fields = [...r.fields],
    original = [...fields];
  m.form ??= {};
  m.order = arranged(m, fields);
  const group = fields.find((f) => /status|category/i.test(f)) || fields[0];
  m.widgets ??= [];
  if (!m.designed)
    m.widgets = [
      { label: "By " + group, op: "bars", field: group },
      { label: "Records", op: "count", field: fields[0] },
      ...m.widgets,
    ];
  let active = 0,
    drag = null;
  openTool("Design · " + r.name);
  const tabs = el(form, "div");
  tabs.className = "inline tabs";
  const canvas = el(form, "div");
  canvas.className = "design";
  const left = el(canvas, "div"),
    right = el(canvas, "div");
  const feedback = el(form, "p");
  const inputs = (parent, label, value, options, change) => {
    const labelEl = el(parent, "label", label);
    const x = el(labelEl, options ? "select" : "input");
    if (options)
      for (const option of options) x.add(new Option(option, option));
    x.value = value;
    x.oninput = () => change(x.value);
    return x;
  };
  function move(from, to) {
    const list = tab === "Form" ? m.order : m.widgets;
    if (from < 0 || from >= list.length || to < 0 || to >= list.length) return;
    list.splice(to, 0, list.splice(from, 1)[0]);
    active = to;
    draw();
  }
  function block(i) {
    const node = el(left, "article");
    node.draggable = true;
    node.className = "part" + (i === active ? " selected" : "");
    node.ondragstart = (e) => {
      drag = i;
      e.dataTransfer.setData("text/plain", String(i));
    };
    node.ondragover = (e) => {
      e.preventDefault();
      node.classList.add("over");
    };
    node.ondragleave = () => node.classList.remove("over");
    node.ondrop = (e) => {
      e.preventDefault();
      if (drag !== null) move(drag, i);
      drag = null;
    };
    node.ondragend = () => (drag = null);
    node.onclick = () => {
      active = i;
      draw();
    };
    const top = el(node, "div");
    top.className = "inline";
    el(top, "span", "⠿  " + String(i + 1).padStart(2, "0"));
    for (const [text, dir] of [
      ["↑", -1],
      ["↓", 1],
    ])
      button(top, text, (e) => {
        e.stopPropagation();
        move(i, i + dir);
      }).title = "Move " + (dir < 0 ? "up" : "down");
    return node;
  }
  function draw() {
    left.replaceChildren();
    right.replaceChildren();
    tabs.replaceChildren();
    for (const name of ["Dashboard", "Form", "Catalog"]) {
      const b = button(tabs, name, () => {
        active = 0;
        tab = name;
        draw();
      });
      if (name === tab) b.className = "active";
    }
    feedback.textContent =
      "Drag cards or use the arrows. Apply changes for this session or download your configuration.";
    if (tab === "Catalog") {
      el(right, "h3", "Built-in widgets");
      el(
        right,
        "p",
        "Add a widget to this dashboard. You can change its source field and title in the inspector.",
      );
      const installed = extensions(right, m, draw, feedback);
      for (const plugin of [...catalog, ...installed]) {
        const card = el(left, "article");
        card.className = "part";
        el(card, "h3", plugin.name);
        el(card, "p", plugin.info);
        button(card, "+ Add widget", () => {
          const number = fields.find((f) => m.form[f]?.type === "number");
          const field = ["sum", "avg","wasm"].includes(plugin.op)
            ? number || fields[0]
            : group;
          m.widgets.push({ op: plugin.op, plugin:plugin.plugin, label: plugin.name, field });
          tab = "Dashboard";
          active = m.widgets.length - 1;
          draw();
        });
      }
      return;
    }
    if (tab === "Dashboard") {
      m.widgets.forEach((w, i) => {
        const node = block(i);
        if (w.wide) node.classList.add("wide");
        paint(node, w, filtered, fields);
      });
      const w = m.widgets[active];
      if (w) {
        el(right, "h3", "Widget settings");
        const repaint = () => {
          const node = left.children[active];
          while (node.children.length > 1) node.lastChild.remove();
          paint(node, w, filtered, fields);
        };
        inputs(right, "Title", w.label, null, (v) => {
          w.label = v;
          repaint();
        });
        inputs(
          right,
          "Calculation",
          w.op,
          w.plugin ? [profile.installed[w.plugin]?.script?"script":"wasm",...catalog.map(p=>p.op)] : catalog.map((p) => p.op),
          (v) => {
            w.op = v;
            repaint();
          },
        );
        inputs(
          right,
          "Source",
          w.field,
          fields.filter((f) => !["file", "image"].includes(m.form[f]?.type)),
          (v) => {
            w.field = v;
            repaint();
          },
        );
        inputs(
          right,
          "Width",
          w.wide ? "Full" : "Half",
          ["Half", "Full"],
          (v) => {
            w.wide = v === "Full";
            draw();
          },
        );
        button(right, "Remove widget", () => {
          m.widgets.splice(active, 1);
          active = 0;
          draw();
        });
      }
      button(right, "+ Browse catalog", () => {
        tab = "Catalog";
        draw();
      }).className = "primary";
    } else {
      m.order.forEach((f, i) => {
        const node = block(i),
          def = m.form[f] || {};
        node.classList.add("wide");
        el(node, "strong", (def.label || f) + (def.optional ? "" : " *"));
        el(
          node,
          "p",
          (def.reference ? "Link to " + def.reference : def.type || "text") +
            " · " +
            (def.step || "Details"),
        );
      });
      const f = m.order[active];
      m.form[f] ??= { type: "text" };
      const def = m.form[f];
      el(right, "h3", "Field · " + f);
      inputs(right, "Label", def.label || f, null, (v) => {
        def.label = v;
        left.children[active].querySelector("strong").textContent =
          (v || f) + (def.optional ? "" : " *");
      });
      inputs(right, "Step", def.step || "Details", null, (v) => {
        def.step = v;
        left.children[active].querySelector("p").textContent =
          (def.type || "text") + " · " + (v || "Details");
      });
      if (!def.reference) {
        inputs(
          right,
          "Control",
          def.type || "text",
          [
            "text",
            "number",
            "email",
            "date",
            "textarea",
            "richtext",
            "select",
            "toggle",
            "file",
            "image",
            "repeater",
          ],
          (v) => {
            def.type = v;
            if (v !== "select") delete def.options;
            draw();
          },
        );
        if (def.type === "select")
          inputs(
            right,
            "Options, comma separated",
            (def.options || []).join(", "),
            null,
            (v) =>
              (def.options = v
                .split(",")
                .map((s) => s.trim())
                .filter(Boolean)),
          );
      }
      inputs(
        right,
        "Validation",
        def.optional ? "Optional" : "Required",
        ["Required", "Optional"],
        (v) => {
          def.optional = v === "Optional";
          draw();
        },
      );
      if (!live && !m.key) {
        const add = inputs(right, "New field name", "", null, () => {});
        button(right, "+ Add field", () => {
          const key = add.value.trim();
          if (
            !/^[A-Za-z][A-Za-z0-9_]{0,47}$/.test(key) ||
            key in Object.prototype ||
            ["id", ...fields].some((f) => f.toLowerCase() === key.toLowerCase())
          ) {
            feedback.textContent =
              "Enter a unique field name using letters, numbers or underscores.";
            return;
          }
          fields.push(key);
          m.order.push(key);
          m.form[key] = { type: "text", optional: true };
          active = m.order.length - 1;
          draw();
        });
        if (!original.includes(f))
          button(right, "Remove new field", () => {
            fields.splice(fields.indexOf(f), 1);
            delete m.form[f];
            m.order.splice(active, 1);
            active = 0;
            draw();
          });
      }
    }
  }
  draw();
  function apply(exporting) {
    if (
      fields.some(
        (f) =>
          m.form[f]?.type === "select" &&
          !m.form[f]?.reference &&
          !m.form[f]?.options?.length,
      ) ||
      m.widgets.some((w) => !fields.includes(w.field))
    ) {
      feedback.textContent = "Check select options and widget sources.";
      return;
    }
    cfg.models ??= {};
    cfg.models[r.name] = m;
    m.designed = true;
    r.fields = fields;
    if (!live)
      for (const record of rows[index])
        while (record.values.length < fields.length) record.values.push("");
    dialog.close();
    render();
    if (exporting) download("panelkit.json", portable());
    notice(
      exporting ? "Configuration exported" : "Design applied for this session",
    );
  }
  show("Apply", () => apply(false));
  const bar = $("dialog section");
  bar.insertBefore(
    button(bar, "Download config", () => apply(true)),
    bar.lastElementChild.previousElementSibling,
  );
}
$("#design").onclick = () => designer("Dashboard");
$("#forms").onclick = () => designer("Form");
$("#design").hidden = $("#forms").hidden = role !== "admin";
function extensions(parent, m, refresh, feedback) {
  const packs = (m.packs ??= []);
  const label = el(parent, "label", "Import widget pack");
  const input = el(label, "input");
  input.type = "file";
  input.accept = ".json";
  input.onchange = async () => {
    try {
      const file = input.files[0];
      if (!file || file.size > 32768) throw Error();
      const { name, version, widgets } = JSON.parse(await file.text());
      if (
        typeof name !== "string" ||
        !name.trim() ||
        name.length > 48 ||
        typeof version !== "string" ||
        !/^\d+\.\d+\.\d+$/.test(version) ||
        packs.some((pack) => pack.name === name) ||
        !Array.isArray(widgets) ||
        !widgets.length ||
        widgets.length > 20
      )
        throw Error();
      const safe = widgets.map((w) => {
        if (
          !catalog.some((v) => v.op === w.op) ||
          typeof w.name !== "string" ||
          !w.name.trim() ||
          w.name.length > 55
        )
          throw Error();
        return { name: w.name, op: w.op, info: name + " · " + version };
      });
      packs.push({ name, version, widgets: safe });
      refresh();
    } catch {
      feedback.textContent = "Choose a valid widget pack with a unique name.";
    }
  };
  for (const pack of packs) {
    el(parent, "p", pack.name + " · " + pack.version);
    button(parent, "Uninstall", () => {
      packs.splice(packs.indexOf(pack), 1);
      refresh();
    });
  }
  return [
    ...Object.values(profile.installed).flatMap((pack) =>
      pack.widgets.map((w) => ({
        ...w,
        plugin:["script","wasm"].includes(w.op)?pack.id:undefined,
        info: pack.name + " · " + pack.version,
      })),
    ),
    ...packs.flatMap((pack) => pack.widgets),
  ];
}
