import React, { useEffect, useRef, useState } from "react";
import { AdminPanel, Badge, Button, Card, Modal, usePanel } from "./ui.jsx";

const cx = (...values) => values.filter(Boolean).join(" ");

export function StoreBrand({ brand, mark, caption, className, ...props }) {
  const initials = String(brand ?? "Store").trim().slice(0, 1).toUpperCase();
  return (
    <div {...props} className={cx("pk-brand", className)}>
      <span className="pk-brand-mark" aria-hidden="true">
        {mark ?? initials}
      </span>
      <span className="pk-brand-copy">
        <strong>{brand}</strong>
        {caption && <small>{caption}</small>}
      </span>
    </div>
  );
}

export function ProductImage({
  src,
  alt = "Product image",
  fallback,
  aspectRatio = "1 / 1",
  fit = "cover",
  className,
  onError,
  ...props
}) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);
  return (
    <span
      {...props}
      className={cx("pk-product-image", className)}
      style={{ aspectRatio, ...props.style }}
      role={failed || !src ? "img" : undefined}
      aria-label={failed || !src ? alt : undefined}
    >
      {src && !failed ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          style={{ objectFit: fit }}
          onError={(event) => {
            setFailed(true);
            onError?.(event);
          }}
        />
      ) : (
        <span className="pk-product-fallback" aria-hidden="true">
          {fallback ?? "◇"}
        </span>
      )}
    </span>
  );
}

export function Money({
  value,
  currency = "USD",
  locale,
  compact = false,
  ...props
}) {
  const panel = usePanel();
  locale ??= panel.locale ?? "en-US";
  const amount = Number(value);
  const formatted = Number.isFinite(amount)
    ? new Intl.NumberFormat(locale, {
        style: "currency",
        currency,
        notation: compact ? "compact" : "standard",
        maximumFractionDigits: 2,
      }).format(amount)
    : "—";
  return (
    <span {...props} className={cx("pk-money", props.className)}>
      {formatted}
    </span>
  );
}

const statusTone = (value) => {
  const key = String(value ?? "").trim().toLowerCase();
  if (["cancelled", "canceled", "refund", "refunded", "failed", "inactive", "sold out", "expired", "rejected", "error", "unavailable"].includes(key)) return "danger";
  if (["paid", "complete", "completed", "delivered", "active", "available", "in stock", "ready", "approved", "success", "fulfilled", "shipped"].includes(key)) return "success";
  if (["pending", "processing", "low stock", "review", "scheduled", "draft", "awaiting payment"].includes(key)) return "warning";
  return "neutral";
};

export function StatusBadge({ value, tone, className, ...props }) {
  return (
    <Badge
      {...props}
      value={value}
      className={cx("pk-status", `pk-status-${tone ?? statusTone(value)}`, className)}
    />
  );
}

export function PeriodSelector({
  value,
  options = [],
  onChange,
  label = "Reporting period",
  icon,
  className,
  ...props
}) {
  return (
    <label className={cx("pk-period", className)}>
      {icon && <span aria-hidden="true">{icon}</span>}
      <select
        {...props}
        aria-label={label}
        value={value}
        onChange={(event) => onChange?.(event.target.value, event)}
      >
        {options.map((option) => {
          const item = typeof option === "object" ? option : { value: option, label: option };
          return (
            <option key={String(item.value)} value={item.value} disabled={item.disabled}>
              {item.label}
            </option>
          );
        })}
      </select>
    </label>
  );
}

export function SelectionToolbar({
  count = 0,
  actions = [],
  onClear,
  label = "selected",
  className,
}) {
  if (!count) return null;
  return (
    <div className={cx("pk-selection-toolbar", className)} role="toolbar" aria-label="Selected record actions">
      <span className="pk-selection-count">
        <strong>{count}</strong> {label}
      </span>
      {actions.map((action, index) => (
        <Button
          key={action.key ?? action.label ?? index}
          type="button"
          disabled={action.disabled}
          className={action.tone === "primary" ? "primary" : undefined}
          onClick={() => action.run?.()}
        >
          {action.icon}
          {action.label}
        </Button>
      ))}
      {onClear && (
        <Button type="button" className="pk-selection-clear" onClick={onClear}>
          Clear selection
        </Button>
      )}
    </div>
  );
}

