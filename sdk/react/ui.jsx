"use client";
import React, {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

const Config = createContext({});
const cx = (...parts) => parts.filter(Boolean).join(" ");
export function usePanel() {
  return useContext(Config);
}
export function Icon({ name, fallback = null, ...props }) {
  const C = usePanel().icons?.[name];
  return C ? <C {...props} /> : fallback;
}
export function AdminPanel({
  brand,
  theme = "light",
  locale = "en-US",
  messages = {},
  tokens = {},
  icons = {},
  classes = {},
  density,
  sidebar,
  navbar,
  children,
  className,
  style,
  ...props
}) {
  const [menu, showMenu] = useState(false);
  const closeMenu = () => showMenu(false);
  useEffect(() => {
    if (!menu) return;
    const escape = (e) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [menu]);
  return (
    <Config.Provider
      value={{ brand, theme, locale, messages, t: (key, fallback) => typeof messages[key] === "string" ? messages[key] : fallback, tokens, icons, classes, closeMenu }}
    >
      <div
        {...props}
        lang={locale}
        dir={props.dir??(/^(ar|fa|he|ur)(-|$)/i.test(locale)?"rtl":"ltr")}
        data-panelkit=""
        className={cx(
          "pk app",
          menu && "menu",
          theme === "dark" && "dark",
          density,
          className,
        )}
        style={{
          ...Object.fromEntries(
            Object.entries(tokens).map(([k, v]) => ["--" + k, v]),
          ),
          ...style,
        }}
      >
        {sidebar && menu && (
          <button
            type="button"
            aria-label="Close navigation"
            className="veil"
            onClick={closeMenu}
          />
        )}
        {sidebar}
        {navbar || sidebar ? (
          <div
            className="workspace"
            style={sidebar ? undefined : { marginLeft: 0 }}
          >
            {sidebar && (
              <button
                type="button"
                className="mobile pk-menu btn"
                aria-label="Open navigation"
                aria-expanded={menu}
                onClick={() => showMenu(true)}
              >
                <Icon name="menu" fallback="☰" />
              </button>
            )}
            {navbar}
            <main>{children}</main>
          </div>
        ) : (
          children
        )}
      </div>
    </Config.Provider>
  );
}
function part(tag, base, key) {
  function Part({ className, ...props }) {
    const { classes } = usePanel();
    return React.createElement(tag, {
      ...props,
      className: cx(base, classes?.[key], className),
    });
  }
  Part.displayName = key;
  return Part;
}
export const Card = part("section", "box", "Card"),
  Widget = part("section", "box pk-pad", "Widget"),
  Dashboard = part("div", "metrics", "Dashboard"),
  Navbar = part("header", "", "Navbar"),
  Button = part("button", "btn", "Button");
export function Sidebar({
  items = [],
  active,
  onSelect,
  children,
  className,
  ...rest
}) {
  const { brand, classes, closeMenu } = usePanel();
  return (
    <aside {...rest} className={cx(classes?.Sidebar, className)}>
      {items.length > 0 && (
        <>
          <div className="pk-pad">
            <b>{brand}</b>
          </div>
          <nav>
            {items.map(({ id, label, icon, badge }) => (
              <button
                type="button"
                key={id}
                aria-current={active === id ? "page" : undefined}
                className={active === id ? "selected" : ""}
                onClick={() => {
                  closeMenu?.();
                  onSelect?.(id);
                }}
              >
                <Icon name={id} fallback={icon} />
                {label}
                {badge != null && <em>{badge}</em>}
              </button>
            ))}
          </nav>
        </>
      )}
      {children}
    </aside>
  );
}
export function Breadcrumbs({
  items,
  separator = <Icon name="separator" fallback="›" />,
  children,
  ...rest
}) {
  return (
    <div
      aria-label="Breadcrumb"
      {...rest}
      className={cx("breadcrumb", rest.className)}
    >
      {items
        ? items.map((item, i) => (
            <React.Fragment key={i}>
              {i > 0 && separator}
              {i === items.length - 1 ? (
                <b aria-current="page">{item}</b>
              ) : (
                item
              )}
            </React.Fragment>
          ))
        : children}
    </div>
  );
}
export function Tabs({
  items,
  value,
  onChange,
  label = "Sections",
  className,
  ...rest
}) {
  const id = useId(),
    [index, set] = useState(0);
  const selected = Math.max(
    0,
    items.findIndex((x) => x.id === (value ?? items[index]?.id)),
  );
  function choose(i) {
    set(i);
    onChange?.(items[i].id);
  }
  return (
    <div {...rest} className={cx("pk-tabs", className)}>
      <div role="tablist" aria-label={label}>
        {items.map((t, i) => (
          <button
            type="button"
            key={t.id}
            role="tab"
            tabIndex={selected === i ? 0 : -1}
            aria-selected={i === selected}
            id={id + i}
            aria-controls={id + "p" + i}
            onClick={() => choose(i)}
            onKeyDown={(e) => {
              let j = {
                ArrowLeft: i - 1,
                ArrowRight: i + 1,
                Home: 0,
                End: items.length - 1,
              }[e.key];
              if (typeof j === "number") {
                e.preventDefault();
                j = (j + items.length) % items.length;
                choose(j);
                e.currentTarget.parentElement.children[j].focus();
              }
            }}
          >
            {t.label}
          </button>
        ))}
      </div>
      {items.map((t, i) => (
        <div
          role="tabpanel"
          key={t.id}
          id={id + "p" + i}
          aria-labelledby={id + i}
          hidden={i !== selected}
        >
          {i === selected && t.content}
        </div>
      ))}
    </div>
  );
}
export function StatCard({
  label,
  title,
  value,
  icon,
  color = "var(--accent)",
  data,
  children,
  trend,
  className,
  ...props
}) {
  return (
    <Card {...props} className={cx("kpi", className)}>
      <div className="kname">
        {icon && (
          <span
            style={{
              color,
              background: "color-mix(in srgb," + color + " 11%,transparent)",
            }}
          >
            {icon}
          </span>
        )}
        {label ?? title}
      </div>
      <strong>{value}</strong>
      {trend && <div className="trend">{trend}</div>}
      {children}
      {data?.length > 0 && <Spark data={data} color={color} />}
    </Card>
  );
}
export function Modal({
  open = true,
  onClose,
  children,
  center = true,
  className,
  ...props
}) {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    if (open && node) {
      node.showModal();
      return () => node.close();
    }
  }, [open]);
  return open ? (
    <dialog
      aria-label="Dialog"
      {...props}
      ref={ref}
      className={cx(center && "center", className)}
      onCancel={(e) => {
        e.preventDefault();
        onClose?.();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose?.();
      }}
    >
      {children}
    </dialog>
  ) : null;
}
export function Drawer(props) {
  return <Modal {...props} center={false} />;
}
export function Alert({ children, ...props }) {
  return (
    <div role="alert" {...props}>
      {children}
    </div>
  );
}
export function Notification({
  onClose,
  children,
  duration = 0,
  className,
  ...props
}) {
  useEffect(() => {
    if (duration > 0 && onClose) {
      const id = setTimeout(onClose, duration);
      return () => clearTimeout(id);
    }
  }, [duration, onClose]);
  return (
    <div role="status" {...props} className={cx("toast", className)}>
      {children}
      {onClose && (
        <button type="button" aria-label="Dismiss" onClick={onClose}>
          <Icon name="close" fallback="×" />
        </button>
      )}
    </div>
  );
}
export function Confirmation({
  onConfirm,
  onClose,
  title = "Confirm",
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  children,
  ...props
}) {
  return (
    <Modal {...props} aria-label={title} onClose={onClose}>
      <div className="pk-pad">
        <h2>{title}</h2>
        {children}
        <div className="pk-row">
          <Button type="button" onClick={onClose}>
            {cancelLabel}
          </Button>
          <Button type="button" className="primary" onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
export function Form({
  onValues,
  onSubmit,
  heading,
  description,
  actions,
  children,
  ...props
}) {
  return (
    <form
      {...props}
      onSubmit={(e) => {
        if (onValues) {
          e.preventDefault();
          onValues(new FormData(e.currentTarget), e);
        } else if (!onSubmit) e.preventDefault();
        onSubmit?.(e);
      }}
    >
      {heading && (
        <div className="pk-form-heading">
          <h2>{heading}</h2>
          {description && <p>{description}</p>}
        </div>
      )}
      {children}
      {actions && <div className="pk-form-actions">{actions}</div>}
    </form>
  );
}
function field(tag) {
  return function Field({
    label,
    options,
    children,
    error,
    wrapperClass,
    ...props
  }) {
    const id = useId();
    const node = React.createElement(
      tag,
      {
        ...props,
        "aria-label":
          props["aria-label"] ??
          (typeof label === "string" ? label : undefined),
        "aria-invalid": error ? true : undefined,
        "aria-describedby": error ? id : props["aria-describedby"],
      },
      options
        ? options.map((x) => (
            <option key={x.value ?? x} value={x.value ?? x}>
              {x.label ?? x}
            </option>
          ))
        : children,
    );
    return label ? (
      <label className={wrapperClass}>
        {label}
        {node}
        {error && (
          <small role="alert" id={id}>
            {error}
          </small>
        )}
      </label>
    ) : (
      node
    );
  };
}
export const TextInput = field("input"),
  Select = field("select"),
  TextArea = field("textarea");
export function FileUpload({
  maxBytes = Infinity,
  onFiles,
  onError,
  onChange,
  ...props
}) {
  return (
    <TextInput
      {...props}
      type="file"
      onChange={(e) => {
        const files = [...e.target.files];
        if (files.some((f) => f.size > maxBytes)) {
          e.target.value = "";
          onError?.("File too large");
          return;
        }
        onFiles?.(files);
        onChange?.(e);
      }}
    />
  );
}
export function Repeater({
  items,
  onChange,
  renderItem,
  createItem = () => "",
  addLabel = "Add row",
  min = 0,
  max = Infinity,
  ...rest
}) {
  return (
    <div {...rest}>
      {items.map((v, i) => (
        <div className="pk-row" key={v?.id ?? i}>
          {renderItem(
            v,
            (x) => onChange(items.map((a, j) => (j === i ? x : a))),
            i,
          )}
          <Button
            type="button"
            disabled={items.length <= min}
            aria-label={"Remove row " + (i + 1)}
            onClick={() => onChange(items.filter((_, j) => i !== j))}
          >
            ×
          </Button>
        </div>
      ))}
      <Button
        type="button"
        disabled={items.length >= max}
        onClick={() => onChange([...items, createItem()])}
      >
        {addLabel}
      </Button>
    </div>
  );
}
export function RichTextEditor({
  value,
  onChange,
  label = "Content",
  name,
  children,
  ...props
}) {
  const ref = useRef();
  function wrap(mark) {
    const el = ref.current,
      a = el.selectionStart,
      b = el.selectionEnd;
    onChange(
      value.slice(0, a) + mark + value.slice(a, b) + mark + value.slice(b),
    );
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(a + mark.length, b + mark.length);
    });
  }
  return (
    <div {...props}>
      <div role="toolbar" aria-label="Formatting" className="pk-row">
        {[
          ["Bold", "**"],
          ["Italic", "_"],
          ["Code", "`"],
        ].map(([title, m]) => (
          <Button type="button" key={title} onClick={() => wrap(m)}>
            {title}
          </Button>
        ))}
      </div>
      <textarea
        aria-label={label}
        name={name}
        ref={ref}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <div style={{ whiteSpace: "pre-wrap" }}>
        {value
          .split(/(\*\*.+?\*\*|_.+?_|\x60.+?\x60)/g)
          .map((x, i) =>
            i % 2
              ? React.createElement(
                  x[0] === "*" ? "strong" : x[0] === "_" ? "em" : "code",
                  { key: i },
                  x.slice(x[0] === "*" ? 2 : 1, x[0] === "*" ? -2 : -1),
                )
              : x,
          )}
      </div>
      {children}
    </div>
  );
}

