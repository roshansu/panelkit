const button = (parent, text, fn) => {
  const b = el(parent, "button", text);
  b.type = "button";
  b.onclick = fn;
  return b;
};
function decode(value, fallback) {
  try {
    return JSON.parse(value) ?? fallback;
  } catch {
    return fallback;
  }
}
function attachment(parent, value, type) {
  const file = decode(value, null);
  if (!file?.data) return;
  if (type === "image" && /^(iVBOR|\/9j)/.test(file.data)) {
    const img = el(parent, "img");
    img.src =
      "data:image/" +
      (file.data.startsWith("/") ? "jpeg" : "png") +
      ";base64," +
      file.data;
    img.alt = file.name;
  }
  const a = el(parent, "a", file.name);
  a.download = file.name;
  a.href = "data:application/octet-stream;base64," + file.data;
}
function special(f, type, value) {
  const wrap = el(form, "div");
  wrap.className = "special";
  el(wrap, "strong", f);
  const x = el(wrap, "input");
  x.type = "hidden";
  x.value = value;
  if (type === "repeater") {
    const lines = el(wrap, "div");
    function sync() {
      x.value = JSON.stringify(
        [...lines.querySelectorAll("input")]
          .map((v) => v.value.trim())
          .filter(Boolean),
      );
    }
    function add(v) {
      const line = el(lines, "div");
      line.className = "inline";
      const item = el(line, "input");
      item.value = v;
      item.placeholder = "List item";
      item.oninput = sync;
      button(line, "Remove", () => {
        line.remove();
        sync();
      });
    }
    const items = decode(value, []);
    if (Array.isArray(items)) items.forEach(add);
    button(wrap, "+ Add item", () => add(""));
    sync();
  } else {
    const file = el(wrap, "input");
    file.type = "file";
    file.accept =
      type === "image"
        ? "image/png,image/jpeg"
        : "image/png,image/jpeg,text/plain,application/pdf";
    const area = el(wrap, "div");
    attachment(area, value, type);
    file.onchange = async () => {
      const item = file.files[0];
      if (!item) return;
      if (item.size > 245760 || !item.size) {
        file.setCustomValidity("Choose a non-empty file up to 240 KiB");
        file.reportValidity();
        return;
      }
      file.setCustomValidity("");
      const reader = new FileReader();
      $("dialog .primary").disabled = true;
      reader.onloadend = () => {
        $("dialog .primary").disabled = false;
      };
      reader.onload = () => {
        x.value = JSON.stringify({
          name: item.name,
          data: reader.result.split(",")[1],
        });
        area.replaceChildren();
        attachment(area, x.value, type);
      };
      reader.readAsDataURL(item);
    };
    button(wrap, "Clear", () => {
      x.value = "";
      file.value = "";
      file.setCustomValidity("");
      area.replaceChildren();
    });
  }
  return x;
}
function rich(f, value) {
  const wrap = el(form, "div");
  wrap.className = "special";
  el(wrap, "strong", f);
  const buttons = el(wrap, "div");
  buttons.className = "inline";
  const x = el(wrap, "textarea");
  x.value = value;
  x.rows = 5;
  const preview = el(wrap, "div");
  preview.className = "formatted";
  for (const [name, mark] of [
    ["Bold", "**"],
    ["Italic", "_"],
    ["Code", "`"],
  ])
    button(buttons, name, () => {
      const from = x.selectionStart,
        to = x.selectionEnd;
      x.setRangeText(
        mark + (x.value.slice(from, to) || name) + mark,
        from,
        to,
        "end",
      );
      x.focus();
      x.oninput();
    });
  x.oninput = () => {
    preview.replaceChildren();
    for (const chunk of x.value.split(/(\*\*[^*]+\*\*|_[^_]+_|`[^`]+`)/g)) {
      const k = chunk.startsWith("**") ? 2 : 1;
      if (
        chunk.length > 2 * k &&
        chunk.endsWith(chunk.slice(0, k)) &&
        ["**", "_", "`"].includes(chunk.slice(0, k))
      )
        el(
          preview,
          k === 2 ? "strong" : chunk[0] === "_" ? "em" : "code",
          chunk.slice(k, -k),
        );
      else preview.append(chunk);
    }
  };
  x.oninput();
  return x;
}
function wizard(inputs, submit, view) {
  const steps = [
    ...new Set(
      arranged(model(), resource().fields).map(
        (f) => spec(f).step || "Details",
      ),
    ),
  ];
  const groups = inputs.map((x) => x.closest(".special,label"));
  let pos = 0;
  const title = el(form, "p");
  for (const f of arranged(model(), resource().fields))
    form.append(groups[resource().fields.indexOf(f)]);
  form.insertBefore(title, form.children[1]);
  function valid() {
    for (let i = 0; i < inputs.length; i++) {
      if (groups[i].hidden) continue;
      const x = inputs[i];
      for (const control of groups[i].querySelectorAll("input,textarea,select"))
        if (!control.reportValidity()) return false;
      if (x.required && (!x.value.trim() || x.value === "[]")) {
        title.textContent = "Required · " + resource().fields[i];
        return false;
      }
    }
    return true;
  }
  show("Save", () => {
    if (!valid()) return;
    if (pos < steps.length - 1) {
      pos++;
      draw();
    } else submit();
  });
  form.noValidate = true;
  const back = button($("form section"), "Back", () => {
    pos--;
    draw();
  });
  $("form section").insertBefore(back, $("form .primary"));
  function draw() {
    title.textContent =
      steps.length > 1
        ? pos + 1 + " / " + steps.length + " · " + steps[pos]
        : "";
    back.hidden = !pos;
    groups.forEach(
        (g, i) =>
        (g.hidden =
          !fieldVisible(resource().fields[i],view) || (spec(resource().fields[i]).step || "Details") !== steps[pos]),
    );
    $("form .primary").textContent = pos === steps.length - 1 ? "Save" : "Next";
    dialog.scrollTop = 0;
  }
  draw();
}
let serverPage = 0,
  hasMore = false,
  full = false,
  selected = new Set();