export function CommandPalette({
  open = false,
  items = [],
  loading = false,
  onSelect,
  onClose,
  title = "Quick search",
  placeholder = "Search orders, products, customers…",
  empty = "No matching records",
  className,
}) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const input = useRef(null);
  const results = items.filter((item) => {
    const haystack = [item.label, item.description, item.group, item.keywords]
      .filter((part) => typeof part === "string")
      .join(" ")
      .toLocaleLowerCase();
    return haystack.includes(query.trim().toLocaleLowerCase());
  });
  const resultSignature = results.map((item) => String(item.id)).join("|");
  const enabled = results.filter((item) => !item.disabled);
  useEffect(() => {
    if (!open) {
      setQuery("");
      setActive(0);
      return;
    }
    const frame = requestAnimationFrame(() => input.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [open]);
  useEffect(() => setActive(0), [query, resultSignature]);
  function choose(item) {
    if (!item || item.disabled) return;
    onSelect?.(item);
    onClose?.();
  }
  function onKeyDown(event) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!enabled.length) return;
      const direction = event.key === "ArrowDown" ? 1 : -1;
      const current = enabled.findIndex((item) => item.id === results[active]?.id);
      const next = (current + direction + enabled.length) % enabled.length;
      setActive(results.indexOf(enabled[next]));
    } else if (event.key === "Enter") {
      event.preventDefault();
      choose(results[active]);
    }
  }
  return (
    <Modal open={open} onClose={onClose} aria-label={title} className={cx("pk-command-dialog", className)}>
      <div className="pk-command">
        <div className="pk-command-input">
          <span aria-hidden="true">⌕</span>
          <input
            ref={input}
            type="search"
            value={query}
            placeholder={placeholder}
            aria-label={placeholder}
            role="combobox"
            aria-expanded={results.length > 0}
            aria-controls="pk-command-options"
            aria-activedescendant={results[active] ? `pk-command-${results[active].id}` : undefined}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={onKeyDown}
          />
          <Button type="button" aria-label="Close search" onClick={onClose}>Esc</Button>
        </div>
        <div id="pk-command-options" className="pk-command-results" role="listbox" aria-label={title}>
          {loading ? (
            <p className="pk-command-empty" role="status">Searching…</p>
          ) : results.length ? (
            results.map((item, index) => (
              <button
                id={`pk-command-${item.id}`}
                key={item.id}
                type="button"
                role="option"
                aria-selected={index === active}
                disabled={item.disabled}
                className="pk-command-option"
                onMouseEnter={() => setActive(index)}
                onClick={() => choose(item)}
              >
                {item.icon && <span className="pk-command-icon" aria-hidden="true">{item.icon}</span>}
                <span className="pk-command-copy">
                  <strong>{item.label}</strong>
                  {item.description && <small>{item.description}</small>}
                </span>
                {item.group && <small className="pk-command-group">{item.group}</small>}
              </button>
            ))
          ) : (
            <p className="pk-command-empty">{empty}</p>
          )}
        </div>
      </div>
    </Modal>
  );
}

export function SignInPanel({
  brand,
  mark,
  title = "Sign in to your store",
  description,
  usernameLabel = "Username",
  passwordLabel = "Password",
  submitLabel = "Sign in",
  pendingLabel = "Signing in…",
  usernameType = "text",
  rememberLabel,
  forgotPasswordLabel = "Forgot password?",
  onForgotPassword,
  error,
  footer,
  onSubmit,
  className,
}) {
  const [pending, setPending] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; };
  }, []);
  async function submit(event) {
    event.preventDefault();
    if (pending) return;
    const form = new FormData(event.currentTarget);
    setPending(true);
    setSubmitError("");
    try {
      await onSubmit?.({
        username: String(form.get("username") ?? ""),
        password: String(form.get("password") ?? ""),
        remember: form.get("remember") === "on",
      });
    } catch (reason) {
      if (mounted.current) setSubmitError(reason instanceof Error ? reason.message : "Unable to sign in");
    } finally {
      if (mounted.current) setPending(false);
    }
  }
  return (
    <Card className={cx("pk-signin", className)}>
      {brand && <StoreBrand brand={brand} mark={mark} />}
      <div className="pk-signin-heading">
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
      <form onSubmit={submit}>
        <label>
          {usernameLabel}
          <input name="username" type={usernameType} autoComplete="username" required disabled={pending} />
        </label>
        <label>
          {passwordLabel}
          <input name="password" type="password" autoComplete="current-password" required disabled={pending} />
        </label>
        {(error || submitError) && <div className="pk-signin-error" role="alert">{error || submitError}</div>}
        {(rememberLabel || onForgotPassword) && (
          <div className="pk-signin-options">
            {rememberLabel && <label className="pk-remember"><input type="checkbox" name="remember" disabled={pending} />{rememberLabel}</label>}
            {onForgotPassword && <button type="button" className="pk-link" disabled={pending} onClick={onForgotPassword}>{forgotPasswordLabel}</button>}
          </div>
        )}
        <Button type="submit" className="primary" disabled={pending}>
          {pending ? pendingLabel : submitLabel}
        </Button>
      </form>
      {footer && <div className="pk-signin-footer">{footer}</div>}
    </Card>
  );
}