function curve(data, w, h, max) {
  const pts = data.map((v, i) => [
    (i * w) / Math.max(1, data.length - 1),
    h - (v * h) / max,
  ]);
  return pts
    .map(([x, y], i) => {
      if (!i) return "M0 " + y;
      const [a, b] = pts[i - 1],
        m = (a + x) / 2;
      return "C" + m + " " + b + " " + m + " " + y + " " + x + " " + y;
    })
    .join(" ");
}
export function Spark({ data, color = "var(--accent)" }) {
  const i = useId().replaceAll(":", "");
  const path = curve(data, 100, 38, Math.max(1, ...data));
  return (
    <svg className="spark" viewBox="-2 -3 104 46" preserveAspectRatio="none">
      <defs>
        <linearGradient id={"spark" + i} x2="0" y2="1">
          <stop stopColor={color} stopOpacity=".21" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={path + "V42H0Z"} fill={"url(#spark" + i + ")"} />
      <path
        className="pk-spark-line"
        d={path}
        pathLength="1"
        fill="none"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Chart({
  data: values,
  prior = [],
  labels: dates = [],
  type = "area",
  title = "Overview",
  format = String,
  axis = format,
  compareLabel = "Compare",
  currentLabel = "Current period",
  previousLabel = "Previous period",
  checkIcon,
  className = "",
  ...props
}) {
  const days = values.length,
    chart = type.toLowerCase(),
    uid = useId().replaceAll(":", "");
  const comparable = prior.length === days && days > 0;
  const datestr = (i) => dates[i] ?? i + 1;
  const [tip, setTip] = useState(null),
    [enabled, setCompare] = useState(true);
  const compare = comparable && enabled;
  const max = Math.max(...values, ...(compare ? prior : []), 1),
    unit = 10 ** Math.floor(Math.log10(max / 4)),
    step = Math.ceil(max / 4 / unit) * unit,
    cap = step * 4;
  const x = (i) => (100 * i) / Math.max(days - 1, 1),
    y = (n) => 100 - (n * 100) / cap;
  const path = curve(values, 640, 200, cap);
  return (
    <Card {...props} className={"revenue " + className}>
      <div className="boxhead">
        <h2>{title}</h2>
        {comparable && (
          <button
            type="button"
            aria-pressed={compare}
            className={"compare " + (compare ? "on" : "")}
            onClick={() => setCompare(!compare)}
          >
            <span aria-hidden="true">{compare && (checkIcon ?? "✓")}</span>
            {compareLabel}
          </button>
        )}
      </div>
      <div className="key">
        <span>
          <i />
          {currentLabel}
        </span>
        {compare && (
          <span>
            <i />
            {previousLabel}
          </span>
        )}
      </div>
      <div
        className="plot"
        tabIndex={0}
        onBlur={() => setTip(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault();
            setTip((i) =>
              Math.min(
                days - 1,
                Math.max(0, (i ?? -1) + (e.key === "ArrowRight" ? 1 : -1)),
              ),
            );
          }
        }}
        onMouseLeave={() => setTip(null)}
        onPointerMove={(e) => {
          let b = e.currentTarget.getBoundingClientRect();
          setTip(
            Math.min(
              days - 1,
              Math.max(
                0,
                Math.round(
                  ((e.clientX - b.left) / b.width) * Math.max(days - 1, 1),
                ),
              ),
            ),
          );
        }}
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <div className="axis" style={{ top: i * 25 + "%" }} key={i}>
            <span>{axis(step * (4 - i))}</span>
          </div>
        ))}
        <svg
          viewBox="0 0 640 200"
          preserveAspectRatio="none"
          role="img"
          aria-label={typeof title === "string" ? title : "Chart"}
        >
          <defs>
            <linearGradient id={uid} x2="0" y2="1">
              <stop stopColor="var(--accent)" stopOpacity=".25" />
              <stop offset="1" stopColor="var(--accent)" stopOpacity=".01" />
            </linearGradient>
          </defs>
          {chart === "area" && days > 0 && (
            <path d={path + "V200H0Z"} fill={"url(#" + uid + ")"} />
          )}
          {compare && (
            <path
              className="pk-chart-prior"
              d={curve(prior, 640, 200, cap)}
              fill="none"
              stroke="var(--prior,#b9bfd2)"
              strokeDasharray="5 5"
              strokeWidth="2"
            />
          )}
          {chart === "bar" ? (
            values.map((v, i) => {
              const w = 420 / days;
              return (
                <rect
                  key={i + ":" + v}
                  className="pk-chart-bar"
                  style={{ animationDelay: Math.min(i * 24, 300) + "ms" }}
                  x={(640 * i) / Math.max(days - 1, 1) - w / 2}
                  y={200 * (1 - v / cap)}
                  width={w}
                  height={(200 * v) / cap}
                  rx="3"
                  fill="var(--accent)"
                />
              );
            })
          ) : (
            <path
              className="pk-chart-line"
              d={path}
              pathLength="1"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="3"
              strokeLinejoin="round"
            />
          )}
        </svg>
        {Array.from({ length: Math.min(7, days) }, (_, j) =>
          Math.round(
            (j * Math.max(days - 1, 1)) / Math.max(1, Math.min(7, days) - 1),
          ),
        ).map((i, j) => (
          <span key={i} className={"tick t" + j} style={{ left: x(i) + "%" }}>
            {datestr(i)}
          </span>
        ))}
        {tip !== null && tip < days && (
          <div className="guide" style={{ left: x(tip) + "%" }}>
            <i style={{ top: y(values[tip]) + "%" }} />
            <div
              className="tooltip"
              style={{ [tip < days / 2 ? "left" : "right"]: 10 }}
            >
              {datestr(tip)}
              <b>{format(values[tip])}</b>
              {compare && (
                <>
                  {previousLabel} {format(prior[tip])}
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}

export function Avatar({ name = "", palette, className, style, ...props }) {
  const colors = palette?.length
    ? palette
    : ["#7250ad", "#09796d", "#3566b9", "#c35629", "#bd4877"];
  let c = colors[(name.charCodeAt(0) || 0) % 5];
  return (
    <span
      {...props}
      className={cx("avatar", className)}
      style={{
        color: c,
        background: "color-mix(in srgb," + c + " 10%,transparent)",
        ...style,
      }}
    >
      {name
        .split(" ")
        .slice(0, 2)
        .map((w) => w[0])
        .join("")
        .toUpperCase()}
    </span>
  );
}
export function Badge({ value, children, className, ...props }) {
  return (
    <span {...props} className={cx("pill", value && "p" + value, className)}>
      {children ?? value}
    </span>
  );
}
export function DonutChart({
  data: parts,
  label,
  title,
  action,
  onSelect,
  className,
  ...props
}) {
  const total = parts.reduce((n, p) => n + p.n, 0);
  let angle = 0;
  return (
    <Card {...props} className={cx("breakdown", className)}>
      <div className="boxhead">
        <h2>{title}</h2>
        {action}
      </div>
      <div className="ring">
        <svg viewBox="0 0 160 160" aria-label="Distribution" role="img">
          <circle
            cx="80"
            cy="80"
            r="68"
            fill="none"
            stroke="var(--line)"
            strokeWidth="18"
          />
          {parts.map((o) => {
            const n = total ? (100 * o.n) / total : 0,
              start = angle;
            angle += n;
            return (
              n > 0 && (
                <circle
                  key={o.name}
                  className="pk-donut-segment"
                  cx="80"
                  cy="80"
                  r="68"
                  pathLength="100"
                  fill="none"
                  stroke={o.color}
                  strokeWidth="18"
                  strokeDasharray={Math.max(0.15, n - 0.65) + " 100"}
                  strokeDashoffset={-start}
                  transform="rotate(-90 80 80)"
                />
              )
            );
          })}
        </svg>
        <div>
          <strong>{total}</strong>
          {label}
        </div>
      </div>
      <div className="legend">
        {parts.map((o) => (
          <button key={o.name} type="button" onClick={() => onSelect?.(o)}>
            <i style={{ background: o.color }} />
            {o.name}
            <b>{o.n}</b>
          </button>
        ))}
      </div>
    </Card>
  );
}