function writable(r) {
  const m = cfg.models?.[r.name] || {};
  return (
    role !== "viewer" && (!m.key || (m.writable && cfg.database !== "mongodb"))
  );
}
async function mutate(i, method, record) {
  if (live) return api(method, record, resources[i].name);
  if (method === "POST")
    rows[i].unshift({ ...record, id: crypto.randomUUID() });
  if (method === "DELETE") rows[i] = rows[i].filter((r) => r.id !== record.id);
  if (method === "PUT")
    rows[i] = rows[i].map((r) => (r.id === record.id ? record : r));
}
async function batch(items, action) {
  if (
    busy ||
    !items.length ||
    !confirm((action?.label || "Delete") + " · " + items.length + " record(s)?")
  )
    return;
  busy = true;
  let done = 0,
    reason = "";
  try {
    for (const item of items) {
      if (action?.callback) {
        if (!live || !cfg.native) throw Error("Requires a native host");
        await api(
          "POST",
          { id: item.id },
          resource().name + "/actions/" + action.callback,
        );
      } else if (action) {
        const i = resource().fields.indexOf(action.field);
        if (i < 0) throw Error("Unknown action field");
        const values = [...item.values];
        values[i] = String(action.value);
        await mutate(index, "PUT", { ...item, values });
      } else await mutate(index, "DELETE", { id: item.id });
      done++;
    }
  } catch (e) {
    reason = e.message;
  }
  await load();
  notice(done + " of " + items.length + " updated");
  $("#error").textContent =
    done + " of " + items.length + " updated. " + reason;
}
const incoming = () =>
  resources.flatMap((r, j) =>
    r.fields.flatMap((f, k) =>
      cfg.models?.[r.name]?.form?.[f]?.reference === resource().name
        ? [{ r, j, k }]
        : [],
    ),
  );
