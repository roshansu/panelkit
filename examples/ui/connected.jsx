import { useEffect, useState } from "react";
import {
  AdminPanel,
  Card,
  Table,
  Button,
  Badge,
  Form,
  TextInput,
  Select,
} from "@panelkiit/react";

import config from "./connected-config.jsx";
const {pages={},actions={},fields:inputs={},Toolbar,RowActions,Details,locale,messages={},direction}=config;
export function Connected({ nodes }) {
  const slug=new URLSearchParams(location.search).get("pkPage");
  const Page=Object.hasOwn(pages,slug)&&pages[slug].component;
  const [name, select] = useState(nodes.resources[0]?.name);
  const resource = nodes.resources.find((r) => r.name === name);
  return (
    <AdminPanel locale={locale} messages={messages} dir={direction} className="connected">
      <style>{`
      .connected{min-height:100vh;background:#f4f6fa;color:#19243a;font:15px system-ui}
      .connected main{max-width:1120px;margin:auto;padding:clamp(14px,4vw,52px)}
      .connected header,.connected footer,.connected .tools{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
      .connected header,.connected footer{justify-content:space-between;margin:18px 0}
      .connected h1{font-size:32px;letter-spacing:-1px;margin:0}
      .connected label{display:grid;gap:7px;font-weight:600;margin-bottom:16px}
      .connected :is(input,select,button){padding:10px 14px;border-radius:9px;border:1px solid #d5dcea;background:white;color:inherit;font:inherit}
      .connected button{cursor:pointer}.connected button:hover{border-color:#5051cb}
      .connected button.primary{background:#4442bd;color:white}
      .connected button:disabled{opacity:.5;cursor:default}
      .connected table{width:100%;text-align:left;border-collapse:collapse}
      .connected :is(td,th){padding:14px;border-bottom:1px solid #e6eaf2}
      .connected [role=alert],.connected button.danger{color:#a32640}
      .connected form{max-width:560px;padding:20px 0}
    `}</style>
      <main>
        <header>
          <strong>PanelKit / Workspace</strong>
          <Badge>{nodes.role}</Badge>
        </header>
        {Object.keys(pages).length>0&&<nav><a href={location.pathname}>Records</a>{Object.entries(pages).map(([key,page])=><a key={key} href={"?pkPage="+encodeURIComponent(key)}>{page.label}</a>)}</nav>}
        {Page?<Page panel={nodes}/>:resource ? (
          <>
            {nodes.resources.length > 1 && (
              <label>
                Resource
                <select value={name} onChange={(e) => select(e.target.value)}>
                  {nodes.resources.map((r) => (
                    <option key={r.name}>{r.name}</option>
                  ))}
                </select>
              </label>
            )}
            <Records key={name} panel={nodes} resource={resource} />
          </>
        ) : (
          <p>No resources are available for this account.</p>
        )}
      </main>
    </AdminPanel>
  );
}