export function AdminLoginPage({
  brand = "PanelKit",
  mark,
  theme = "light",
  tokens,
  className,
  eyebrow = "ADMIN WORKSPACE",
  welcomeTitle = "Your workspace, ready when you are.",
  welcomeDescription = "Sign in to manage your team, records and daily operations.",
  sideContent,
  sideFooter = "Secure access for your organization",
  title = "Sign in to your account",
  description = "Enter your account details to continue.",
  usernameLabel = "Email or username",
  usernameType = "text",
  passwordLabel = "Password",
  submitLabel = "Sign in",
  pendingLabel = "Signing in…",
  rememberLabel = "Remember me",
  forgotPasswordLabel = "Forgot password?",
  onForgotPassword,
  error,
  footer,
  onSubmit,
}) {
  return (
    <AdminPanel
      brand={brand}
      theme={theme}
      tokens={tokens}
      className={cx("pk-admin-login", className)}
    >
      <div className="pk-admin-login-layout">
        <section className="pk-login-story" aria-label={`${brand} workspace`}>
          <StoreBrand brand={brand} mark={mark} />
          <div className="pk-login-story-copy">
            <span className="pk-login-eyebrow">{eyebrow}</span>
            <h1>{welcomeTitle}</h1>
            <p>{welcomeDescription}</p>
          </div>
          {sideContent && <div className="pk-login-side-content">{sideContent}</div>}
          <small className="pk-login-side-footer">{sideFooter}</small>
        </section>
        <main className="pk-login-main">
          <SignInPanel
            className="pk-admin-login-card"
            title={title}
            description={description}
            usernameLabel={usernameLabel}
            usernameType={usernameType}
            passwordLabel={passwordLabel}
            submitLabel={submitLabel}
            pendingLabel={pendingLabel}
            rememberLabel={rememberLabel}
            forgotPasswordLabel={forgotPasswordLabel}
            onForgotPassword={onForgotPassword}
            error={error}
            footer={footer}
            onSubmit={onSubmit}
          />
        </main>
      </div>
    </AdminPanel>
  );
}

function csvCell(value) {
  let text = value == null ? "" : typeof value === "object" ? JSON.stringify(value) : String(value);
  if (/^[\s]*[=+@-]/.test(text)) text = `'${text}`;
  return `"${text.replaceAll('"', '""')}"`;
}

export function serializeCsv(rows = [], columns) {
  if (!Array.isArray(rows)) throw Error("CSV rows must be an array");
  const keys = columns?.length
    ? columns
    : Object.keys(rows[0] ?? {}).map((key) => ({ key, label: key }));
  const lines = [
    keys.map((column) => csvCell(column.label ?? column.key)).join(","),
    ...rows.map((row) => keys.map((column) => {
      const value = column.value ? column.value(row) : row[column.key];
      return csvCell(value);
    }).join(",")),
  ];
  return "\ufeff" + lines.join("\r\n");
}