async function relationships(parent) {
  if (busy) return;
  busy = true;
  start("Related · " + parent.values[0]);
  try {
    for (const { r, j, k } of incoming()) {
      const fields = cfg.models[r.name].form;
      const all = live ? await api("GET", undefined, r.name) : rows[j];
      const linked = all.filter((row) => row.values[k] === parent.id);
      const other = 1 - k;
      const target =
        r.fields.length === 2 ? fields[r.fields[other]]?.reference : null;
      const ti = resources.findIndex((res) => res.name === target);
      const options =
        ti < 0 ? [] : live ? await api("GET", undefined, target) : rows[ti];
      const box = el(form, "div");
      box.className = "special";
      el(box, "strong", r.name + " · " + linked.length);
      const apply = async (method, rec) => {
        if (busy) return;
        busy = true;
        try {
          await mutate(j, method, rec);
          dialog.close();
          busy = false;
          await relationships(parent);
        } catch (e) {
          $("form p").textContent = e.message;
        } finally {
          busy = false;
        }
      };
      for (const item of linked) {
        const line = el(box, "div");
        line.className = "inline";
        el(
          line,
          "span",
          options.find((o) => o.id === item.values[other])?.values[0] ||
            item.values
              .filter((_, i) => i !== k)
              .join(" · ")
              .slice(0, 60),
        );
        if (!writable(r)) continue;
        if (target && role === "admin")
          button(line, "Detach", () => apply("DELETE", { id: item.id }));
        if (!target) button(line, "Edit", () => openChild(j, item));
      }
      if (writable(r)) {
        if (target && ti >= 0) {
          const list = el(box, "select");
          for (const opt of options)
            if (!linked.some((x) => x.values[other] === opt.id))
              list.add(new Option(opt.values[0], opt.id));
          if (list.length)
            button(box, "Attach", () => {
              const values = [];
              values[k] = parent.id;
              values[other] = list.value;
              apply("POST", { values });
            });
        } else if (!target)
          button(box, "+ New " + r.name, () =>
            openChild(j, null, { [r.fields[k]]: parent.id }),
          );
      }
    }
    show("Done", () => dialog.close());
  } catch (e) {
    $("#error").textContent = e.message;
  } finally {
    busy = false;
  }
}
async function openChild(j, rec, defaults = {}) {
  dialog.close();
  index = j;
  hidden = [];
  sort = -1;
  search.value = "";
  filter.replaceChildren();
  await load();
  await edit(rec, defaults);
}
function toolsForRows(editable) {
  const controls = $("#batch");
  controls.replaceChildren();
  if(pkSlots.mount("toolbar",controls,{editable,role,selected:new Set(selected)}))return;
  if (live) {
    button(
      controls,
      full ? "Use server pages" : "Load all for search & export",
      () => {
        if (!busy) {
          full = !full;
          search.value = "";
          filter.replaceChildren();
          load();
        }
      },
    );
    el(
      controls,
      "span",
      full ? "All records" : "Search, totals and export cover this page",
    );
  }
  if (!editable) return;
  for (const action of model().resourceActions || [])
    button(controls, action.label, () => pkSlots.invoke(action));
  const items = () => filtered.filter((r) => selected.has(r.id));
  button(controls, "Select matching", () => {
    selected = new Set(filtered.map((r) => r.id));
    render();
  });
  button(controls, "Clear · " + items().length, () => {
    selected.clear();
    render();
  });
  for (const a of model().actions || [])
    if(!pkSlots.has("action:"+a.callback))button(controls, a.label, () => batch(items(), a));
  if (role === "admin")
    button(controls, "Delete selected", () => batch(items()));
}
async function resourceAction(action) {
  if (busy) return;
  busy = true;
  try {
    await api("POST", { payload: {} }, resource().name + "/actions/" + action.callback + "/resource");
    notice(resource().name + " · " + action.label);
    await load();
  } catch (error) {
    $("#error").textContent = error.message;
  } finally {
    busy = false;
  }
}
function customWidgets(widgets, fields) {
  for (const w of model().widgets || []) {
    const card = el(widgets, "article");
    if (w.wide) card.className = "wide";
    paint(card, w, filtered, fields);
  }
}
if (cfg.multi && live) {
  const exit = el($("header"), "form");
  exit.method = "post";
  exit.action = "/logout";
  el(exit, "button", "Sign out");
}
