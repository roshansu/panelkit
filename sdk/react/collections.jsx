"use client";
import React, { useState,useEffect } from "react";
import { Button, Icon, Select, FileUpload, TextInput, usePanel } from "./ui.jsx";
import { Pagination } from "./core.js";
const getId = (r) => r.id;
export function Table(props){
  if(!props.server && (props.exportable || props.viewKey))return <SavedTable {...props}/>;
  return <QueryTable {...props}/>;
}
function SavedTable({
  rows,
  columns,
  rowKey = getId,
  onRowClick,
  onSort,
  sortable = false,
  searchable = false,
  filters = [],
  stacked = false,
  viewKey,
  exportable = false,
  exportFilename = "records.csv",
  paginated = false,
  pageSize = 10,
  bulkActions = [],
  empty = "No records found",
  sortIcon,
  className = "",
  ...props
}) {
  const [q, search] = useState(""),
    [filter, apply] = useState({}),
    [sort, setSort] = useState(null),
    [page, setPage] = useState(0),
    [selected, select] = useState([]);
  const [viewMessage, viewNotice] = useState("");
  useEffect(() => {
    search("");
    apply({});
    setSort(null);
    setPage(0);
    select([]);
    viewNotice("");
    if (!viewKey) return;
    try {
      const saved = JSON.parse(
        localStorage.getItem("panelkit.table." + viewKey),
      );
      if (saved?.version !== 1) return;
      if (typeof saved.search === "string") search(saved.search.slice(0, 256));
      if (
        saved.filters &&
        typeof saved.filters === "object" &&
        !Array.isArray(saved.filters)
      )
        apply(
          Object.fromEntries(
            Object.entries(saved.filters).filter(
              ([k, v]) =>
                filters.some((f) => f.key === k) && typeof v === "string",
            ),
          ),
        );
      if (
        saved.sort &&
        columns.some(
          (c) => (typeof c === "string" ? c : c.key) === saved.sort.key,
        ) &&
        [1, -1].includes(saved.sort.d)
      )
        setSort(saved.sort);
    } catch {
      viewNotice("Saved view unavailable");
    }
  }, [viewKey]);
  function saveView(clear = false) {
    try {
      if (clear) {
        localStorage.removeItem("panelkit.table." + viewKey);
        search("");
        apply({});
        setSort(null);
        reset();
      } else
        localStorage.setItem(
          "panelkit.table." + viewKey,
          JSON.stringify({ version: 1, search: q, filters: filter, sort }),
        );
      viewNotice(clear ? "View reset" : "View saved");
    } catch {
      viewNotice("Browser storage unavailable");
    }
  }
  const cols = columns.map((c) =>
    typeof c === "string" ? { key: c, label: c } : c,
  );
  const get = (r, c) => (c.value ? c.value(r) : r[c.key]);
  let visible =
    searchable || filters.length
      ? rows.filter(
          (r) =>
            (!q ||
              cols.some((c) =>
                String(get(r, c) ?? "")
                  .toLowerCase()
                  .includes(q.toLowerCase()),
              )) &&
            filters.every(
              (f) => !filter[f.key] || String(r[f.key]) === filter[f.key],
            ),
        )
      : rows;
  if (sort && !onSort) {
    const c = cols.find((c) => c.key === sort.key);
    if (c)
      visible = [...visible].sort(
        (a, b) =>
          String(get(a, c) ?? "").localeCompare(
            String(get(b, c) ?? ""),
            undefined,
            { numeric: true },
          ) * sort.d,
      );
  }
  const n = visible.length,
    size = Math.max(1, pageSize),
    p = Math.min(page, Math.max(0, Math.ceil(n / size) - 1));
  const exportRowsData = visible;
  if (paginated) visible = visible.slice(p * size, p * size + size);
  const ids = visible.map(rowKey),
    chosen = visible.filter((r) => selected.includes(rowKey(r)));
  function exportRows() {
    const csvCell = (value) => {
      let text = value == null ? "" : String(value);
      if (/^[\s]*[=+@\-\t\r]/.test(text)) text = "'" + text;
      return '"' + text.replaceAll('"', '""') + '"';
    };
    const csv = [
      cols
        .map((c) => csvCell(typeof c.label === "string" ? c.label : c.key))
        .join(","),
      ...exportRowsData.map((row) =>
        cols.map((c) => csvCell(get(row, c))).join(","),
      ),
    ].join("\r\n");
    const url = URL.createObjectURL(
      new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = exportFilename.endsWith(".csv")
      ? exportFilename
      : exportFilename + ".csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 0);
  }
  function reset() {
    setPage(0);
    select([]);
  }
  return (
    <div {...props} className={"scroll " + className}>
      {(searchable ||
        exportable ||
        viewKey ||
        filters.length > 0 ||
        (bulkActions.length > 0 && chosen.length > 0)) && (
        <div className="pk-row filters">
          {searchable && (
            <TextInput
              type="search"
              aria-label="Search rows"
              placeholder="Search…"
              value={q}
              onChange={(e) => {
                search(e.target.value);
                reset();
              }}
            />
          )}
          {viewKey && (
            <>
              <Button type="button" onClick={() => saveView()}>
                Save view
              </Button>
              <Button type="button" onClick={() => saveView(true)}>
                Reset view
              </Button>
              <span role="status">{viewMessage}</span>
            </>
          )}
          {exportable && (
            <Button type="button" onClick={exportRows}>
              Export CSV
            </Button>
          )}
          {filters.map((f) => (
            <Select
              key={f.key}
              aria-label={f.label}
              value={filter[f.key] ?? ""}
              onChange={(e) => {
                apply({ ...filter, [f.key]: e.target.value });
                reset();
              }}
              options={[{ value: "", label: f.label }, ...f.options]}
            />
          ))}
          {bulkActions.map((a) => (
            <Button
              type="button"
              key={a.label}
              disabled={!chosen.length}
              onClick={() => {
                a.run(chosen);
                select([]);
              }}
            >
              {a.label} ({chosen.length})
            </Button>
          ))}
        </div>
      )}
      <table className={stacked ? "pk-stacked" : undefined}>
        <thead>
          <tr>
            {bulkActions.length > 0 && (
              <th>
                <input
                  aria-label="Select page"
                  type="checkbox"
                  checked={!!ids.length && chosen.length === ids.length}
                  onChange={(e) => select(e.target.checked ? ids : [])}
                />
              </th>
            )}
            {cols.map((c) => (
              <th
                key={c.key}
                aria-sort={
                  sort?.key === c.key
                    ? sort.d === 1
                      ? "ascending"
                      : "descending"
                    : undefined
                }
              >
                {(sortable || onSort) && c.sortable !== false ? (
                  <button
                    type="button"
                    onClick={() => {
                      const d = sort?.key === c.key ? -sort.d : 1;
                      setSort({ key: c.key, d });
                      reset();
                      onSort?.(c.key, d);
                    }}
                  >
                    {c.label ?? c.key}
                    {sortIcon ?? <Icon name="sort" fallback="↕" />}
                  </button>
                ) : (
                  (c.label ?? c.key)
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {visible.map((r) => (
            <tr
              key={rowKey(r)}
              tabIndex={onRowClick ? 0 : undefined}
              onClick={(e) => {
                if (!e.target.closest("input,button,a,select,textarea,label"))
                  onRowClick?.(r);
              }}
              onKeyDown={(e) => {
                if (e.target === e.currentTarget && e.key === "Enter")
                  onRowClick?.(r);
              }}
            >
              {bulkActions.length > 0 && (
                <td>
                  <input
                    type="checkbox"
                    aria-label={"Select " + rowKey(r)}
                    checked={selected.includes(rowKey(r))}
                    onChange={(e) =>
                      select(
                        e.target.checked
                          ? [...selected, rowKey(r)]
                          : selected.filter((k) => k !== rowKey(r)),
                      )
                    }
                  />
                </td>
              )}
              {cols.map((c) => (
                <td key={c.key}>
                  {stacked && (
                    <span aria-hidden="true" className="pk-cell-label">
                      {typeof c.label === "string" ? c.label : c.key}
                    </span>
                  )}
                  {c.render ? c.render(r, get(r, c)) : get(r, c)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {!visible.length && <p className="empty">{empty}</p>}
      {paginated && (
        <Pagination
          page={p}
          total={n}
          size={size}
          onChange={(i) => {
            setPage(i);
            select([]);
          }}
        />
      )}
    </div>
  );
}

function QueryTable({
  rows,
  columns,
  rowKey = getId,
  onRowClick,
  onSort,
  server,
  onQueryChange,
  sortable = false,
  searchable = false,
  filters = [],
  stacked = false,
  paginated = false,
  pageSize = 10,
  bulkActions = [],
  empty,
  sortIcon,
  className = "",
  ...props
}) {
  const { t } = usePanel();
  empty ??= t?.("table.empty", "No records found") ?? "No records found";
  const [q, search] = useState(""),
    [filter, apply] = useState({}),
    [sort, setSort] = useState(null),
    [page, setPage] = useState(0),
    [selected, select] = useState([]);
  const cols = columns.map((c) =>
    typeof c === "string" ? { key: c, label: c } : c,
  );
  const get = (r, c) => (c.value ? c.value(r) : r[c.key]);
  let visible = server ? rows : searchable || filters.length
      ? rows.filter(
          (r) =>
            (!q ||
              cols.some((c) =>
                String(get(r, c) ?? "")
                  .toLowerCase()
                  .includes(q.toLowerCase()),
              )) &&
            filters.every(
              (f) => !filter[f.key] || String(r[f.key]) === filter[f.key],
            ),
        )
      : rows;
  if (sort && !onSort && !server) {
    const c = cols.find((c) => c.key === sort.key);
    if (c)
      visible = [...visible].sort(
        (a, b) =>
          String(get(a, c) ?? "").localeCompare(
            String(get(b, c) ?? ""),
            undefined,
            { numeric: true },
          ) * sort.d,
      );
  }
  const n = server?.total ?? visible.length,
    size = Math.max(1, server?.pageSize ?? pageSize),
    p = server?.page ?? Math.min(page, Math.max(0, Math.ceil(n / size) - 1));
  if (paginated && !server) visible = visible.slice(p * size, p * size + size);
  const ids = visible.map(rowKey),
    chosen = visible.filter((r) => selected.includes(rowKey(r)));
  function reset() {
    setPage(0);
    select([]);
  }
  function notifyQuery(next = {}) {
    if (!server) return;
    const nextSort = next.sort ?? sort;
    onQueryChange?.({
      search: next.search ?? q,
      filters: next.filters ?? filter,
      sort: nextSort ? { field: String(nextSort.key), order: nextSort.d === 1 ? "asc" : "desc" } : null,
      page: next.page ?? 0,
      pageSize: size,
    });
  }
  return (
    <div {...props} className={"scroll " + className}>
      {(searchable ||
        filters.length > 0 ||
        (bulkActions.length > 0 && chosen.length > 0)) && (
        <div className="pk-row filters">
          {searchable && (
            <TextInput
              type="search"
              aria-label={t?.("table.searchLabel", "Search rows") ?? "Search rows"}
              placeholder={t?.("table.search", "Search…") ?? "Search…"}
              value={q}
              onChange={(e) => {
                search(e.target.value);
                reset();
                notifyQuery({ search: e.target.value });
              }}
            />
          )}
          {filters.map((f) => (
            <Select
              key={f.key}
              aria-label={f.label}
              value={filter[f.key] ?? ""}
              onChange={(e) => {
                const next = { ...filter, [f.key]: e.target.value };
                apply(next);
                reset();
                notifyQuery({ filters: next });
              }}
              options={[{ value: "", label: f.label }, ...f.options]}
            />
          ))}
          {bulkActions.map((a) => (
            <Button
              type="button"
              key={a.label}
              disabled={!chosen.length}
              onClick={() => {
                a.run(chosen);
                select([]);
              }}
            >
              {a.label} ({chosen.length})
            </Button>
          ))}
        </div>
      )}
      <table className={stacked ? "pk-stacked" : undefined}>
        <thead>
          <tr>
            {bulkActions.length > 0 && (
              <th>
                <input
                  aria-label="Select page"
                  type="checkbox"
                  checked={!!ids.length && chosen.length === ids.length}
                  onChange={(e) => select(e.target.checked ? ids : [])}
                />
              </th>
            )}
            {cols.map((c) => (
              <th
                key={c.key}
                aria-sort={
                  sort?.key === c.key
                    ? sort.d === 1
                      ? "ascending"
                      : "descending"
                    : undefined
                }
              >
                {(sortable || onSort || (server && onQueryChange)) && c.sortable !== false ? (
                  <button
                    type="button"
                    onClick={() => {
                      const d = sort?.key === c.key ? -sort.d : 1;
                      setSort({ key: c.key, d });
                      reset();
                      onSort?.(c.key, d);
                      notifyQuery({ sort: { key: c.key, d } });
                    }}
                  >
                    {c.label ?? c.key}
                    {sortIcon ?? <Icon name="sort" fallback="↕" />}
                  </button>
                ) : (
                  (c.label ?? c.key)
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {visible.map((r) => (
            <tr
              key={rowKey(r)}
              tabIndex={onRowClick ? 0 : undefined}
              onClick={(e) => {
                if (!e.target.closest("input,button,a,select,textarea,label"))
                  onRowClick?.(r);
              }}
              onKeyDown={(e) => {
                if (e.target === e.currentTarget && e.key === "Enter")
                  onRowClick?.(r);
              }}
            >
              {bulkActions.length > 0 && (
                <td>
                  <input
                    type="checkbox"
                    aria-label={"Select " + rowKey(r)}
                    checked={selected.includes(rowKey(r))}
                    onChange={(e) =>
                      select(
                        e.target.checked
                          ? [...selected, rowKey(r)]
                          : selected.filter((k) => k !== rowKey(r)),
                      )
                    }
                  />
                </td>
              )}
              {cols.map((c) => (
                <td key={c.key}>
                  {stacked && (
                    <span aria-hidden="true" className="pk-cell-label">
                      {typeof c.label === "string" ? c.label : c.key}
                    </span>
                  )}
                  {c.render ? c.render(r, get(r, c)) : get(r, c)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {!visible.length && <p className="empty">{empty}</p>}
      {paginated && (
        <Pagination
          page={p}
          total={n}
          size={size}
          onChange={(i) => {
            setPage(i);
            select([]);
            notifyQuery({ page: i });
          }}
        />
      )}
    </div>
  );
}

export function RelationshipManager({
  title,
  rows = [],
  columns = [],
  total = rows.length,
  page = 0,
  pageSize = 10,
  filters = [],
  onQueryChange,
  onAttach,
  onCreate,
  onEdit,
  onDetach,
  onDelete,
  empty,
  className = "",
}) {
  const { t } = usePanel();
  title ??= t?.("relationship.title", "Related records") ?? "Related records";
  empty ??= t?.("relationship.empty", "No related records found") ?? "No related records found";
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const run = async (callback, row) => {
    if (!callback || pending) return;
    setPending(true);
    setError("");
    try {
      await callback(row);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Relationship action failed");
    } finally {
      setPending(false);
    }
  };
  const actionColumn = {
    key: "__panelkit_actions",
    label: t?.("actions.label", "Actions") ?? "Actions",
    sortable: false,
    render: (row) => (
      <div className="pk-row">
        {onEdit && <Button type="button" disabled={pending} onClick={() => run(onEdit, row)}>{t?.("actions.edit", "Edit") ?? "Edit"}</Button>}
        {onDetach && <Button type="button" disabled={pending} onClick={() => run(onDetach, row)}>{t?.("relationship.detach", "Detach") ?? "Detach"}</Button>}
        {onDelete && <Button type="button" className="danger" disabled={pending} onClick={() => run(onDelete, row)}>{t?.("actions.delete", "Delete") ?? "Delete"}</Button>}
      </div>
    ),
  };
  return (
    <section className={`pk-relationship-manager ${className}`} aria-label={title}>
      <div className="pk-row pk-relation-actions">
        <h2>{title}</h2>
        {onAttach && <Button type="button" disabled={pending} onClick={() => run(onAttach)}>{t?.("relationship.attach", "Attach existing") ?? "Attach existing"}</Button>}
        {onCreate && <Button type="button" disabled={pending} onClick={() => run(onCreate)}>{t?.("relationship.create", "Create related") ?? "Create related"}</Button>}
      </div>
      {error && <p role="alert">{error}</p>}
      <Table
        rows={rows}
        stacked
        columns={onEdit || onDetach || onDelete ? [...columns, actionColumn] : columns}
        sortable={Boolean(onQueryChange)}
        searchable={Boolean(onQueryChange)}
        filters={filters}
        paginated={Boolean(onQueryChange)}
        server={onQueryChange ? { total, page, pageSize } : undefined}
        onQueryChange={onQueryChange}
        empty={empty}
      />
    </section>
  );
}

export function AuditLog({ events = [], empty, className = "", ...props }) {
  const { t } = usePanel();
  const label = (key, fallback) => t?.(`audit.${key}`, fallback) ?? fallback;
  const columns = [
    { key: "occurredAt", label: label("time", "Time"), value: (event) => event.occurredAt ?? event.time ?? "" },
    { key: "actor", label: label("actor", "Actor") },
    { key: "operation", label: label("operation", "Operation") },
    { key: "resource", label: label("resource", "Resource") },
    { key: "recordId", label: label("record", "Record"), value: (event) => event.recordId ?? event.id ?? "" },
    { key: "changes", label: label("changes", "Changes"), sortable: false, render: (event) => {
      if (event.before === undefined && event.after === undefined) return "—";
      return <details className="pk-audit-details">
        <summary>{label("viewChanges", "View changes")}</summary>
        <div className="pk-audit-diff">
          {event.before !== undefined && <div key="before"><strong>{label("before", "Before")}</strong><pre>{JSON.stringify(event.before, null, 2)}</pre></div>}
          {event.after !== undefined && <div key="after"><strong>{label("after", "After")}</strong><pre>{JSON.stringify(event.after, null, 2)}</pre></div>}
        </div>
      </details>;
    } },
  ];
  const rows = events.map((event, index) => ({
    ...event,
    id: event.id ?? `${event.occurredAt ?? event.time ?? "event"}:${event.resource ?? ""}:${event.recordId ?? event.id ?? index}:${index}`,
  }));
  return <section {...props} className={`pk-audit-log ${className}`} aria-label={label("title", "Audit history")}>
    <Table rows={rows} columns={columns} empty={empty ?? label("empty", "No audit events")} />
  </section>;
}

export function Calendar({
  value,
  onChange,
  events = [],
  locale,
  renderDay,
  ...props
}) {
  const { locale: panelLocale } = usePanel();
  locale ??= panelLocale ?? "en-US";
  const [cursor, set] = useState(
    () => new Date(value ? value + "T12:00:00" : Date.now()),
  );
  const y = cursor.getFullYear(),
    m = cursor.getMonth(),
    offset = new Date(y, m, 1).getDay();
  const fmt = (date, options) => date.toLocaleDateString(locale, options);
  const shift = (n) => set(new Date(y, m + n, 1));
  return (
    <div {...props}>
      <div className="pk-row">
        <Button
          type="button"
          aria-label="Previous month"
          onClick={() => shift(-1)}
        >
          ‹
        </Button>
        <b aria-live="polite">
          {fmt(cursor, { year: "numeric", month: "long" })}
        </b>
        <Button type="button" aria-label="Next month" onClick={() => shift(1)}>
          ›
        </Button>
      </div>
      <div className="pk-month">
        {Array.from({ length: 7 }, (_, i) => (
          <b key={i}>{fmt(new Date(2023, 0, 1 + i), { weekday: "short" })}</b>
        ))}
        {Array.from({ length: new Date(y, m + 1, 0).getDate() }, (_, i) => {
          const day = [
              y,
              String(m + 1).padStart(2, "0"),
              String(i + 1).padStart(2, "0"),
            ].join("-"),
            list = events.filter((e) => e.date === day);
          return (
            <button
              type="button"
              key={day}
              style={{ gridColumn: i === 0 ? offset + 1 : undefined }}
              aria-label={day}
              aria-pressed={day === value}
              onClick={() => onChange(day)}
            >
              {renderDay ? (
                renderDay(day, list)
              ) : (
                <>
                  {i + 1}
                  {list.map((e, k) => (
                    <small key={k}>{e.title}</small>
                  ))}
                </>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
function drag(e, i) {
  e.dataTransfer.setData("application/x-panelkit-index", String(i));
}
function drop(e, items, move) {
  e.preventDefault();
  const s = e.dataTransfer.getData("application/x-panelkit-index");
  if (/^\d+$/.test(s) && +s < items.length) move(+s);
}
export function Kanban({
  columns,
  items,
  onChange,
  renderItem = (item) => item.title,
  ...props
}) {
  const move = (i, column) =>
    onChange(items.map((r, j) => (j === i ? { ...r, column } : r)));
  return (
    <div {...props} className={"pk-board " + (props.className || "")}>
      {columns.map((c) => (
        <section
          key={c.id}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => drop(e, items, (i) => move(i, c.id))}
        >
          <h3>{c.label}</h3>
          {items.map(
            (r, i) =>
              r.column === c.id && (
                <article key={r.id} draggable onDragStart={(e) => drag(e, i)}>
                  {renderItem(r)}
                  <Select
                    aria-label={"Move " + r.title}
                    value={c.id}
                    onChange={(e) => move(i, e.target.value)}
                    options={columns.map((x) => ({
                      value: x.id,
                      label: x.label,
                    }))}
                  />
                </article>
              ),
          )}
        </section>
      ))}
    </div>
  );
}
export function MediaManager({
  items,
  onUpload,
  onRemove,
  onSelect,
  renderItem,
  ...props
}) {
  return (
    <div {...props}>
      {onUpload && (
        <FileUpload
          multiple
          accept="image/*"
          label="Upload media"
          onFiles={onUpload}
        />
      )}
      <div className="pk-gallery">
        {items.map((item) => (
          <article key={item.id}>
            <button type="button" onClick={() => onSelect?.(item)}>
              {renderItem ? (
                renderItem(item)
              ) : (
                <>
                  <img loading="lazy" src={item.src} alt={item.name} />
                  {item.name}
                </>
              )}
            </button>
            {onRemove && (
              <Button
                type="button"
                aria-label={"Remove " + item.name}
                onClick={() => onRemove(item)}
              >
                Remove
              </Button>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
export function FormBuilder({
  fields,
  onChange,
  types = ["text", "number", "date", "email", "textarea", "select"],
  ...props
}) {
  function update(i, patch) {
    onChange(fields.map((f, j) => (i === j ? { ...f, ...patch } : f)));
  }
  function move(i, j) {
    const next = fields.slice();
    next.splice(j, 0, ...next.splice(i, 1));
    onChange(next);
  }
  return (
    <div {...props}>
      {fields.map((f, i) => (
        <div
          className="pk-row"
          key={f.id}
          draggable
          onDragStart={(e) => drag(e, i)}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => drop(e, fields, (j) => move(j, i))}
        >
          <TextInput
            aria-label="Field label"
            value={f.label}
            onChange={(e) => update(i, { label: e.target.value })}
          />
          <Select
            aria-label="Field type"
            options={types}
            value={f.type}
            onChange={(e) => update(i, { type: e.target.value })}
          />
          {f.type === "select" && (
            <TextInput
              aria-label="Comma separated options"
              value={f.options?.join(",") ?? ""}
              onChange={(e) =>
                update(i, { options: e.target.value.split(",") })
              }
            />
          )}
          <label>
            <input
              type="checkbox"
              checked={!!f.required}
              onChange={(e) => update(i, { required: e.target.checked })}
            />
            Required
          </label>
          <Button
            type="button"
            disabled={!i}
            aria-label="Move up"
            onClick={() => move(i, i - 1)}
          >
            ↑
          </Button>
          <Button
            type="button"
            disabled={i === fields.length - 1}
            aria-label="Move down"
            onClick={() => move(i, i + 1)}
          >
            ↓
          </Button>
          <Button
            type="button"
            onClick={() => onChange(fields.filter((x) => x !== f))}
          >
            Remove
          </Button>
        </div>
      ))}
      <Button
        type="button"
        className="primary"
        onClick={() =>
          onChange([
            ...fields,
            {
              type: types[0],
              id:
                crypto.randomUUID?.() ??
                crypto.getRandomValues(new Uint32Array(4)).join("-"),
              label: "New field",
            },
          ])
        }
      >
        Add field
      </Button>
    </div>
  );
}
export function SchemaFields({ fields, renderField, view, role, ...props }) {
  const operation = view === "list" || view === "detail" ? "read" : view === "create" ? "create" : view === "edit" ? "update" : view === "filter" ? "filter" : undefined;
  const visibleFields = view ? fields.filter((field) => field.views?.[view] !== false && (!role || !operation || !field.access?.[operation] || field.access[operation].includes(role))) : fields;
  return (
    <div {...props} className={"fields " + (props.className || "")}>
      {visibleFields.map((f) => {
        const Input =
          f.type === "select"
            ? Select
            : f.type === "textarea"
              ? "textarea"
              : TextInput;
        return (
          <React.Fragment key={f.id}>
            {renderField?.(f) ?? (
              <label>
                {f.label}
                <Input
                  aria-label={f.label}
                  name={f.id}
                  required={f.required}
                  {...(Input === Select
                    ? { options: f.options ?? [] }
                    : Input === TextInput
                      ? { type: f.type }
                      : {})}
                />
              </label>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}