function Records({ panel, resource: { name, fields } }) {
  const model = panel.models[name],
    admin = panel.role === "admin";
  const writable =
    panel.role !== "viewer" &&
    (!model.key || (model.writable && panel.database !== "mongodb"));
  const [rows, setRows] = useState([]),
    [draft, edit] = useState(null);
  const viewKey = "panelkit.connected." + panel.account + "." + name;
  const [query, setQuery] = useState(() => {
    try {
      const data = JSON.parse(localStorage.getItem(viewKey));
      return Object.fromEntries(
        Object.entries(data ?? {}).filter(
          ([k, v]) =>
            [
              "sort",
              "direction",
              "searchField",
              "search",
              "filterField",
              "filterValue",
            ].includes(k) &&
            typeof v === "string" &&
            v.length <= 256,
        ),
      );
    } catch {
      return {};
    }
  });
  function changeQuery(next) {
    setQuery(next);
    page(0);
  }
  function remember(clear = false) {
    try {
      if (clear) {
        localStorage.removeItem(viewKey);
        changeQuery({});
      } else localStorage.setItem(viewKey, JSON.stringify(query));
      tell(clear ? "View reset." : "View saved.");
    } catch {
      fail("Browser storage unavailable.");
    }
  }
  const [offset, page] = useState(0),
    [revision, reload] = useState(0);
  const [busy, lock] = useState(true),
    [error, fail] = useState(""),
    [message, tell] = useState("");
  const url =
    location.pathname.replace(/\/?$/, "/") + "api/" + encodeURIComponent(name);
  useEffect(() => {
    const controller = new AbortController();
    lock(true);
    fail("");
    setRows([]);
    fetch(
      url + "?limit=26&offset=" + offset + "&" + new URLSearchParams(query),
      { signal: controller.signal, redirect: "error", cache: "no-store" },
    )
      .then((r) => {
        if (!r.ok) throw Error();
        return r.json();
      })
      .then((data) => {
        if (!Array.isArray(data)) throw Error();
        if (!data.length && offset) page(offset - 25);
        else setRows(data);
      })
      .catch(() => {
        if (!controller.signal.aborted)
          fail("Could not load records. Check your login and refresh.");
      })
      .finally(() => {
        if (!controller.signal.aborted) lock(false);
      });
    return () => controller.abort();
  }, [url, offset, revision, query]);

  async function save(method, body, action) {
    if (busy) return;
    if (
      (action || method === "DELETE") &&
      !confirm((action?.label ?? "Delete") + " #" + body.id + "?")
    )
      return;
    lock(true);
    fail("");
    tell("");
    const headers = { "X-PanelKit": "1", "Content-Type": "application/json" };
    if (panel.csrf) headers[panel.csrf.header] = panel.csrf.value;
    try {
      const response = await fetch(
        url + (action ? "/actions/" + encodeURIComponent(action.callback)+(action.resource?"/resource":"") : ""),
        { method, headers, body: JSON.stringify(body), redirect: "error" },
      );
      if (response.status !== 204) {
        fail(
          {
            400: "Check the field values.",
            401: "Sign in again.",
            403: "Access denied. Check permissions or refresh your session.",
            404: "This record no longer exists.",
          }[response.status] ||
            "Unable to confirm the change. Refresh to check.",
        );
        lock(false);
        return;
      }
      open(null);edit(null);
      tell(
        action
          ? action.label + " completed."
          : method === "DELETE"
            ? "Record deleted."
            : "Record saved.",
      );
      reload((n) => n + 1);
    } catch {
      lock(false);
      fail("Connection lost. Refresh before retrying.");
    }
  }

  const [workflow,open]=useState(null);
  const ActionForm=workflow && actions[workflow.action.callback];
  function invoke(action,row){
    if(actions[action.callback])open({action,row});
    else save("POST",row?{id:row.id}:{payload:{}},action);
  }
  const columns = fields.map((field, i) => ({
    key: i,
    label: field,
    value: (row) => row.values[i],
    render: (row) => row.values[i],
  })).filter(c=>model.form?.[fields[c.key]]?.views?.list!==false);
  if(Details)columns.push({key:"details",label:"Details",render:row=><Details row={row} panel={panel}/>});
  if (writable)
    columns.push({
      key: "actions",
      label: "Actions",
      render: ({ id, values }) => RowActions?<RowActions record={{id,values}} invoke={invoke} edit={edit}/>:(
        <div className="tools">
          <Button
            disabled={busy}
            onClick={() => {
              tell("");
              edit({ id, values });
            }}
          >
            Edit
          </Button>
          {model.actions
            .filter((a) => a.callback)
            .map((a) => (
              <Button
                key={a.callback}
                disabled={busy}
                onClick={() => invoke(a,{id,values})}
              >
                {a.label}
              </Button>
            ))}
          {admin && (
            <Button
              className="danger"
              disabled={busy}
              onClick={() => save("DELETE", { id })}
            >
              Delete
            </Button>
          )}
        </div>
      ),
    });
  return (
    <>
      <header>
        <h1>{messages[name]??name}</h1>
        {Toolbar&&<Toolbar panel={panel} resource={name} invoke={invoke}/>}
        {model.resourceActions?.map(a=><Button key={a.callback} disabled={busy} onClick={()=>invoke({...a,resource:true})}>{a.label}</Button>)}
        {ActionForm&&<ActionForm record={workflow.row} busy={busy} cancel={()=>open(null)} submit={payload=>save("POST",workflow.row?{...payload,id:workflow.row.id}:{payload},workflow.action)}/>}
        <div className="tools">
          {!draft && (
            <Button
              disabled={busy}
              onClick={() => {
                tell("");
                reload((n) => n + 1);
              }}
            >
              Refresh
            </Button>
          )}
          {!draft && writable && (
            <Button
              className="primary"
              disabled={busy}
              onClick={() => {
                tell("");
                edit({ values: fields.map(() => "") });
              }}
            >
              Create
            </Button>
          )}
        </div>
      </header>
      {!draft && (
        <Card>
          <Form
            key={JSON.stringify(query)}
            className="tools"
            onValues={(data) => {
              const next = Object.fromEntries([...data].filter(([, v]) => v));
              if (!next.search) delete next.searchField;
              if (!next.filterValue) delete next.filterField;
              changeQuery(next);
            }}
          >
            <Select
              label="Search field"
              name="searchField"
              options={fields}
              defaultValue={query.searchField}
            />
            <TextInput
              label="Contains"
              name="search"
              maxLength={256}
              defaultValue={query.search}
            />
            <Select
              label="Filter field"
              name="filterField"
              options={fields}
              defaultValue={query.filterField}
            />
            <TextInput
              label="Equals"
              name="filterValue"
              maxLength={256}
              defaultValue={query.filterValue}
            />
            <Select
              label="Sort by"
              name="sort"
              options={[{ value: "", label: "Record ID" }, ...fields]}
              defaultValue={query.sort}
            />
            <Select
              label="Direction"
              name="direction"
              options={["asc", "desc"]}
              defaultValue={query.direction}
            />
            <Button disabled={busy}>Apply</Button>
            <Button type="button" disabled={busy} onClick={() => remember()}>
              Save view
            </Button>
            <Button
              type="button"
              disabled={busy}
              onClick={() => remember(true)}
            >
              Reset view
            </Button>
          </Form>
        </Card>
      )}
      {error && <p role="alert">{error}</p>}
      <p role="status">{busy ? "Working…" : message}</p>
      {draft ? (
        <Card>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              save(draft.id == null ? "POST" : "PUT", draft);
            }}
          >
            <h2>{draft.id == null ? "Create record" : "Edit #" + draft.id}</h2>
            {fields.map((field, i) => {
              const spec = model.form?.[field] ?? {};
              const props = {
                required: !spec.optional,
                disabled: busy,
                value: draft.values[i] ?? "",
                onChange: (e) =>
                  edit({
                    ...draft,
                    values: draft.values.map((v, j) =>
                      j === i ? e.target.value : v,
                    ),
                  }),
              };
              if(spec.views?.[draft.id==null?"create":"edit"]===false)return null;
              const Input=inputs[name+"."+field];
              if(Input)return <Input key={field} {...props} field={field}/>;
              return (
                <label key={field}>
                  {field}
                  {spec.options?.length ? (
                    <select {...props}>
                      <option value="">Choose…</option>
                      {spec.options.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  ) : (
                    <input
                      {...props}
                      type={
                        ["email", "date", "number", "url"].includes(spec.type)
                          ? spec.type
                          : "text"
                      }
                      step="any"
                    />
                  )}
                </label>
              );
            })}
            <div className="tools">
              <button className="primary" disabled={busy}>
                Save
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => {
                  fail("");
                  edit(null);
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </Card>
      ) : (
        <Card>
          <div style={{ overflowX: "auto" }}>
            <Table
              exportable
              exportFilename={name + "-page.csv"}
              rows={rows.slice(0, 25)}
              columns={columns}
              rowKey={(r) => r.id}
              empty={busy ? "Loading…" : "No records"}
            />
          </div>
          <footer>
            <Button
              disabled={busy || !offset}
              onClick={() => page(offset - 25)}
            >
              Previous
            </Button>
            Page {offset / 25 + 1}
            <Button
              disabled={busy || rows.length <= 25}
              onClick={() => page(offset + 25)}
            >
              Next
            </Button>
          </footer>
        </Card>
      )}
    </>
  );
}
