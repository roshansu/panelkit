import React, { useState, useEffect, useId } from "react";
import * as UI from "@panelkiit/react";

// Only trusted application code should define the component tree.
// Render untrusted values as data, never as HTML or executable callbacks.
function local(url) {
  return (
    typeof url === "string" &&
    url.startsWith("/") &&
    !url.startsWith("//") &&
    new URL(url, location.origin).origin === location.origin
  );
}
function Resource({ p }) {
  const [paused, set] = useState(false);
  const url = local(p.url)
    ? p.url
    : "data:application/json," +
      encodeURIComponent(
        p.simulateError ? "invalid" : JSON.stringify(p.data ?? []),
      );
  const { loading, error, data, refresh } = UI.useResource(
    paused ? null : url,
    { delay: p.delay },
  );
  return (
    <UI.Widget>
      <output>
        {paused
          ? "Paused"
          : loading
            ? "Loading…"
            : error
              ? "Could not load resource"
              : JSON.stringify(data)}
      </output>
      <div className="pk-row">
        <UI.Button onClick={refresh}>Refresh</UI.Button>
        <UI.Button onClick={() => set(!paused)}>
          {paused ? "Resume" : "Pause"}
        </UI.Button>
      </div>
    </UI.Widget>
  );
}
function Field({ kind, p }) {
  const FieldType = UI[kind];
  const [value, set] = useState(p.initial ?? p.value ?? "");
  return (
    <FieldType
      label={p.label}
      name={p.name}
      value={value}
      onChange={(e) => set(e.target.value)}
      type={kind === "TextInput" ? p.type : undefined}
      options={kind === "Select" ? p.options : undefined}
      rows={kind === "TextArea" ? p.rows : undefined}
      placeholder={p.placeholder}
      disabled={p.disabled}
      maxLength={p.maxLength}
      required={p.required}
    />
  );
}
function Media({ p }) {
  const [items, set] = useState(p.items ?? []),
    [name, pick] = useState("");
  function upload(files) {
    for (const file of files) {
      if (!/^image\/(png|jpeg|webp)$/.test(file.type) || file.size > 5000000) {
        pick("Choose a PNG, JPEG or WebP up to 5 MB");
        continue;
      }
      const reader = new FileReader();
      reader.onload = () =>
        set((old) => [
          ...old,
          { id: crypto.randomUUID(), name: file.name, src: reader.result },
        ]);
      reader.readAsDataURL(file);
    }
  }
  return (
    <>
      <UI.MediaManager
        items={items}
        onSelect={(m) => pick(m.name)}
        onRemove={
          p.allowRemove === false
            ? undefined
            : (m) => {
                set(items.filter((x) => x.id !== m.id));
                pick("");
              }
        }
        onUpload={p.allowUpload === false ? undefined : upload}
      />
      <output>{name}</output>
    </>
  );
}
function Node({ node }) {
  const { kind, props: p, children = [] } = node;
  const nodes = children.map((c, i) => <Node key={i} node={c} />);
  const [state, set] = useState(p.initial ?? null),
    [notice, tell] = useState(""),
    panel = UI.usePanel();
  const close = () => set(false);
  const text = children.length ? nodes : p.text;
  const title = p.title ?? p.heading;
  const icon =
    p.symbol === "Star"
      ? "★"
      : p.symbol === "Diamond"
        ? "◆"
        : p.symbol === "Heart"
          ? "♥"
          : p.symbol;
  const style = { ...p.style };
  const id = useId();
  function emit(action, value) {
    document.dispatchEvent(
      new CustomEvent("panelkit:action", {
        detail: { action, value, id: p.id ?? id },
      }),
    );
  }
  const submit = (data) => {
    const values = Object.fromEntries(data);
    emit(p.event ?? "submit", values);
    tell("Submitted");
  };
  function buttonClick() {
    if (local(p.href)) {
      location.assign(p.href);
      return;
    }
    emit(p.event ?? "click", p.value);
    set(Number(state ?? 0) + 1);
  }
  switch (kind) {
    case "AdminPanel":
      return <>{text}</>;
    case "usePanel":
      return (
        <UI.Widget>
          <h2>{panel.brand}</h2>
          {p.showTheme && <p>Theme: {panel.theme}</p>}
        </UI.Widget>
      );
    case "useResource":
      return <Resource p={p} />;
    case "RelationshipManager": {
      const query=state??{page:0,pageSize:p.pageSize??10,search:""};
      const columns=p.columns.map(key=>({key,label:key}));
      const rows=p.rows.filter(row=>p.columns.some(key=>String(row[key]).toLowerCase().includes(query.search.toLowerCase())));
      if(query.sort)rows.sort((a,b)=>String(a[query.sort.field]).localeCompare(String(b[query.sort.field]),undefined,{numeric:true})*(query.sort.order==="desc"?-1:1));
      const start=query.page*query.pageSize;
      return <UI.RelationshipManager title={title} columns={columns} rows={rows.slice(start,start+query.pageSize)}
        total={rows.length} page={query.page} pageSize={query.pageSize} onQueryChange={set}
        onEdit={row=>emit("edit",row.id)}
        onAttach={p.allowAttach?()=>emit("attach",null):undefined}
        onCreate={p.allowCreate?()=>emit("create",null):undefined}
        onDetach={p.allowDetach?row=>emit("detach",row.id):undefined}
        onDelete={p.allowDelete?row=>emit("delete",row.id):undefined}/>;
    }
    case "Table":
      return (
        <UI.Card>
          <UI.Table
            stacked={p.stacked}
            rows={p.rows ?? []}
            rowKey={(r) => r[p.rowKey ?? "id"]}
            columns={p.columns ?? Object.keys(p.rows?.[0] ?? {})}
            searchable={p.searchable}
            sortable={p.sortable}
            paginated={p.paginated ?? !!p.pageSize}
            pageSize={p.pageSize}
            filters={p.filters ?? []}
            bulkActions={(p.bulkActions ?? []).map((label) => ({
              label,
              run: (rows) => {
                emit(label, rows);
                tell(rows.length + " selected");
              },
            }))}
            onRowClick={p.rowAction ? (r) => emit(p.rowAction, r) : undefined}
          />
          {notice && <output>{notice}</output>}
        </UI.Card>
      );
    case "Pagination": {
      const page = state ?? 0,
        size = p.pageSize ?? 10,
        items = p.items ?? [];
      return (
        <UI.Widget>
          {items.slice(page * size, (page + 1) * size).map((x, i) => (
            <p key={i}>{x}</p>
          ))}
          <UI.Pagination
            page={page}
            size={size}
            total={p.total ?? items.length}
            compact={p.compact}
            onChange={(x) => {
              set(x);
              emit("page", x);
            }}
          />
        </UI.Widget>
      );
    }
    case "VirtualList":
      return (
        <UI.VirtualList
          items={
            p.items ??
            Array.from(
              { length: p.count ?? 0 },
              (_, i) => (p.prefix ?? "") + (i + 1),
            )
          }
          height={p.height ?? 240}
          rowHeight={p.rowHeight ?? 44}
          overscan={p.overscan}
          renderRow={(item) => (
            <div style={{ padding: 10, borderBottom: "1px solid var(--line)" }}>
              {item}
            </div>
          )}
        />
      );
    case "Avatar":
      return (
        <div className="pk-row">
          <UI.Avatar
            name={p.name}
            palette={p.palette}
            style={{ width: p.size, height: p.size, ...style }}
          />
          {p.name}
        </div>
      );
    case "Badge":
      return (
        <UI.Badge
          value={p.value}
          style={{
            textTransform: p.uppercase ? "uppercase" : "none",
            ...style,
          }}
        >
          {text}
        </UI.Badge>
      );
    case "Dashboard":
      return (
        <UI.Dashboard
          style={{
            gridTemplateColumns: p.columns
              ? "repeat(auto-fit,minmax(min(100%,max(145px,calc(100% / " +
                p.columns +
                " - 18px))),1fr))"
              : undefined,
            ...style,
          }}
        >
          {nodes}
        </UI.Dashboard>
      );
    case "Card":
    case "Widget": {
      const Box = UI[kind];
      return (
        <Box style={{ padding: p.padding ?? 20, ...style }}>
          {title && <h2>{title}</h2>}
          {text}
          {p.progress != null && (
            <>
              <progress
                style={{ width: "100%", accentColor: "var(--accent)" }}
                max="100"
                value={p.progress}
              />
              {p.progress}%
            </>
          )}
        </Box>
      );
    }
    case "StatCard":
      return (
        <UI.StatCard
          title={title}
          value={p.value}
          data={p.data}
          color={p.color}
          icon={p.icon}
          trend={p.trend && <b>{p.trend}</b>}
          style={style}
        >
          {text}
        </UI.StatCard>
      );
    case "Chart":
      return (
        <UI.Chart
          data={p.data ?? []}
          type={p.type}
          title={title}
          labels={p.labels}
          prior={p.prior}
          format={(n) => (p.currency ?? "") + n}
          style={style}
        />
      );
    case "DonutChart":
      return (
        <>
          <UI.DonutChart
            data={p.data ?? []}
            title={title}
            label={p.label}
            onSelect={(s) => {
              tell(s.name + " · " + s.n);
              emit("select", s);
            }}
          />
          <output>{notice}</output>
        </>
      );
    case "Spark":
      return (
        <div
          style={{
            position: "relative",
            isolation: "isolate",
            width: "100%",
            height: 100,
            maxWidth: p.width,
            ...style,
          }}
        >
          <UI.Spark data={p.data ?? []} color={p.color} />
        </div>
      );
    case "Form":
      return (
        <UI.Form
          {...(local(p.action)
            ? { action: p.action, method: "post", onSubmit: () => {} }
            : { onValues: submit })}
          style={style}
        >
          {title && <h2>{title}</h2>}
          {nodes}
          {p.submitLabel && (
            <UI.Button className="primary">{p.submitLabel}</UI.Button>
          )}
          <output>{notice}</output>
        </UI.Form>
      );
    case "TextInput":
    case "TextArea":
    case "Select":
      return <Field kind={kind} p={p} />;
    case "FileUpload":
      return (
        <>
          <UI.FileUpload
            name={p.name}
            label={p.label}
            multiple={p.multiple}
            accept={p.accept}
            maxBytes={(p.maxMB ?? 5) * 1048576}
            onFiles={(files) => {
              tell(files.map((f) => f.name).join(", "));
              emit("files", files);
            }}
            onError={tell}
          />
          <output>{notice}</output>
        </>
      );
    case "Repeater":
      return (
        <UI.Repeater
          items={state ?? p.items ?? []}
          onChange={(v) => {
            set(v);
            emit("change", v);
          }}
          min={p.min}
          max={p.max}
          addLabel={p.addLabel}
          renderItem={(v, edit, i) => (
            <UI.TextInput
              name={p.name}
              aria-label={"Row " + (i + 1)}
              value={v}
              onChange={(e) => edit(e.target.value)}
            />
          )}
        />
      );
    case "RichTextEditor":
      return (
        <UI.RichTextEditor
          label={p.label}
          name={p.name}
          value={state ?? ""}
          onChange={set}
        />
      );
    case "FormBuilder":
      return (
        <>
          <UI.FormBuilder
            fields={state ?? p.fields ?? []}
            types={p.types}
            onChange={(fields) => {
              set(fields);
              emit("schema", fields);
            }}
          />
          {p.preview && (
            <UI.Form>
              <UI.SchemaFields fields={state ?? p.fields ?? []} />
            </UI.Form>
          )}
        </>
      );
    case "SchemaFields":
      return <UI.SchemaFields fields={p.fields ?? []} />;
    case "Sidebar":
      return (
        <UI.Sidebar
          items={p.items}
          style={{
            position: "static",
            display: "flex",
            width: "100%",
            ...style,
          }}
          active={state ?? p.items?.[0]?.id}
          onSelect={(v) => {
            set(v);
            emit("navigate", v);
          }}
        >
          {text}
        </UI.Sidebar>
      );
    case "Navbar":
      return (
        <UI.Navbar style={style}>
          {title && <b>{title}</b>}
          {text}
        </UI.Navbar>
      );
    case "Breadcrumbs":
      return <UI.Breadcrumbs items={p.items} separator={p.separator} />;
    case "Tabs":
      return (
        <UI.Tabs
          items={(p.items ?? []).map((t, i) => ({
            ...t,
            content: nodes[i] ?? t.content,
          }))}
          value={state ?? undefined}
          onChange={set}
        />
      );
    case "Button":
      return (
        <UI.Button
          type={p.type ?? "button"}
          className={p.primary ? "primary" : ""}
          disabled={p.disabled}
          style={style}
          onClick={buttonClick}
        >
          {p.label ?? text}
          {p.counter ? " · " + (state ?? 0) : ""}
        </UI.Button>
      );
    case "Icon":
      return (
        <UI.Icon
          name={p.name ?? "symbol"}
          fallback={
            <span
              style={{ fontSize: p.size, color: "var(--accent)", ...style }}
            >
              {icon}
            </span>
          }
        />
      );
    case "Alert":
      return state ? (
        <UI.Button onClick={close}>Show alert</UI.Button>
      ) : (
        <UI.Alert>
          {p.message ?? text}
          {p.dismissible && (
            <UI.Button onClick={() => set(true)}>Dismiss</UI.Button>
          )}
        </UI.Alert>
      );
    case "Notification":
      return (
        <>
          <UI.Button onClick={() => set(true)}>
            {p.label ?? "Show notification"}
          </UI.Button>
          {state && (
            <UI.Notification duration={p.duration} onClose={close}>
              {p.message ?? text}
            </UI.Notification>
          )}
        </>
      );
    case "Drawer":
    case "Modal":
    case "Confirmation": {
      const Dialog = UI[kind];
      return (
        <>
          <UI.Button className="primary" onClick={() => set(true)}>
            {p.trigger ?? "Open " + kind.toLowerCase()}
          </UI.Button>
          {kind === "Confirmation" ? (
            <UI.Confirmation
              title={title}
              open={!!state}
              onClose={close}
              confirmLabel={p.confirmLabel}
              cancelLabel={p.cancelLabel}
              onConfirm={() => {
                close();
                emit(p.event ?? "confirm", true);
                tell("Confirmed");
              }}
            >
              {text}
            </UI.Confirmation>
          ) : (
            <Dialog open={!!state} aria-label={title} onClose={close}>
              {kind === "Drawer" ? (
                <UI.Form
                  className="drawerform"
                  heading={title}
                  description={text}
                  actions={
                    <UI.Button
                      type="button"
                      className="primary"
                      onClick={close}
                    >
                      {p.action ?? "Close"}
                    </UI.Button>
                  }
                />
              ) : (
                <div style={{ padding: 24 }}>
                  <h2>{title}</h2>
                  {text}
                  <UI.Button onClick={close}>{p.action ?? "Close"}</UI.Button>
                </div>
              )}
            </Dialog>
          )}
          <output>{notice}</output>
        </>
      );
    }
    case "Calendar":
      return (
        <>
          <UI.Calendar
            value={state ?? undefined}
            onChange={(day) => {
              set(day);
              emit("date", day);
            }}
            locale={p.locale}
            events={p.events}
          />
          <output>{state}</output>
        </>
      );
    case "Kanban":
      return (
        <UI.Kanban
          columns={p.columns}
          items={state ?? p.items ?? []}
          onChange={(v) => {
            set(v);
            emit("move", v);
          }}
        />
      );
    case "MediaManager":
      return <Media p={p} />;
    default:
      throw Error("Unknown component " + kind);
  }
}
export function NativePage({ nodes }) {
  const [active, setActive] = useState(null);
  const top = nodes[0],
    p = top.props;
  const layout = top.kind === "AdminPanel";
  const items = layout ? p.navigation : null;
  const body = layout ? top.children : nodes;
  const section = active ?? items?.[0]?.id;
  const icons = Object.fromEntries(
    Object.entries(p.icons ?? {}).map(([key, symbol]) => [
      key,
      () => <span>{symbol}</span>,
    ]),
  );
  return (
    <UI.AdminPanel
      className="native"
      theme={p.theme}
      brand={p.brand}
      density={p.density}
      icons={icons}
      tokens={{
        accent: p.accent ?? "#635bff",
        link: p.accent ?? "#635bff",
        radius: (p.radius ?? 15) + "px",
        ...p.tokens,
      }}
      sidebar={
        items?.length ? (
          <UI.Sidebar items={items} active={section} onSelect={setActive} />
        ) : null
      }
      navbar={
        layout ? (
          <UI.Navbar>
            <b>{p.brand}</b>
            {section}
          </UI.Navbar>
        ) : null
      }
    >
      <style>
        {
          ".native .wrap{padding:clamp(12px,4vw,32px);display:grid;gap:16px;min-width:0;align-content:center;min-height:100vh}.native .wrap>*{min-width:0;overflow-wrap:anywhere}.native form>*{margin-block:10px}.native input[type=file]{display:block;width:100%;max-width:100%}.native .pk-gallery article{grid-template-columns:minmax(0,1fr)}.native .spark:only-child{display:block;width:100%;height:100%;inset:0}.native .kpi .spark{display:block}@media(max-width:450px){.native table :is(td,th){padding:10px 4px;font-size:12px}.native .filters input{width:100%}}"
        }
      </style>
      <div
        className={layout ? undefined : "wrap"}
        style={layout ? { display: "grid", gap: 16 } : undefined}
      >
        {body.map((node, i) =>
          !items || !node.props.section || node.props.section === section ? (
            <div key={i} style={{ minWidth: 0 }} data-component={node.kind}>
              <Node node={node} />
            </div>
          ) : null,
        )}
      </div>
    </UI.AdminPanel>
  );
}