export function CsvExportButton({
  rows = [],
  columns,
  filename = "export",
  label = "Export CSV",
  className,
  ...props
}) {
  const { t } = usePanel();
  function download() {
    const blob = new Blob([serializeCsv(rows, columns)], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${String(filename).replace(/[^a-z0-9._-]+/gi, "-")}.csv`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return (
    <Button {...props} type="button" className={cx(className)} disabled={!rows.length || props.disabled} onClick={download}>
      {label ?? t?.("export.csv", "Export CSV") ?? "Export CSV"}
    </Button>
  );
}

/** Parse a small UTF-8 CSV file into objects without evaluating cell contents. */
export function parseCsv(source) {
  if (typeof source !== "string") throw Error("CSV content must be text");
  const text = source.replace(/^\uFEFF/, "");
  const rows = [];
  let row = [], cell = "", quoted = false, afterQuote = false, cellQuoted = false;
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (quoted) {
      if (char === '"') {
        if (text[i + 1] === '"') { cell += '"'; i++; }
        else { quoted = false; afterQuote = true; }
      } else cell += char;
      continue;
    }
    if (afterQuote && char !== "," && char !== "\r" && char !== "\n" && char !== " " && char !== "\t")
      throw Error("Unexpected text after a quoted CSV value");
    if (char === '"') {
      if (cell.length || afterQuote) throw Error("Unexpected quote in CSV value");
      quoted = true;
      cellQuoted = true;
      continue;
    }
    if (char === ",") {
      row.push(cellQuoted ? cell : cell.trim()); cell = ""; afterQuote = false; cellQuoted = false;
      continue;
    }
    if (char === "\r" || char === "\n") {
      if (char === "\r" && text[i + 1] === "\n") i++;
      row.push(cellQuoted ? cell : cell.trim());
      if (row.some((value) => value !== "")) rows.push(row);
      row = []; cell = ""; afterQuote = false; cellQuoted = false;
      continue;
    }
    if (!afterQuote) cell += char;
  }
  if (quoted) throw Error("Unclosed quoted CSV value");
  row.push(cellQuoted ? cell : cell.trim());
  if (row.some((value) => value !== "")) rows.push(row);
  if (!rows.length) return [];
  const headers = rows.shift().map((header) => header.trim());
  if (headers.some((header) => !header) || new Set(headers).size !== headers.length)
    throw Error("CSV headers must be non-empty and unique");
  return rows.map((values, index) => {
    if (values.length !== headers.length) throw Error(`CSV row ${index + 2} has ${values.length} cells; expected ${headers.length}`);
    return Object.fromEntries(headers.map((header, column) => [header, values[column]]));
  });
}

export function CsvImportButton({
  columns,
  onImport,
  filename = "CSV file",
  label,
  maxBytes = 5 * 1024 * 1024,
  maxRows = 10000,
  strict = true,
  className,
  ...props
}) {
  const { t } = usePanel();
  const input = useRef(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  async function readFile(event) {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (!file) return;
    setBusy(true);
    setMessage("");
    try {
      if (file.size > maxBytes) throw Error(`File is larger than ${maxBytes} bytes`);
      if (!/\.csv$/i.test(file.name) && file.type !== "text/csv") throw Error("Choose a CSV file");
      if (typeof onImport !== "function") throw Error("Provide an onImport handler");
      let records = parseCsv(await file.text());
      if (records.length > maxRows) throw Error(`CSV has more than ${maxRows} data rows`);
      if (columns?.length) {
        const definitions = columns.map((column) => typeof column === "string" ? { key: column, label: column } : column);
        const headerToKey = new Map();
        for (const column of definitions) {
          headerToKey.set(String(column.key), String(column.key));
          if (column.label != null) headerToKey.set(String(column.label), String(column.key));
        }
        const headers = Object.keys(records[0] ?? {});
        const unknown = headers.filter((header) => !headerToKey.has(header));
        const missing = definitions.filter((column) => column.required && !headers.some((header) => headerToKey.get(header) === String(column.key)));
        if ((strict && unknown.length) || missing.length)
          throw Error(missing.length ? `Missing required columns: ${missing.map((column) => column.label ?? column.key).join(", ")}` : `Unknown columns: ${unknown.join(", ")}`);
        records = records.map((record) => Object.fromEntries(Object.entries(record)
          .filter(([header]) => headerToKey.has(header))
          .map(([header, value]) => [headerToKey.get(header), value])));
      }
      await onImport(records, file);
      setMessage(`${records.length} rows ready`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not read CSV");
    } finally {
      setBusy(false);
    }
  }
  return (
    <span className={cx("pk-import", className)}>
      <input ref={input} type="file" accept=".csv,text/csv" aria-label={filename} onChange={readFile} hidden />
      <Button {...props} type="button" disabled={busy || props.disabled} onClick={() => input.current?.click()}>
        {busy ? (t?.("import.reading", "Reading…") ?? "Reading…") : (label ?? t?.("import.button", "Import CSV") ?? "Import CSV")}
      </Button>
      {message && <span className="pk-import-message" role={message.includes("ready") ? "status" : "alert"}>{message}</span>}
    </span>
  );
}
