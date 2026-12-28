"use client";

// core.js
import { createElement as h, useState as useState2, useEffect as useEffect2, useRef as useRef2 } from "react";

// ui.jsx
import React, {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState
} from "react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
var Config = createContext({});
var cx = (...parts) => parts.filter(Boolean).join(" ");
function usePanel() {
  return useContext(Config);
}
function Icon({ name, fallback = null, ...props }) {
  const C = usePanel().icons?.[name];
  return C ? /* @__PURE__ */ jsx(C, { ...props }) : fallback;
}
function AdminPanel({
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
  return /* @__PURE__ */ jsx(
    Config.Provider,
    {
      value: { brand, theme, locale, messages, t: (key, fallback) => typeof messages[key] === "string" ? messages[key] : fallback, tokens, icons, classes, closeMenu },
      children: /* @__PURE__ */ jsxs(
        "div",
        {
          ...props,
          lang: locale,
          dir: props.dir ?? (/^(ar|fa|he|ur)(-|$)/i.test(locale) ? "rtl" : "ltr"),
          "data-panelkit": "",
          className: cx(
            "pk app",
            menu && "menu",
            theme === "dark" && "dark",
            density,
            className
          ),
          style: {
            ...Object.fromEntries(
              Object.entries(tokens).map(([k, v]) => ["--" + k, v])
            ),
            ...style
          },
          children: [
            sidebar && menu && /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                "aria-label": "Close navigation",
                className: "veil",
                onClick: closeMenu
              }
            ),
            sidebar,
            navbar || sidebar ? /* @__PURE__ */ jsxs(
              "div",
              {
                className: "workspace",
                style: sidebar ? void 0 : { marginLeft: 0 },
                children: [
                  sidebar && /* @__PURE__ */ jsx(
                    "button",
                    {
                      type: "button",
                      className: "mobile pk-menu btn",
                      "aria-label": "Open navigation",
                      "aria-expanded": menu,
                      onClick: () => showMenu(true),
                      children: /* @__PURE__ */ jsx(Icon, { name: "menu", fallback: "\u2630" })
                    }
                  ),
                  navbar,
                  /* @__PURE__ */ jsx("main", { children })
                ]
              }
            ) : children
          ]
        }
      )
    }
  );
}
function part(tag, base, key) {
  function Part({ className, ...props }) {
    const { classes } = usePanel();
    return React.createElement(tag, {
      ...props,
      className: cx(base, classes?.[key], className)
    });
  }
  Part.displayName = key;
  return Part;
}
var Card = part("section", "box", "Card");
var Widget = part("section", "box pk-pad", "Widget");
var Dashboard = part("div", "metrics", "Dashboard");
var Navbar = part("header", "", "Navbar");
var Button = part("button", "btn", "Button");
function Sidebar({
  items = [],
  active,
  onSelect,
  children,
  className,
  ...rest
}) {
  const { brand, classes, closeMenu } = usePanel();
  return /* @__PURE__ */ jsxs("aside", { ...rest, className: cx(classes?.Sidebar, className), children: [
    items.length > 0 && /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx("div", { className: "pk-pad", children: /* @__PURE__ */ jsx("b", { children: brand }) }),
      /* @__PURE__ */ jsx("nav", { children: items.map(({ id, label, icon, badge }) => /* @__PURE__ */ jsxs(
        "button",
        {
          type: "button",
          "aria-current": active === id ? "page" : void 0,
          className: active === id ? "selected" : "",
          onClick: () => {
            closeMenu?.();
            onSelect?.(id);
          },
          children: [
            /* @__PURE__ */ jsx(Icon, { name: id, fallback: icon }),
            label,
            badge != null && /* @__PURE__ */ jsx("em", { children: badge })
          ]
        },
        id
      )) })
    ] }),
    children
  ] });
}
function Breadcrumbs({
  items,
  separator = /* @__PURE__ */ jsx(Icon, { name: "separator", fallback: "\u203A" }),
  children,
  ...rest
}) {
  return /* @__PURE__ */ jsx(
    "div",
    {
      "aria-label": "Breadcrumb",
      ...rest,
      className: cx("breadcrumb", rest.className),
      children: items ? items.map((item, i) => /* @__PURE__ */ jsxs(React.Fragment, { children: [
        i > 0 && separator,
        i === items.length - 1 ? /* @__PURE__ */ jsx("b", { "aria-current": "page", children: item }) : item
      ] }, i)) : children
    }
  );
}
function Tabs({
  items,
  value,
  onChange,
  label = "Sections",
  className,
  ...rest
}) {
  const id = useId(), [index, set] = useState(0);
  const selected = Math.max(
    0,
    items.findIndex((x) => x.id === (value ?? items[index]?.id))
  );
  function choose(i) {
    set(i);
    onChange?.(items[i].id);
  }
  return /* @__PURE__ */ jsxs("div", { ...rest, className: cx("pk-tabs", className), children: [
    /* @__PURE__ */ jsx("div", { role: "tablist", "aria-label": label, children: items.map((t, i) => /* @__PURE__ */ jsx(
      "button",
      {
        type: "button",
        role: "tab",
        tabIndex: selected === i ? 0 : -1,
        "aria-selected": i === selected,
        id: id + i,
        "aria-controls": id + "p" + i,
        onClick: () => choose(i),
        onKeyDown: (e) => {
          let j = {
            ArrowLeft: i - 1,
            ArrowRight: i + 1,
            Home: 0,
            End: items.length - 1
          }[e.key];
          if (typeof j === "number") {
            e.preventDefault();
            j = (j + items.length) % items.length;
            choose(j);
            e.currentTarget.parentElement.children[j].focus();
          }
        },
        children: t.label
      },
      t.id
    )) }),
    items.map((t, i) => /* @__PURE__ */ jsx(
      "div",
      {
        role: "tabpanel",
        id: id + "p" + i,
        "aria-labelledby": id + i,
        hidden: i !== selected,
        children: i === selected && t.content
      },
      t.id
    ))
  ] });
}
function StatCard({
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
  return /* @__PURE__ */ jsxs(Card, { ...props, className: cx("kpi", className), children: [
    /* @__PURE__ */ jsxs("div", { className: "kname", children: [
      icon && /* @__PURE__ */ jsx(
        "span",
        {
          style: {
            color,
            background: "color-mix(in srgb," + color + " 11%,transparent)"
          },
          children: icon
        }
      ),
      label ?? title
    ] }),
    /* @__PURE__ */ jsx("strong", { children: value }),
    trend && /* @__PURE__ */ jsx("div", { className: "trend", children: trend }),
    children,
    data?.length > 0 && /* @__PURE__ */ jsx(Spark, { data, color })
  ] });
}
function Modal({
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
  return open ? /* @__PURE__ */ jsx(
    "dialog",
    {
      "aria-label": "Dialog",
      ...props,
      ref,
      className: cx(center && "center", className),
      onCancel: (e) => {
        e.preventDefault();
        onClose?.();
      },
      onClick: (e) => {
        if (e.target === ref.current) onClose?.();
      },
      children
    }
  ) : null;
}
function Drawer(props) {
  return /* @__PURE__ */ jsx(Modal, { ...props, center: false });
}
function Alert({ children, ...props }) {
  return /* @__PURE__ */ jsx("div", { role: "alert", ...props, children });
}
function Notification({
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
  return /* @__PURE__ */ jsxs("div", { role: "status", ...props, className: cx("toast", className), children: [
    children,
    onClose && /* @__PURE__ */ jsx("button", { type: "button", "aria-label": "Dismiss", onClick: onClose, children: /* @__PURE__ */ jsx(Icon, { name: "close", fallback: "\xD7" }) })
  ] });
}
function Confirmation({
  onConfirm,
  onClose,
  title = "Confirm",
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  children,
  ...props
}) {
  return /* @__PURE__ */ jsx(Modal, { ...props, "aria-label": title, onClose, children: /* @__PURE__ */ jsxs("div", { className: "pk-pad", children: [
    /* @__PURE__ */ jsx("h2", { children: title }),
    children,
    /* @__PURE__ */ jsxs("div", { className: "pk-row", children: [
      /* @__PURE__ */ jsx(Button, { type: "button", onClick: onClose, children: cancelLabel }),
      /* @__PURE__ */ jsx(Button, { type: "button", className: "primary", onClick: onConfirm, children: confirmLabel })
    ] })
  ] }) });
}
function Form({
  onValues,
  onSubmit,
  heading,
  description,
  actions,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxs(
    "form",
    {
      ...props,
      onSubmit: (e) => {
        if (onValues) {
          e.preventDefault();
          onValues(new FormData(e.currentTarget), e);
        } else if (!onSubmit) e.preventDefault();
        onSubmit?.(e);
      },
      children: [
        heading && /* @__PURE__ */ jsxs("div", { className: "pk-form-heading", children: [
          /* @__PURE__ */ jsx("h2", { children: heading }),
          description && /* @__PURE__ */ jsx("p", { children: description })
        ] }),
        children,
        actions && /* @__PURE__ */ jsx("div", { className: "pk-form-actions", children: actions })
      ]
    }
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
        "aria-label": props["aria-label"] ?? (typeof label === "string" ? label : void 0),
        "aria-invalid": error ? true : void 0,
        "aria-describedby": error ? id : props["aria-describedby"]
      },
      options ? options.map((x) => /* @__PURE__ */ jsx("option", { value: x.value ?? x, children: x.label ?? x }, x.value ?? x)) : children
    );
    return label ? /* @__PURE__ */ jsxs("label", { className: wrapperClass, children: [
      label,
      node,
      error && /* @__PURE__ */ jsx("small", { role: "alert", id, children: error })
    ] }) : node;
  };
}
var TextInput = field("input");
var Select = field("select");
var TextArea = field("textarea");
function FileUpload({
  maxBytes = Infinity,
  onFiles,
  onError,
  onChange,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    TextInput,
    {
      ...props,
      type: "file",
      onChange: (e) => {
        const files = [...e.target.files];
        if (files.some((f) => f.size > maxBytes)) {
          e.target.value = "";
          onError?.("File too large");
          return;
        }
        onFiles?.(files);
        onChange?.(e);
      }
    }
  );
}
function Repeater({
  items,
  onChange,
  renderItem,
  createItem = () => "",
  addLabel = "Add row",
  min = 0,
  max = Infinity,
  ...rest
}) {
  return /* @__PURE__ */ jsxs("div", { ...rest, children: [
    items.map((v, i) => /* @__PURE__ */ jsxs("div", { className: "pk-row", children: [
      renderItem(
        v,
        (x) => onChange(items.map((a, j) => j === i ? x : a)),
        i
      ),
      /* @__PURE__ */ jsx(
        Button,
        {
          type: "button",
          disabled: items.length <= min,
          "aria-label": "Remove row " + (i + 1),
          onClick: () => onChange(items.filter((_, j) => i !== j)),
          children: "\xD7"
        }
      )
    ] }, v?.id ?? i)),
    /* @__PURE__ */ jsx(
      Button,
      {
        type: "button",
        disabled: items.length >= max,
        onClick: () => onChange([...items, createItem()]),
        children: addLabel
      }
    )
  ] });
}
function RichTextEditor({
  value,
  onChange,
  label = "Content",
  name,
  children,
  ...props
}) {
  const ref = useRef();
  function wrap(mark) {
    const el = ref.current, a = el.selectionStart, b = el.selectionEnd;
    onChange(
      value.slice(0, a) + mark + value.slice(a, b) + mark + value.slice(b)
    );
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(a + mark.length, b + mark.length);
    });
  }
  return /* @__PURE__ */ jsxs("div", { ...props, children: [
    /* @__PURE__ */ jsx("div", { role: "toolbar", "aria-label": "Formatting", className: "pk-row", children: [
      ["Bold", "**"],
      ["Italic", "_"],
      ["Code", "`"]
    ].map(([title, m]) => /* @__PURE__ */ jsx(Button, { type: "button", onClick: () => wrap(m), children: title }, title)) }),
    /* @__PURE__ */ jsx(
      "textarea",
      {
        "aria-label": label,
        name,
        ref,
        value,
        onChange: (e) => onChange(e.target.value)
      }
    ),
    /* @__PURE__ */ jsx("div", { style: { whiteSpace: "pre-wrap" }, children: value.split(/(\*\*.+?\*\*|_.+?_|\x60.+?\x60)/g).map(
      (x, i) => i % 2 ? React.createElement(
        x[0] === "*" ? "strong" : x[0] === "_" ? "em" : "code",
        { key: i },
        x.slice(x[0] === "*" ? 2 : 1, x[0] === "*" ? -2 : -1)
      ) : x
    ) }),
    children
  ] });
}
function curve(data, w, h2, max) {
  const pts = data.map((v, i) => [
    i * w / Math.max(1, data.length - 1),
    h2 - v * h2 / max
  ]);
  return pts.map(([x, y], i) => {
    if (!i) return "M0 " + y;
    const [a, b] = pts[i - 1], m = (a + x) / 2;
    return "C" + m + " " + b + " " + m + " " + y + " " + x + " " + y;
  }).join(" ");
}
function Spark({ data, color = "var(--accent)" }) {
  const i = useId().replaceAll(":", "");
  const path = curve(data, 100, 38, Math.max(1, ...data));
  return /* @__PURE__ */ jsxs("svg", { className: "spark", viewBox: "-2 -3 104 46", preserveAspectRatio: "none", children: [
    /* @__PURE__ */ jsx("defs", { children: /* @__PURE__ */ jsxs("linearGradient", { id: "spark" + i, x2: "0", y2: "1", children: [
      /* @__PURE__ */ jsx("stop", { stopColor: color, stopOpacity: ".21" }),
      /* @__PURE__ */ jsx("stop", { offset: "1", stopColor: color, stopOpacity: "0" })
    ] }) }),
    /* @__PURE__ */ jsx("path", { d: path + "V42H0Z", fill: "url(#spark" + i + ")" }),
    /* @__PURE__ */ jsx(
      "path",
      {
        className: "pk-spark-line",
        d: path,
        pathLength: "1",
        fill: "none",
        stroke: color,
        strokeWidth: "2.4",
        strokeLinecap: "round"
      }
    )
  ] });
}
function Chart({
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
  const days = values.length, chart = type.toLowerCase(), uid = useId().replaceAll(":", "");
  const comparable = prior.length === days && days > 0;
  const datestr = (i) => dates[i] ?? i + 1;
  const [tip, setTip] = useState(null), [enabled, setCompare] = useState(true);
  const compare = comparable && enabled;
  const max = Math.max(...values, ...compare ? prior : [], 1), unit = 10 ** Math.floor(Math.log10(max / 4)), step = Math.ceil(max / 4 / unit) * unit, cap = step * 4;
  const x = (i) => 100 * i / Math.max(days - 1, 1), y = (n) => 100 - n * 100 / cap;
  const path = curve(values, 640, 200, cap);
  return /* @__PURE__ */ jsxs(Card, { ...props, className: "revenue " + className, children: [
    /* @__PURE__ */ jsxs("div", { className: "boxhead", children: [
      /* @__PURE__ */ jsx("h2", { children: title }),
      comparable && /* @__PURE__ */ jsxs(
        "button",
        {
          type: "button",
          "aria-pressed": compare,
          className: "compare " + (compare ? "on" : ""),
          onClick: () => setCompare(!compare),
          children: [
            /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: compare && (checkIcon ?? "\u2713") }),
            compareLabel
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "key", children: [
      /* @__PURE__ */ jsxs("span", { children: [
        /* @__PURE__ */ jsx("i", {}),
        currentLabel
      ] }),
      compare && /* @__PURE__ */ jsxs("span", { children: [
        /* @__PURE__ */ jsx("i", {}),
        previousLabel
      ] })
    ] }),
    /* @__PURE__ */ jsxs(
      "div",
      {
        className: "plot",
        tabIndex: 0,
        onBlur: () => setTip(null),
        onKeyDown: (e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault();
            setTip(
              (i) => Math.min(
                days - 1,
                Math.max(0, (i ?? -1) + (e.key === "ArrowRight" ? 1 : -1))
              )
            );
          }
        },
        onMouseLeave: () => setTip(null),
        onPointerMove: (e) => {
          let b = e.currentTarget.getBoundingClientRect();
          setTip(
            Math.min(
              days - 1,
              Math.max(
                0,
                Math.round(
                  (e.clientX - b.left) / b.width * Math.max(days - 1, 1)
                )
              )
            )
          );
        },
        children: [
          [0, 1, 2, 3, 4].map((i) => /* @__PURE__ */ jsx("div", { className: "axis", style: { top: i * 25 + "%" }, children: /* @__PURE__ */ jsx("span", { children: axis(step * (4 - i)) }) }, i)),
          /* @__PURE__ */ jsxs(
            "svg",
            {
              viewBox: "0 0 640 200",
              preserveAspectRatio: "none",
              role: "img",
              "aria-label": typeof title === "string" ? title : "Chart",
              children: [
                /* @__PURE__ */ jsx("defs", { children: /* @__PURE__ */ jsxs("linearGradient", { id: uid, x2: "0", y2: "1", children: [
                  /* @__PURE__ */ jsx("stop", { stopColor: "var(--accent)", stopOpacity: ".25" }),
                  /* @__PURE__ */ jsx("stop", { offset: "1", stopColor: "var(--accent)", stopOpacity: ".01" })
                ] }) }),
                chart === "area" && days > 0 && /* @__PURE__ */ jsx("path", { d: path + "V200H0Z", fill: "url(#" + uid + ")" }),
                compare && /* @__PURE__ */ jsx(
                  "path",
                  {
                    className: "pk-chart-prior",
                    d: curve(prior, 640, 200, cap),
                    fill: "none",
                    stroke: "var(--prior,#b9bfd2)",
                    strokeDasharray: "5 5",
                    strokeWidth: "2"
                  }
                ),
                chart === "bar" ? values.map((v, i) => {
                  const w = 420 / days;
                  return /* @__PURE__ */ jsx(
                    "rect",
                    {
                      className: "pk-chart-bar",
                      style: { animationDelay: Math.min(i * 24, 300) + "ms" },
                      x: 640 * i / Math.max(days - 1, 1) - w / 2,
                      y: 200 * (1 - v / cap),
                      width: w,
                      height: 200 * v / cap,
                      rx: "3",
                      fill: "var(--accent)"
                    },
                    i + ":" + v
                  );
                }) : /* @__PURE__ */ jsx(
                  "path",
                  {
                    className: "pk-chart-line",
                    d: path,
                    pathLength: "1",
                    fill: "none",
                    stroke: "var(--accent)",
                    strokeWidth: "3",
                    strokeLinejoin: "round"
                  }
                )
              ]
            }
          ),
          Array.from(
            { length: Math.min(7, days) },
            (_, j) => Math.round(
              j * Math.max(days - 1, 1) / Math.max(1, Math.min(7, days) - 1)
            )
          ).map((i, j) => /* @__PURE__ */ jsx("span", { className: "tick t" + j, style: { left: x(i) + "%" }, children: datestr(i) }, i)),
          tip !== null && tip < days && /* @__PURE__ */ jsxs("div", { className: "guide", style: { left: x(tip) + "%" }, children: [
            /* @__PURE__ */ jsx("i", { style: { top: y(values[tip]) + "%" } }),
            /* @__PURE__ */ jsxs(
              "div",
              {
                className: "tooltip",
                style: { [tip < days / 2 ? "left" : "right"]: 10 },
                children: [
                  datestr(tip),
                  /* @__PURE__ */ jsx("b", { children: format(values[tip]) }),
                  compare && /* @__PURE__ */ jsxs(Fragment, { children: [
                    previousLabel,
                    " ",
                    format(prior[tip])
                  ] })
                ]
              }
            )
          ] })
        ]
      }
    )
  ] });
}
function Avatar({ name = "", palette, className, style, ...props }) {
  const colors = palette?.length ? palette : ["#7250ad", "#09796d", "#3566b9", "#c35629", "#bd4877"];
  let c = colors[(name.charCodeAt(0) || 0) % 5];
  return /* @__PURE__ */ jsx(
    "span",
    {
      ...props,
      className: cx("avatar", className),
      style: {
        color: c,
        background: "color-mix(in srgb," + c + " 10%,transparent)",
        ...style
      },
      children: name.split(" ").slice(0, 2).map((w) => w[0]).join("").toUpperCase()
    }
  );
}
function Badge({ value, children, className, ...props }) {
  return /* @__PURE__ */ jsx("span", { ...props, className: cx("pill", value && "p" + value, className), children: children ?? value });
}
function DonutChart({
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
  return /* @__PURE__ */ jsxs(Card, { ...props, className: cx("breakdown", className), children: [
    /* @__PURE__ */ jsxs("div", { className: "boxhead", children: [
      /* @__PURE__ */ jsx("h2", { children: title }),
      action
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "ring", children: [
      /* @__PURE__ */ jsxs("svg", { viewBox: "0 0 160 160", "aria-label": "Distribution", role: "img", children: [
        /* @__PURE__ */ jsx(
          "circle",
          {
            cx: "80",
            cy: "80",
            r: "68",
            fill: "none",
            stroke: "var(--line)",
            strokeWidth: "18"
          }
        ),
        parts.map((o) => {
          const n = total ? 100 * o.n / total : 0, start = angle;
          angle += n;
          return n > 0 && /* @__PURE__ */ jsx(
            "circle",
            {
              className: "pk-donut-segment",
              cx: "80",
              cy: "80",
              r: "68",
              pathLength: "100",
              fill: "none",
              stroke: o.color,
              strokeWidth: "18",
              strokeDasharray: Math.max(0.15, n - 0.65) + " 100",
              strokeDashoffset: -start,
              transform: "rotate(-90 80 80)"
            },
            o.name
          );
        })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("strong", { children: total }),
        label
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "legend", children: parts.map((o) => /* @__PURE__ */ jsxs("button", { type: "button", onClick: () => onSelect?.(o), children: [
      /* @__PURE__ */ jsx("i", { style: { background: o.color } }),
      o.name,
      /* @__PURE__ */ jsx("b", { children: o.n })
    ] }, o.name)) })
  ] });
}

// core.js
function createDataProvider({
  baseUrl = "",
  fetcher = (...args) => fetch(...args),
  credentials = "same-origin",
  headers = {}
} = {}) {
  if (typeof fetcher !== "function") throw Error("A fetch implementation is required");
  const root = String(baseUrl).replace(/\/$/, "");
  const makeHeaders = (body) => ({
    Accept: "application/json",
    ...typeof headers === "function" ? headers() : headers,
    ...body === void 0 ? {} : { "Content-Type": "application/json" }
  });
  async function request(path, { method = "GET", body, signal } = {}) {
    const response = await fetcher(root + path, {
      method,
      credentials,
      headers: makeHeaders(body),
      ...body === void 0 ? {} : { body: JSON.stringify(body) },
      ...signal ? { signal } : {}
    });
    if (!response.ok) {
      const error = Error(`PanelKit request failed (${response.status})`);
      error.status = response.status;
      throw error;
    }
    if (response.status === 204) return void 0;
    const type = response.headers?.get?.("content-type") ?? "";
    return type.includes("json") ? response.json() : response.text();
  }
  function resourcePath(resource) {
    if (typeof resource !== "string" || !resource.trim()) throw Error("Resource is required");
    return `/api/${encodeURIComponent(resource)}`;
  }
  function action(resource, callback, id, payload = {}, { signal } = {}) {
    if (typeof callback !== "string" || !callback.trim()) throw Error("Action callback is required");
    return request(`${resourcePath(resource)}/actions/${encodeURIComponent(callback)}`, {
      method: "POST",
      body: { ...payload, id: String(id) },
      signal
    });
  }
  return Object.freeze({
    request,
    list(resource, { search = "", filters = {}, sort = null, page = 0, pageSize = 25, signal } = {}) {
      if (!Number.isSafeInteger(page) || page < 0 || !Number.isInteger(pageSize) || pageSize < 1 || pageSize > 100)
        throw Error("Invalid page or page size");
      const params = new URLSearchParams({
        meta: "1",
        offset: String(page * pageSize),
        limit: String(pageSize)
      });
      if (search) params.set("search", String(search));
      if (sort) {
        params.set("sort", String(sort.field));
        params.set("order", sort.order === "desc" ? "desc" : "asc");
      }
      for (const [field2, value] of Object.entries(filters))
        if (value !== void 0 && value !== null && String(value) !== "")
          params.set(`filter.${field2}`, String(value));
      return request(`${resourcePath(resource)}?${params}`, { signal });
    },
    async get(resource, id, { signal } = {}) {
      const page = await request(resourcePath(resource) + "?" + new URLSearchParams({ recordId: String(id), limit: "1" }), { signal });
      const row = (page.rows ?? page)[0];
      if (!row || String(row.id) !== String(id)) throw Object.assign(Error("Record not found"), { status: 404 });
      return row;
    },
    create(resource, values, { signal } = {}) {
      return request(resourcePath(resource), { method: "POST", body: { values }, signal });
    },
    update(resource, id, values, { signal } = {}) {
      return request(resourcePath(resource), { method: "PUT", body: { id: String(id), values }, signal });
    },
    remove(resource, id, { signal } = {}) {
      return request(resourcePath(resource), { method: "DELETE", body: { id: String(id) }, signal });
    },
    action,
    resourceAction(resource, callback, payload = {}, { signal } = {}) {
      if (typeof callback !== "string" || !callback.trim()) throw Error("Action callback is required");
      return request(`${resourcePath(resource)}/actions/${encodeURIComponent(callback)}/resource`, {
        method: "POST",
        body: { payload },
        signal
      });
    },
    async bulkAction(resource, callback, ids, payload = {}, { signal, onProgress, atomic = false } = {}) {
      const unique = [...new Set(ids.map(String))];
      if (atomic) {
        if (unique.length) await request(`${resourcePath(resource)}/actions/${encodeURIComponent(callback)}/bulk`, {
          method: "POST",
          body: { ids: unique, payload },
          signal
        });
        for (let index = 0; index < unique.length; index++)
          onProgress?.({ completed: index + 1, total: unique.length, id: unique[index], succeeded: index + 1, failed: 0 });
        return { succeeded: unique, failed: [] };
      }
      const succeeded = [], failed = [];
      for (let index = 0; index < unique.length; index++) {
        const id = unique[index];
        try {
          await action(resource, callback, id, payload, { signal });
          succeeded.push(id);
        } catch (error) {
          failed.push({ id, error });
        }
        onProgress?.({ completed: index + 1, total: unique.length, id, succeeded: succeeded.length, failed: failed.length });
      }
      return { succeeded, failed };
    }
  });
}
function createGraphQLProvider({
  endpoint,
  operations,
  fetcher = (...args) => fetch(...args),
  credentials = "same-origin",
  headers = {}
} = {}) {
  if (typeof endpoint !== "string" || !endpoint.trim() || typeof fetcher !== "function")
    throw Error("A GraphQL endpoint and fetch implementation are required");
  async function request(document2, { variables = {}, signal } = {}) {
    if (typeof document2 !== "string" || !document2.trim()) throw Error("A GraphQL document is required");
    const response = await fetcher(endpoint, {
      method: "POST",
      credentials,
      headers: { Accept: "application/json", "Content-Type": "application/json", ...typeof headers === "function" ? headers() : headers },
      body: JSON.stringify({ query: document2, variables }),
      ...signal ? { signal } : {}
    });
    let result;
    try {
      result = await response.json();
    } catch {
      throw Error(`GraphQL response was not JSON (${response.status})`);
    }
    if (!response.ok || result.errors?.length) {
      const error = Error(result.errors?.map((entry) => entry.message).join("; ") || `GraphQL request failed (${response.status})`);
      error.status = response.status;
      error.errors = result.errors ?? [];
      throw error;
    }
    return result.data;
  }
  async function run(name, input, signal) {
    const build = operations?.[name];
    if (typeof build !== "function") throw Error(`GraphQL operation '${name}' is not configured`);
    const operation = build(input);
    const data = await request(operation.document, { variables: operation.variables ?? {}, signal });
    return operation.select ? operation.select(data) : data;
  }
  return Object.freeze({
    request,
    list(resource, query = {}) {
      return run("list", { resource, query }, query.signal);
    },
    get(resource, id, { signal } = {}) {
      return run("get", { resource, id: String(id) }, signal);
    },
    create(resource, values, { signal } = {}) {
      return run("create", { resource, values }, signal);
    },
    update(resource, id, values, { signal } = {}) {
      return run("update", { resource, id: String(id), values }, signal);
    },
    remove(resource, id, { signal } = {}) {
      return run("remove", { resource, id: String(id) }, signal);
    },
    action(resource, callback, id, payload = {}, { signal } = {}) {
      return run("action", { resource, callback, id: String(id), payload }, signal);
    },
    resourceAction(resource, callback, payload = {}, { signal } = {}) {
      return run("resourceAction", { resource, callback, payload }, signal);
    },
    async bulkAction(resource, callback, ids, payload = {}, { signal, onProgress, atomic = false } = {}) {
      const unique = [...new Set(ids.map(String))], succeeded = [], failed = [];
      if (atomic) {
        const result = await run("bulkAction", { resource, callback, ids: unique, payload, atomic: true }, signal);
        for (let index = 0; index < unique.length; index++)
          onProgress?.({ completed: index + 1, total: unique.length, id: unique[index], succeeded: index + 1, failed: 0 });
        return result ?? { succeeded: unique, failed: [] };
      }
      for (let index = 0; index < unique.length; index++) {
        const id = unique[index];
        try {
          await run("action", { resource, callback, id, payload }, signal);
          succeeded.push(id);
        } catch (error) {
          failed.push({ id, error });
        }
        onProgress?.({ completed: index + 1, total: unique.length, id, succeeded: succeeded.length, failed: failed.length });
      }
      return { succeeded, failed };
    }
  });
}
function withQueryCache(provider, { ttlMs = 15e3, now = () => Date.now() } = {}) {
  if (!provider || typeof provider.list !== "function" || !Number.isFinite(ttlMs) || ttlMs < 0)
    throw Error("A provider and non-negative cache TTL are required");
  const cache = /* @__PURE__ */ new Map();
  let generation = 0;
  const keyFor = (resource, query) => JSON.stringify([resource, query.search ?? "", query.filters ?? {}, query.sort ?? null, query.page ?? 0, query.pageSize ?? 25]);
  function invalidate(resource) {
    generation++;
    if (resource === void 0) cache.clear();
    else for (const key of cache.keys()) if (JSON.parse(key)[0] === resource) cache.delete(key);
  }
  async function mutate(resource, method, ...args) {
    const result = await provider[method](resource, ...args);
    invalidate(resource);
    return result;
  }
  return Object.freeze({
    ...provider,
    async list(resource, query = {}) {
      if (query.signal || ttlMs === 0) return provider.list(resource, query);
      const key = keyFor(resource, query), hit = cache.get(key);
      if (hit && hit.expires > now()) return structuredClone(hit.value);
      const started = generation;
      const value = await provider.list(resource, query);
      if (started !== generation) return value;
      if (cache.size >= 256) cache.delete(cache.keys().next().value);
      cache.set(key, { value: structuredClone(value), expires: now() + ttlMs });
      return value;
    },
    seed(resource, query, value) {
      cache.set(keyFor(resource, query ?? {}), { value: structuredClone(value), expires: now() + ttlMs });
    },
    invalidate,
    create(resource, ...args) {
      return mutate(resource, "create", ...args);
    },
    update(resource, ...args) {
      return mutate(resource, "update", ...args);
    },
    remove(resource, ...args) {
      return mutate(resource, "remove", ...args);
    },
    action(resource, ...args) {
      return mutate(resource, "action", ...args);
    },
    resourceAction(resource, ...args) {
      return mutate(resource, "resourceAction", ...args);
    },
    async bulkAction(resource, ...args) {
      const result = await provider.bulkAction(...[resource, ...args]);
      if (result.succeeded.length) invalidate(resource);
      return result;
    }
  });
}
function subscribeToEvents(url, { onEvent, onError, EventSourceType = globalThis.EventSource, withCredentials = true } = {}) {
  if (typeof url !== "string" || !url.trim() || typeof onEvent !== "function" || typeof EventSourceType !== "function")
    throw Error("An event URL, EventSource implementation and onEvent callback are required");
  const source = new EventSourceType(url, { withCredentials });
  source.onmessage = (message) => {
    try {
      onEvent(JSON.parse(message.data));
    } catch (error) {
      onError?.(error);
    }
  };
  source.onerror = (error) => onError?.(error);
  return () => source.close();
}
function createRelationshipProvider({
  provider,
  parentResource,
  parentId,
  relatedResource,
  foreignKey,
  attachAction,
  detachAction,
  deleteAction
}) {
  if (!provider || typeof provider.list !== "function" || typeof provider.action !== "function")
    throw Error("A PanelKit data provider is required");
  if (![parentResource, relatedResource, foreignKey, attachAction, detachAction].every((value) => typeof value === "string" && value.trim()))
    throw Error("Parent, related resource, foreign key and action names are required");
  if (attachAction === detachAction) throw Error("Distinct relationship actions required");
  function key(value) {
    if (Array.isArray(value) && value.length && value.every((x) => typeof x === "string" && x.trim())) return JSON.stringify(value);
    if (typeof value === "string" && value.trim() || Number.isSafeInteger(value)) return String(value);
    throw Error("Invalid relationship key");
  }
  parentId = key(parentId);
  return Object.freeze({
    list(query = {}) {
      return provider.list(relatedResource, {
        ...query,
        filters: { ...query.filters, [foreignKey]: String(parentId) }
      });
    },
    attach(relatedId, payload = {}, options) {
      return provider.action(parentResource, attachAction, parentId, { ...payload, relatedId: key(relatedId) }, options);
    },
    async deleteRelated(relatedId, payload = {}, options) {
      if (!deleteAction || [attachAction, detachAction].includes(deleteAction)) throw Error("Distinct delete action required");
      return provider.action(parentResource, deleteAction, parentId, { ...payload, relatedId: key(relatedId) }, options);
    },
    detach(relatedId, payload = {}, options) {
      return provider.action(parentResource, detachAction, parentId, { ...payload, relatedId: key(relatedId) }, options);
    }
  });
}
function useResource(url, { revision = 0, delay = 0 } = {}) {
  const [tick, setTick] = useState2(0);
  const [state, set] = useState2({});
  const key = JSON.stringify([url, revision, tick]);
  useEffect2(() => {
    if (!url) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok)
          throw Error("Resource request failed (" + response.status + ")");
        const data = await response.json();
        if (!controller.signal.aborted) set({ key, data });
      } catch (error) {
        if (!controller.signal.aborted) set({ key, error });
      }
    }, delay);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [key, url, delay]);
  const current = state.key === key;
  return {
    data: current ? state.data : void 0,
    error: current ? state.error : void 0,
    loading: !!url && !current,
    refresh: () => setTick((n) => n + 1)
  };
}
function Pagination({
  page,
  size,
  total,
  onChange,
  previous,
  next,
  disabled = false,
  compact = false
}) {
  const { t } = usePanel();
  previous ??= t?.("pagination.previous", "Previous") ?? "Previous";
  next ??= t?.("pagination.next", "Next") ?? "Next";
  const end = Math.min(total, (page + 1) * size);
  if (compact)
    return h(
      "div",
      { className: "pages" },
      (total ? page * size + 1 : 0) + "\u2013" + end + " of " + total + " ",
      h(
        "button",
        {
          type: "button",
          className: "btn",
          title: "Previous page",
          disabled: page <= 0,
          onClick: () => onChange(page - 1)
        },
        previous
      ),
      h(
        "button",
        {
          type: "button",
          className: "btn",
          title: "Next page",
          disabled: disabled || end >= total,
          onClick: () => onChange(page + 1)
        },
        next
      )
    );
  return h(
    "nav",
    { "aria-label": "Pagination" },
    h(
      "button",
      {
        type: "button",
        disabled: page <= 0,
        onClick: () => onChange(page - 1)
      },
      previous
    ),
    h(
      "span",
      { "aria-live": "polite" },
      (total ? page * size + 1 : 0) + "\u2013" + end + " of " + total
    ),
    h(
      "button",
      {
        type: "button",
        disabled: disabled || end >= total,
        onClick: () => onChange(page + 1)
      },
      next
    )
  );
}
function VirtualList({
  items,
  height,
  rowHeight,
  renderRow,
  overscan = 4,
  label
}) {
  const { t } = usePanel();
  label ??= t?.("list.records", "Records") ?? "Records";
  const ref = useRef2(null);
  const [top, scroll] = useState2(0);
  useEffect2(() => {
    if (ref.current) scroll(ref.current.scrollTop);
  }, [items.length, height, rowHeight]);
  if (!(height > 0 && rowHeight > 0))
    throw Error("Positive dimensions required");
  const first = Math.max(
    0,
    Math.floor(
      Math.min(top, Math.max(0, items.length * rowHeight - height)) / rowHeight
    ) - overscan
  );
  return h(
    "div",
    {
      ref,
      role: "list",
      "aria-label": label,
      tabIndex: 0,
      onScroll: (e) => scroll(e.currentTarget.scrollTop),
      style: { height, overflow: "auto" }
    },
    h(
      "div",
      { style: { height: items.length * rowHeight, position: "relative" } },
      items.slice(first, first + Math.ceil(height / rowHeight) + 2 * overscan + 1).map((item, i) => {
        const index = i + first;
        return h(
          "div",
          {
            key: index,
            role: "listitem",
            "aria-setsize": items.length,
            "aria-posinset": index + 1,
            style: {
              position: "absolute",
              top: index * rowHeight,
              height: rowHeight,
              width: "100%"
            }
          },
          renderRow(item, index)
        );
      })
    )
  );
}

// resilience.js
function resilientProvider(provider, { retries = 1, delay = 150 } = {}) {
  if (!Number.isInteger(retries) || retries < 0 || retries > 5) throw Error("Invalid retry limit");
  const active = /* @__PURE__ */ new Map();
  async function latest(key, resource, query = {}) {
    active.get(key)?.abort();
    const task = new AbortController();
    active.set(key, task);
    const signal = query.signal ? AbortSignal.any([query.signal, task.signal]) : task.signal;
    try {
      for (let i = 0; ; i++) {
        signal.throwIfAborted();
        try {
          const data = await provider.list(resource, { ...query, signal });
          signal.throwIfAborted();
          return data;
        } catch (error) {
          signal.throwIfAborted();
          if (i >= retries || ![429, 502, 503, 504].includes(error.status)) throw error;
          await new Promise((resolve, reject) => {
            const cancel = () => {
              clearTimeout(timer);
              reject(signal.reason);
            };
            const timer = setTimeout(() => {
              signal.removeEventListener("abort", cancel);
              resolve();
            }, delay * 2 ** i);
            signal.addEventListener("abort", cancel, { once: true });
          });
        }
      }
    } finally {
      if (active.get(key) === task) active.delete(key);
    }
  }
  const pending = /* @__PURE__ */ new Set();
  return {
    ...provider,
    latest,
    cancel: (key) => active.get(key)?.abort(),
    async optimistic(key, apply, commit) {
      if (pending.has(key)) throw Error("Mutation in progress");
      pending.add(key);
      try {
        const rollback = apply();
        try {
          return await commit();
        } catch (error) {
          rollback();
          throw error;
        }
      } finally {
        pending.delete(key);
      }
    }
  };
}
function connectInvalidation(cache, channel) {
  const listener = (event) => {
    if (typeof event.data?.resource === "string") cache.invalidate(event.data.resource);
  };
  channel.addEventListener("message", listener);
  return {
    invalidate(resource) {
      cache.invalidate(resource);
      channel.postMessage({ resource });
    },
    close() {
      channel.removeEventListener("message", listener);
    }
  };
}

// collections.jsx
import React2, { useState as useState3, useEffect as useEffect3 } from "react";
import { Fragment as Fragment2, jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
var getId = (r) => r.id;
function Table(props) {
  if (!props.server && (props.exportable || props.viewKey)) return /* @__PURE__ */ jsx2(SavedTable, { ...props });
  return /* @__PURE__ */ jsx2(QueryTable, { ...props });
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
  const [q, search] = useState3(""), [filter, apply] = useState3({}), [sort, setSort] = useState3(null), [page, setPage] = useState3(0), [selected, select] = useState3([]);
  const [viewMessage, viewNotice] = useState3("");
  useEffect3(() => {
    search("");
    apply({});
    setSort(null);
    setPage(0);
    select([]);
    viewNotice("");
    if (!viewKey) return;
    try {
      const saved = JSON.parse(
        localStorage.getItem("panelkit.table." + viewKey)
      );
      if (saved?.version !== 1) return;
      if (typeof saved.search === "string") search(saved.search.slice(0, 256));
      if (saved.filters && typeof saved.filters === "object" && !Array.isArray(saved.filters))
        apply(
          Object.fromEntries(
            Object.entries(saved.filters).filter(
              ([k, v]) => filters.some((f) => f.key === k) && typeof v === "string"
            )
          )
        );
      if (saved.sort && columns.some(
        (c) => (typeof c === "string" ? c : c.key) === saved.sort.key
      ) && [1, -1].includes(saved.sort.d))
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
          JSON.stringify({ version: 1, search: q, filters: filter, sort })
        );
      viewNotice(clear ? "View reset" : "View saved");
    } catch {
      viewNotice("Browser storage unavailable");
    }
  }
  const cols = columns.map(
    (c) => typeof c === "string" ? { key: c, label: c } : c
  );
  const get = (r, c) => c.value ? c.value(r) : r[c.key];
  let visible = searchable || filters.length ? rows.filter(
    (r) => (!q || cols.some(
      (c) => String(get(r, c) ?? "").toLowerCase().includes(q.toLowerCase())
    )) && filters.every(
      (f) => !filter[f.key] || String(r[f.key]) === filter[f.key]
    )
  ) : rows;
  if (sort && !onSort) {
    const c = cols.find((c2) => c2.key === sort.key);
    if (c)
      visible = [...visible].sort(
        (a, b) => String(get(a, c) ?? "").localeCompare(
          String(get(b, c) ?? ""),
          void 0,
          { numeric: true }
        ) * sort.d
      );
  }
  const n = visible.length, size = Math.max(1, pageSize), p = Math.min(page, Math.max(0, Math.ceil(n / size) - 1));
  const exportRowsData = visible;
  if (paginated) visible = visible.slice(p * size, p * size + size);
  const ids = visible.map(rowKey), chosen = visible.filter((r) => selected.includes(rowKey(r)));
  function exportRows() {
    const csvCell2 = (value) => {
      let text = value == null ? "" : String(value);
      if (/^[\s]*[=+@\-\t\r]/.test(text)) text = "'" + text;
      return '"' + text.replaceAll('"', '""') + '"';
    };
    const csv = [
      cols.map((c) => csvCell2(typeof c.label === "string" ? c.label : c.key)).join(","),
      ...exportRowsData.map(
        (row) => cols.map((c) => csvCell2(get(row, c))).join(",")
      )
    ].join("\r\n");
    const url = URL.createObjectURL(
      new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" })
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = exportFilename.endsWith(".csv") ? exportFilename : exportFilename + ".csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 0);
  }
  function reset() {
    setPage(0);
    select([]);
  }
  return /* @__PURE__ */ jsxs2("div", { ...props, className: "scroll " + className, children: [
    (searchable || exportable || viewKey || filters.length > 0 || bulkActions.length > 0 && chosen.length > 0) && /* @__PURE__ */ jsxs2("div", { className: "pk-row filters", children: [
      searchable && /* @__PURE__ */ jsx2(
        TextInput,
        {
          type: "search",
          "aria-label": "Search rows",
          placeholder: "Search\u2026",
          value: q,
          onChange: (e) => {
            search(e.target.value);
            reset();
          }
        }
      ),
      viewKey && /* @__PURE__ */ jsxs2(Fragment2, { children: [
        /* @__PURE__ */ jsx2(Button, { type: "button", onClick: () => saveView(), children: "Save view" }),
        /* @__PURE__ */ jsx2(Button, { type: "button", onClick: () => saveView(true), children: "Reset view" }),
        /* @__PURE__ */ jsx2("span", { role: "status", children: viewMessage })
      ] }),
      exportable && /* @__PURE__ */ jsx2(Button, { type: "button", onClick: exportRows, children: "Export CSV" }),
      filters.map((f) => /* @__PURE__ */ jsx2(
        Select,
        {
          "aria-label": f.label,
          value: filter[f.key] ?? "",
          onChange: (e) => {
            apply({ ...filter, [f.key]: e.target.value });
            reset();
          },
          options: [{ value: "", label: f.label }, ...f.options]
        },
        f.key
      )),
      bulkActions.map((a) => /* @__PURE__ */ jsxs2(
        Button,
        {
          type: "button",
          disabled: !chosen.length,
          onClick: () => {
            a.run(chosen);
            select([]);
          },
          children: [
            a.label,
            " (",
            chosen.length,
            ")"
          ]
        },
        a.label
      ))
    ] }),
    /* @__PURE__ */ jsxs2("table", { className: stacked ? "pk-stacked" : void 0, children: [
      /* @__PURE__ */ jsx2("thead", { children: /* @__PURE__ */ jsxs2("tr", { children: [
        bulkActions.length > 0 && /* @__PURE__ */ jsx2("th", { children: /* @__PURE__ */ jsx2(
          "input",
          {
            "aria-label": "Select page",
            type: "checkbox",
            checked: !!ids.length && chosen.length === ids.length,
            onChange: (e) => select(e.target.checked ? ids : [])
          }
        ) }),
        cols.map((c) => /* @__PURE__ */ jsx2(
          "th",
          {
            "aria-sort": sort?.key === c.key ? sort.d === 1 ? "ascending" : "descending" : void 0,
            children: (sortable || onSort) && c.sortable !== false ? /* @__PURE__ */ jsxs2(
              "button",
              {
                type: "button",
                onClick: () => {
                  const d = sort?.key === c.key ? -sort.d : 1;
                  setSort({ key: c.key, d });
                  reset();
                  onSort?.(c.key, d);
                },
                children: [
                  c.label ?? c.key,
                  sortIcon ?? /* @__PURE__ */ jsx2(Icon, { name: "sort", fallback: "\u2195" })
                ]
              }
            ) : c.label ?? c.key
          },
          c.key
        ))
      ] }) }),
      /* @__PURE__ */ jsx2("tbody", { children: visible.map((r) => /* @__PURE__ */ jsxs2(
        "tr",
        {
          tabIndex: onRowClick ? 0 : void 0,
          onClick: (e) => {
            if (!e.target.closest("input,button,a,select,textarea,label"))
              onRowClick?.(r);
          },
          onKeyDown: (e) => {
            if (e.target === e.currentTarget && e.key === "Enter")
              onRowClick?.(r);
          },
          children: [
            bulkActions.length > 0 && /* @__PURE__ */ jsx2("td", { children: /* @__PURE__ */ jsx2(
              "input",
              {
                type: "checkbox",
                "aria-label": "Select " + rowKey(r),
                checked: selected.includes(rowKey(r)),
                onChange: (e) => select(
                  e.target.checked ? [...selected, rowKey(r)] : selected.filter((k) => k !== rowKey(r))
                )
              }
            ) }),
            cols.map((c) => /* @__PURE__ */ jsxs2("td", { children: [
              stacked && /* @__PURE__ */ jsx2("span", { "aria-hidden": "true", className: "pk-cell-label", children: typeof c.label === "string" ? c.label : c.key }),
              c.render ? c.render(r, get(r, c)) : get(r, c)
            ] }, c.key))
          ]
        },
        rowKey(r)
      )) })
    ] }),
    !visible.length && /* @__PURE__ */ jsx2("p", { className: "empty", children: empty }),
    paginated && /* @__PURE__ */ jsx2(
      Pagination,
      {
        page: p,
        total: n,
        size,
        onChange: (i) => {
          setPage(i);
          select([]);
        }
      }
    )
  ] });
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
  const [q, search] = useState3(""), [filter, apply] = useState3({}), [sort, setSort] = useState3(null), [page, setPage] = useState3(0), [selected, select] = useState3([]);
  const cols = columns.map(
    (c) => typeof c === "string" ? { key: c, label: c } : c
  );
  const get = (r, c) => c.value ? c.value(r) : r[c.key];
  let visible = server ? rows : searchable || filters.length ? rows.filter(
    (r) => (!q || cols.some(
      (c) => String(get(r, c) ?? "").toLowerCase().includes(q.toLowerCase())
    )) && filters.every(
      (f) => !filter[f.key] || String(r[f.key]) === filter[f.key]
    )
  ) : rows;
  if (sort && !onSort && !server) {
    const c = cols.find((c2) => c2.key === sort.key);
    if (c)
      visible = [...visible].sort(
        (a, b) => String(get(a, c) ?? "").localeCompare(
          String(get(b, c) ?? ""),
          void 0,
          { numeric: true }
        ) * sort.d
      );
  }
  const n = server?.total ?? visible.length, size = Math.max(1, server?.pageSize ?? pageSize), p = server?.page ?? Math.min(page, Math.max(0, Math.ceil(n / size) - 1));
  if (paginated && !server) visible = visible.slice(p * size, p * size + size);
  const ids = visible.map(rowKey), chosen = visible.filter((r) => selected.includes(rowKey(r)));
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
      pageSize: size
    });
  }
  return /* @__PURE__ */ jsxs2("div", { ...props, className: "scroll " + className, children: [
    (searchable || filters.length > 0 || bulkActions.length > 0 && chosen.length > 0) && /* @__PURE__ */ jsxs2("div", { className: "pk-row filters", children: [
      searchable && /* @__PURE__ */ jsx2(
        TextInput,
        {
          type: "search",
          "aria-label": t?.("table.searchLabel", "Search rows") ?? "Search rows",
          placeholder: t?.("table.search", "Search\u2026") ?? "Search\u2026",
          value: q,
          onChange: (e) => {
            search(e.target.value);
            reset();
            notifyQuery({ search: e.target.value });
          }
        }
      ),
      filters.map((f) => /* @__PURE__ */ jsx2(
        Select,
        {
          "aria-label": f.label,
          value: filter[f.key] ?? "",
          onChange: (e) => {
            const next = { ...filter, [f.key]: e.target.value };
            apply(next);
            reset();
            notifyQuery({ filters: next });
          },
          options: [{ value: "", label: f.label }, ...f.options]
        },
        f.key
      )),
      bulkActions.map((a) => /* @__PURE__ */ jsxs2(
        Button,
        {
          type: "button",
          disabled: !chosen.length,
          onClick: () => {
            a.run(chosen);
            select([]);
          },
          children: [
            a.label,
            " (",
            chosen.length,
            ")"
          ]
        },
        a.label
      ))
    ] }),
    /* @__PURE__ */ jsxs2("table", { className: stacked ? "pk-stacked" : void 0, children: [
      /* @__PURE__ */ jsx2("thead", { children: /* @__PURE__ */ jsxs2("tr", { children: [
        bulkActions.length > 0 && /* @__PURE__ */ jsx2("th", { children: /* @__PURE__ */ jsx2(
          "input",
          {
            "aria-label": "Select page",
            type: "checkbox",
            checked: !!ids.length && chosen.length === ids.length,
            onChange: (e) => select(e.target.checked ? ids : [])
          }
        ) }),
        cols.map((c) => /* @__PURE__ */ jsx2(
          "th",
          {
            "aria-sort": sort?.key === c.key ? sort.d === 1 ? "ascending" : "descending" : void 0,
            children: (sortable || onSort || server && onQueryChange) && c.sortable !== false ? /* @__PURE__ */ jsxs2(
              "button",
              {
                type: "button",
                onClick: () => {
                  const d = sort?.key === c.key ? -sort.d : 1;
                  setSort({ key: c.key, d });
                  reset();
                  onSort?.(c.key, d);
                  notifyQuery({ sort: { key: c.key, d } });
                },
                children: [
                  c.label ?? c.key,
                  sortIcon ?? /* @__PURE__ */ jsx2(Icon, { name: "sort", fallback: "\u2195" })
                ]
              }
            ) : c.label ?? c.key
          },
          c.key
        ))
      ] }) }),
      /* @__PURE__ */ jsx2("tbody", { children: visible.map((r) => /* @__PURE__ */ jsxs2(
        "tr",
        {
          tabIndex: onRowClick ? 0 : void 0,
          onClick: (e) => {
            if (!e.target.closest("input,button,a,select,textarea,label"))
              onRowClick?.(r);
          },
          onKeyDown: (e) => {
            if (e.target === e.currentTarget && e.key === "Enter")
              onRowClick?.(r);
          },
          children: [
            bulkActions.length > 0 && /* @__PURE__ */ jsx2("td", { children: /* @__PURE__ */ jsx2(
              "input",
              {
                type: "checkbox",
                "aria-label": "Select " + rowKey(r),
                checked: selected.includes(rowKey(r)),
                onChange: (e) => select(
                  e.target.checked ? [...selected, rowKey(r)] : selected.filter((k) => k !== rowKey(r))
                )
              }
            ) }),
            cols.map((c) => /* @__PURE__ */ jsxs2("td", { children: [
              stacked && /* @__PURE__ */ jsx2("span", { "aria-hidden": "true", className: "pk-cell-label", children: typeof c.label === "string" ? c.label : c.key }),
              c.render ? c.render(r, get(r, c)) : get(r, c)
            ] }, c.key))
          ]
        },
        rowKey(r)
      )) })
    ] }),
    !visible.length && /* @__PURE__ */ jsx2("p", { className: "empty", children: empty }),
    paginated && /* @__PURE__ */ jsx2(
      Pagination,
      {
        page: p,
        total: n,
        size,
        onChange: (i) => {
          setPage(i);
          select([]);
          notifyQuery({ page: i });
        }
      }
    )
  ] });
}
function RelationshipManager({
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
  className = ""
}) {
  const { t } = usePanel();
  title ??= t?.("relationship.title", "Related records") ?? "Related records";
  empty ??= t?.("relationship.empty", "No related records found") ?? "No related records found";
  const [pending, setPending] = useState3(false);
  const [error, setError] = useState3("");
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
    render: (row) => /* @__PURE__ */ jsxs2("div", { className: "pk-row", children: [
      onEdit && /* @__PURE__ */ jsx2(Button, { type: "button", disabled: pending, onClick: () => run(onEdit, row), children: t?.("actions.edit", "Edit") ?? "Edit" }),
      onDetach && /* @__PURE__ */ jsx2(Button, { type: "button", disabled: pending, onClick: () => run(onDetach, row), children: t?.("relationship.detach", "Detach") ?? "Detach" }),
      onDelete && /* @__PURE__ */ jsx2(Button, { type: "button", className: "danger", disabled: pending, onClick: () => run(onDelete, row), children: t?.("actions.delete", "Delete") ?? "Delete" })
    ] })
  };
  return /* @__PURE__ */ jsxs2("section", { className: `pk-relationship-manager ${className}`, "aria-label": title, children: [
    /* @__PURE__ */ jsxs2("div", { className: "pk-row pk-relation-actions", children: [
      /* @__PURE__ */ jsx2("h2", { children: title }),
      onAttach && /* @__PURE__ */ jsx2(Button, { type: "button", disabled: pending, onClick: () => run(onAttach), children: t?.("relationship.attach", "Attach existing") ?? "Attach existing" }),
      onCreate && /* @__PURE__ */ jsx2(Button, { type: "button", disabled: pending, onClick: () => run(onCreate), children: t?.("relationship.create", "Create related") ?? "Create related" })
    ] }),
    error && /* @__PURE__ */ jsx2("p", { role: "alert", children: error }),
    /* @__PURE__ */ jsx2(
      Table,
      {
        rows,
        stacked: true,
        columns: onEdit || onDetach || onDelete ? [...columns, actionColumn] : columns,
        sortable: Boolean(onQueryChange),
        searchable: Boolean(onQueryChange),
        filters,
        paginated: Boolean(onQueryChange),
        server: onQueryChange ? { total, page, pageSize } : void 0,
        onQueryChange,
        empty
      }
    )
  ] });
}
function AuditLog({ events = [], empty, className = "", ...props }) {
  const { t } = usePanel();
  const label = (key, fallback) => t?.(`audit.${key}`, fallback) ?? fallback;
  const columns = [
    { key: "occurredAt", label: label("time", "Time"), value: (event) => event.occurredAt ?? event.time ?? "" },
    { key: "actor", label: label("actor", "Actor") },
    { key: "operation", label: label("operation", "Operation") },
    { key: "resource", label: label("resource", "Resource") },
    { key: "recordId", label: label("record", "Record"), value: (event) => event.recordId ?? event.id ?? "" },
    { key: "changes", label: label("changes", "Changes"), sortable: false, render: (event) => {
      if (event.before === void 0 && event.after === void 0) return "\u2014";
      return /* @__PURE__ */ jsxs2("details", { className: "pk-audit-details", children: [
        /* @__PURE__ */ jsx2("summary", { children: label("viewChanges", "View changes") }),
        /* @__PURE__ */ jsxs2("div", { className: "pk-audit-diff", children: [
          event.before !== void 0 && /* @__PURE__ */ jsxs2("div", { children: [
            /* @__PURE__ */ jsx2("strong", { children: label("before", "Before") }),
            /* @__PURE__ */ jsx2("pre", { children: JSON.stringify(event.before, null, 2) })
          ] }, "before"),
          event.after !== void 0 && /* @__PURE__ */ jsxs2("div", { children: [
            /* @__PURE__ */ jsx2("strong", { children: label("after", "After") }),
            /* @__PURE__ */ jsx2("pre", { children: JSON.stringify(event.after, null, 2) })
          ] }, "after")
        ] })
      ] });
    } }
  ];
  const rows = events.map((event, index) => ({
    ...event,
    id: event.id ?? `${event.occurredAt ?? event.time ?? "event"}:${event.resource ?? ""}:${event.recordId ?? event.id ?? index}:${index}`
  }));
  return /* @__PURE__ */ jsx2("section", { ...props, className: `pk-audit-log ${className}`, "aria-label": label("title", "Audit history"), children: /* @__PURE__ */ jsx2(Table, { rows, columns, empty: empty ?? label("empty", "No audit events") }) });
}
function Calendar({
  value,
  onChange,
  events = [],
  locale,
  renderDay,
  ...props
}) {
  const { locale: panelLocale } = usePanel();
  locale ??= panelLocale ?? "en-US";
  const [cursor, set] = useState3(
    () => new Date(value ? value + "T12:00:00" : Date.now())
  );
  const y = cursor.getFullYear(), m = cursor.getMonth(), offset = new Date(y, m, 1).getDay();
  const fmt = (date, options) => date.toLocaleDateString(locale, options);
  const shift = (n) => set(new Date(y, m + n, 1));
  return /* @__PURE__ */ jsxs2("div", { ...props, children: [
    /* @__PURE__ */ jsxs2("div", { className: "pk-row", children: [
      /* @__PURE__ */ jsx2(
        Button,
        {
          type: "button",
          "aria-label": "Previous month",
          onClick: () => shift(-1),
          children: "\u2039"
        }
      ),
      /* @__PURE__ */ jsx2("b", { "aria-live": "polite", children: fmt(cursor, { year: "numeric", month: "long" }) }),
      /* @__PURE__ */ jsx2(Button, { type: "button", "aria-label": "Next month", onClick: () => shift(1), children: "\u203A" })
    ] }),
    /* @__PURE__ */ jsxs2("div", { className: "pk-month", children: [
      Array.from({ length: 7 }, (_, i) => /* @__PURE__ */ jsx2("b", { children: fmt(new Date(2023, 0, 1 + i), { weekday: "short" }) }, i)),
      Array.from({ length: new Date(y, m + 1, 0).getDate() }, (_, i) => {
        const day = [
          y,
          String(m + 1).padStart(2, "0"),
          String(i + 1).padStart(2, "0")
        ].join("-"), list = events.filter((e) => e.date === day);
        return /* @__PURE__ */ jsx2(
          "button",
          {
            type: "button",
            style: { gridColumn: i === 0 ? offset + 1 : void 0 },
            "aria-label": day,
            "aria-pressed": day === value,
            onClick: () => onChange(day),
            children: renderDay ? renderDay(day, list) : /* @__PURE__ */ jsxs2(Fragment2, { children: [
              i + 1,
              list.map((e, k) => /* @__PURE__ */ jsx2("small", { children: e.title }, k))
            ] })
          },
          day
        );
      })
    ] })
  ] });
}
function drag(e, i) {
  e.dataTransfer.setData("application/x-panelkit-index", String(i));
}
function drop(e, items, move) {
  e.preventDefault();
  const s = e.dataTransfer.getData("application/x-panelkit-index");
  if (/^\d+$/.test(s) && +s < items.length) move(+s);
}
function Kanban({
  columns,
  items,
  onChange,
  renderItem = (item) => item.title,
  ...props
}) {
  const move = (i, column) => onChange(items.map((r, j) => j === i ? { ...r, column } : r));
  return /* @__PURE__ */ jsx2("div", { ...props, className: "pk-board " + (props.className || ""), children: columns.map((c) => /* @__PURE__ */ jsxs2(
    "section",
    {
      onDragOver: (e) => e.preventDefault(),
      onDrop: (e) => drop(e, items, (i) => move(i, c.id)),
      children: [
        /* @__PURE__ */ jsx2("h3", { children: c.label }),
        items.map(
          (r, i) => r.column === c.id && /* @__PURE__ */ jsxs2("article", { draggable: true, onDragStart: (e) => drag(e, i), children: [
            renderItem(r),
            /* @__PURE__ */ jsx2(
              Select,
              {
                "aria-label": "Move " + r.title,
                value: c.id,
                onChange: (e) => move(i, e.target.value),
                options: columns.map((x) => ({
                  value: x.id,
                  label: x.label
                }))
              }
            )
          ] }, r.id)
        )
      ]
    },
    c.id
  )) });
}
function MediaManager({
  items,
  onUpload,
  onRemove,
  onSelect,
  renderItem,
  ...props
}) {
  return /* @__PURE__ */ jsxs2("div", { ...props, children: [
    onUpload && /* @__PURE__ */ jsx2(
      FileUpload,
      {
        multiple: true,
        accept: "image/*",
        label: "Upload media",
        onFiles: onUpload
      }
    ),
    /* @__PURE__ */ jsx2("div", { className: "pk-gallery", children: items.map((item) => /* @__PURE__ */ jsxs2("article", { children: [
      /* @__PURE__ */ jsx2("button", { type: "button", onClick: () => onSelect?.(item), children: renderItem ? renderItem(item) : /* @__PURE__ */ jsxs2(Fragment2, { children: [
        /* @__PURE__ */ jsx2("img", { loading: "lazy", src: item.src, alt: item.name }),
        item.name
      ] }) }),
      onRemove && /* @__PURE__ */ jsx2(
        Button,
        {
          type: "button",
          "aria-label": "Remove " + item.name,
          onClick: () => onRemove(item),
          children: "Remove"
        }
      )
    ] }, item.id)) })
  ] });
}
function FormBuilder({
  fields,
  onChange,
  types = ["text", "number", "date", "email", "textarea", "select"],
  ...props
}) {
  function update(i, patch) {
    onChange(fields.map((f, j) => i === j ? { ...f, ...patch } : f));
  }
  function move(i, j) {
    const next = fields.slice();
    next.splice(j, 0, ...next.splice(i, 1));
    onChange(next);
  }
  return /* @__PURE__ */ jsxs2("div", { ...props, children: [
    fields.map((f, i) => /* @__PURE__ */ jsxs2(
      "div",
      {
        className: "pk-row",
        draggable: true,
        onDragStart: (e) => drag(e, i),
        onDragOver: (e) => e.preventDefault(),
        onDrop: (e) => drop(e, fields, (j) => move(j, i)),
        children: [
          /* @__PURE__ */ jsx2(
            TextInput,
            {
              "aria-label": "Field label",
              value: f.label,
              onChange: (e) => update(i, { label: e.target.value })
            }
          ),
          /* @__PURE__ */ jsx2(
            Select,
            {
              "aria-label": "Field type",
              options: types,
              value: f.type,
              onChange: (e) => update(i, { type: e.target.value })
            }
          ),
          f.type === "select" && /* @__PURE__ */ jsx2(
            TextInput,
            {
              "aria-label": "Comma separated options",
              value: f.options?.join(",") ?? "",
              onChange: (e) => update(i, { options: e.target.value.split(",") })
            }
          ),
          /* @__PURE__ */ jsxs2("label", { children: [
            /* @__PURE__ */ jsx2(
              "input",
              {
                type: "checkbox",
                checked: !!f.required,
                onChange: (e) => update(i, { required: e.target.checked })
              }
            ),
            "Required"
          ] }),
          /* @__PURE__ */ jsx2(
            Button,
            {
              type: "button",
              disabled: !i,
              "aria-label": "Move up",
              onClick: () => move(i, i - 1),
              children: "\u2191"
            }
          ),
          /* @__PURE__ */ jsx2(
            Button,
            {
              type: "button",
              disabled: i === fields.length - 1,
              "aria-label": "Move down",
              onClick: () => move(i, i + 1),
              children: "\u2193"
            }
          ),
          /* @__PURE__ */ jsx2(
            Button,
            {
              type: "button",
              onClick: () => onChange(fields.filter((x) => x !== f)),
              children: "Remove"
            }
          )
        ]
      },
      f.id
    )),
    /* @__PURE__ */ jsx2(
      Button,
      {
        type: "button",
        className: "primary",
        onClick: () => onChange([
          ...fields,
          {
            type: types[0],
            id: crypto.randomUUID?.() ?? crypto.getRandomValues(new Uint32Array(4)).join("-"),
            label: "New field"
          }
        ]),
        children: "Add field"
      }
    )
  ] });
}
function SchemaFields({ fields, renderField, view, role, ...props }) {
  const operation = view === "list" || view === "detail" ? "read" : view === "create" ? "create" : view === "edit" ? "update" : view === "filter" ? "filter" : void 0;
  const visibleFields = view ? fields.filter((field2) => field2.views?.[view] !== false && (!role || !operation || !field2.access?.[operation] || field2.access[operation].includes(role))) : fields;
  return /* @__PURE__ */ jsx2("div", { ...props, className: "fields " + (props.className || ""), children: visibleFields.map((f) => {
    const Input = f.type === "select" ? Select : f.type === "textarea" ? "textarea" : TextInput;
    return /* @__PURE__ */ jsx2(React2.Fragment, { children: renderField?.(f) ?? /* @__PURE__ */ jsxs2("label", { children: [
      f.label,
      /* @__PURE__ */ jsx2(
        Input,
        {
          "aria-label": f.label,
          name: f.id,
          required: f.required,
          ...Input === Select ? { options: f.options ?? [] } : Input === TextInput ? { type: f.type } : {}
        }
      )
    ] }) }, f.id);
  }) });
}

// commerce.jsx
import React3, { useEffect as useEffect4, useRef as useRef3, useState as useState4 } from "react";
import { jsx as jsx3, jsxs as jsxs3 } from "react/jsx-runtime";
var cx2 = (...values) => values.filter(Boolean).join(" ");
function StoreBrand({ brand, mark, caption, className, ...props }) {
  const initials = String(brand ?? "Store").trim().slice(0, 1).toUpperCase();
  return /* @__PURE__ */ jsxs3("div", { ...props, className: cx2("pk-brand", className), children: [
    /* @__PURE__ */ jsx3("span", { className: "pk-brand-mark", "aria-hidden": "true", children: mark ?? initials }),
    /* @__PURE__ */ jsxs3("span", { className: "pk-brand-copy", children: [
      /* @__PURE__ */ jsx3("strong", { children: brand }),
      caption && /* @__PURE__ */ jsx3("small", { children: caption })
    ] })
  ] });
}
function ProductImage({
  src,
  alt = "Product image",
  fallback,
  aspectRatio = "1 / 1",
  fit = "cover",
  className,
  onError,
  ...props
}) {
  const [failed, setFailed] = useState4(false);
  useEffect4(() => setFailed(false), [src]);
  return /* @__PURE__ */ jsx3(
    "span",
    {
      ...props,
      className: cx2("pk-product-image", className),
      style: { aspectRatio, ...props.style },
      role: failed || !src ? "img" : void 0,
      "aria-label": failed || !src ? alt : void 0,
      children: src && !failed ? /* @__PURE__ */ jsx3(
        "img",
        {
          src,
          alt,
          loading: "lazy",
          style: { objectFit: fit },
          onError: (event) => {
            setFailed(true);
            onError?.(event);
          }
        }
      ) : /* @__PURE__ */ jsx3("span", { className: "pk-product-fallback", "aria-hidden": "true", children: fallback ?? "\u25C7" })
    }
  );
}
function Money({
  value,
  currency = "USD",
  locale,
  compact = false,
  ...props
}) {
  const panel = usePanel();
  locale ??= panel.locale ?? "en-US";
  const amount = Number(value);
  const formatted = Number.isFinite(amount) ? new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    notation: compact ? "compact" : "standard",
    maximumFractionDigits: 2
  }).format(amount) : "\u2014";
  return /* @__PURE__ */ jsx3("span", { ...props, className: cx2("pk-money", props.className), children: formatted });
}
var statusTone = (value) => {
  const key = String(value ?? "").trim().toLowerCase();
  if (["cancelled", "canceled", "refund", "refunded", "failed", "inactive", "sold out", "expired", "rejected", "error", "unavailable"].includes(key)) return "danger";
  if (["paid", "complete", "completed", "delivered", "active", "available", "in stock", "ready", "approved", "success", "fulfilled", "shipped"].includes(key)) return "success";
  if (["pending", "processing", "low stock", "review", "scheduled", "draft", "awaiting payment"].includes(key)) return "warning";
  return "neutral";
};
function StatusBadge({ value, tone, className, ...props }) {
  return /* @__PURE__ */ jsx3(
    Badge,
    {
      ...props,
      value,
      className: cx2("pk-status", `pk-status-${tone ?? statusTone(value)}`, className)
    }
  );
}
function PeriodSelector({
  value,
  options = [],
  onChange,
  label = "Reporting period",
  icon,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxs3("label", { className: cx2("pk-period", className), children: [
    icon && /* @__PURE__ */ jsx3("span", { "aria-hidden": "true", children: icon }),
    /* @__PURE__ */ jsx3(
      "select",
      {
        ...props,
        "aria-label": label,
        value,
        onChange: (event) => onChange?.(event.target.value, event),
        children: options.map((option) => {
          const item = typeof option === "object" ? option : { value: option, label: option };
          return /* @__PURE__ */ jsx3("option", { value: item.value, disabled: item.disabled, children: item.label }, String(item.value));
        })
      }
    )
  ] });
}
function SelectionToolbar({
  count = 0,
  actions = [],
  onClear,
  label = "selected",
  className
}) {
  if (!count) return null;
  return /* @__PURE__ */ jsxs3("div", { className: cx2("pk-selection-toolbar", className), role: "toolbar", "aria-label": "Selected record actions", children: [
    /* @__PURE__ */ jsxs3("span", { className: "pk-selection-count", children: [
      /* @__PURE__ */ jsx3("strong", { children: count }),
      " ",
      label
    ] }),
    actions.map((action, index) => /* @__PURE__ */ jsxs3(
      Button,
      {
        type: "button",
        disabled: action.disabled,
        className: action.tone === "primary" ? "primary" : void 0,
        onClick: () => action.run?.(),
        children: [
          action.icon,
          action.label
        ]
      },
      action.key ?? action.label ?? index
    )),
    onClear && /* @__PURE__ */ jsx3(Button, { type: "button", className: "pk-selection-clear", onClick: onClear, children: "Clear selection" })
  ] });
}
function CommandPalette({
  open = false,
  items = [],
  loading = false,
  onSelect,
  onClose,
  title = "Quick search",
  placeholder = "Search orders, products, customers\u2026",
  empty = "No matching records",
  className
}) {
  const [query, setQuery] = useState4("");
  const [active, setActive] = useState4(0);
  const input = useRef3(null);
  const results = items.filter((item) => {
    const haystack = [item.label, item.description, item.group, item.keywords].filter((part2) => typeof part2 === "string").join(" ").toLocaleLowerCase();
    return haystack.includes(query.trim().toLocaleLowerCase());
  });
  const resultSignature = results.map((item) => String(item.id)).join("|");
  const enabled = results.filter((item) => !item.disabled);
  useEffect4(() => {
    if (!open) {
      setQuery("");
      setActive(0);
      return;
    }
    const frame = requestAnimationFrame(() => input.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [open]);
  useEffect4(() => setActive(0), [query, resultSignature]);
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
  return /* @__PURE__ */ jsx3(Modal, { open, onClose, "aria-label": title, className: cx2("pk-command-dialog", className), children: /* @__PURE__ */ jsxs3("div", { className: "pk-command", children: [
    /* @__PURE__ */ jsxs3("div", { className: "pk-command-input", children: [
      /* @__PURE__ */ jsx3("span", { "aria-hidden": "true", children: "\u2315" }),
      /* @__PURE__ */ jsx3(
        "input",
        {
          ref: input,
          type: "search",
          value: query,
          placeholder,
          "aria-label": placeholder,
          role: "combobox",
          "aria-expanded": results.length > 0,
          "aria-controls": "pk-command-options",
          "aria-activedescendant": results[active] ? `pk-command-${results[active].id}` : void 0,
          onChange: (event) => setQuery(event.target.value),
          onKeyDown
        }
      ),
      /* @__PURE__ */ jsx3(Button, { type: "button", "aria-label": "Close search", onClick: onClose, children: "Esc" })
    ] }),
    /* @__PURE__ */ jsx3("div", { id: "pk-command-options", className: "pk-command-results", role: "listbox", "aria-label": title, children: loading ? /* @__PURE__ */ jsx3("p", { className: "pk-command-empty", role: "status", children: "Searching\u2026" }) : results.length ? results.map((item, index) => /* @__PURE__ */ jsxs3(
      "button",
      {
        id: `pk-command-${item.id}`,
        type: "button",
        role: "option",
        "aria-selected": index === active,
        disabled: item.disabled,
        className: "pk-command-option",
        onMouseEnter: () => setActive(index),
        onClick: () => choose(item),
        children: [
          item.icon && /* @__PURE__ */ jsx3("span", { className: "pk-command-icon", "aria-hidden": "true", children: item.icon }),
          /* @__PURE__ */ jsxs3("span", { className: "pk-command-copy", children: [
            /* @__PURE__ */ jsx3("strong", { children: item.label }),
            item.description && /* @__PURE__ */ jsx3("small", { children: item.description })
          ] }),
          item.group && /* @__PURE__ */ jsx3("small", { className: "pk-command-group", children: item.group })
        ]
      },
      item.id
    )) : /* @__PURE__ */ jsx3("p", { className: "pk-command-empty", children: empty }) })
  ] }) });
}
function SignInPanel({
  brand,
  mark,
  title = "Sign in to your store",
  description,
  usernameLabel = "Username",
  passwordLabel = "Password",
  submitLabel = "Sign in",
  pendingLabel = "Signing in\u2026",
  usernameType = "text",
  rememberLabel,
  forgotPasswordLabel = "Forgot password?",
  onForgotPassword,
  error,
  footer,
  onSubmit,
  className
}) {
  const [pending, setPending] = useState4(false);
  const [submitError, setSubmitError] = useState4("");
  const mounted = useRef3(true);
  useEffect4(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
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
        remember: form.get("remember") === "on"
      });
    } catch (reason) {
      if (mounted.current) setSubmitError(reason instanceof Error ? reason.message : "Unable to sign in");
    } finally {
      if (mounted.current) setPending(false);
    }
  }
  return /* @__PURE__ */ jsxs3(Card, { className: cx2("pk-signin", className), children: [
    brand && /* @__PURE__ */ jsx3(StoreBrand, { brand, mark }),
    /* @__PURE__ */ jsxs3("div", { className: "pk-signin-heading", children: [
      /* @__PURE__ */ jsx3("h1", { children: title }),
      description && /* @__PURE__ */ jsx3("p", { children: description })
    ] }),
    /* @__PURE__ */ jsxs3("form", { onSubmit: submit, children: [
      /* @__PURE__ */ jsxs3("label", { children: [
        usernameLabel,
        /* @__PURE__ */ jsx3("input", { name: "username", type: usernameType, autoComplete: "username", required: true, disabled: pending })
      ] }),
      /* @__PURE__ */ jsxs3("label", { children: [
        passwordLabel,
        /* @__PURE__ */ jsx3("input", { name: "password", type: "password", autoComplete: "current-password", required: true, disabled: pending })
      ] }),
      (error || submitError) && /* @__PURE__ */ jsx3("div", { className: "pk-signin-error", role: "alert", children: error || submitError }),
      (rememberLabel || onForgotPassword) && /* @__PURE__ */ jsxs3("div", { className: "pk-signin-options", children: [
        rememberLabel && /* @__PURE__ */ jsxs3("label", { className: "pk-remember", children: [
          /* @__PURE__ */ jsx3("input", { type: "checkbox", name: "remember", disabled: pending }),
          rememberLabel
        ] }),
        onForgotPassword && /* @__PURE__ */ jsx3("button", { type: "button", className: "pk-link", disabled: pending, onClick: onForgotPassword, children: forgotPasswordLabel })
      ] }),
      /* @__PURE__ */ jsx3(Button, { type: "submit", className: "primary", disabled: pending, children: pending ? pendingLabel : submitLabel })
    ] }),
    footer && /* @__PURE__ */ jsx3("div", { className: "pk-signin-footer", children: footer })
  ] });
}
function AdminLoginPage({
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
  pendingLabel = "Signing in\u2026",
  rememberLabel = "Remember me",
  forgotPasswordLabel = "Forgot password?",
  onForgotPassword,
  error,
  footer,
  onSubmit
}) {
  return /* @__PURE__ */ jsx3(
    AdminPanel,
    {
      brand,
      theme,
      tokens,
      className: cx2("pk-admin-login", className),
      children: /* @__PURE__ */ jsxs3("div", { className: "pk-admin-login-layout", children: [
        /* @__PURE__ */ jsxs3("section", { className: "pk-login-story", "aria-label": `${brand} workspace`, children: [
          /* @__PURE__ */ jsx3(StoreBrand, { brand, mark }),
          /* @__PURE__ */ jsxs3("div", { className: "pk-login-story-copy", children: [
            /* @__PURE__ */ jsx3("span", { className: "pk-login-eyebrow", children: eyebrow }),
            /* @__PURE__ */ jsx3("h1", { children: welcomeTitle }),
            /* @__PURE__ */ jsx3("p", { children: welcomeDescription })
          ] }),
          sideContent && /* @__PURE__ */ jsx3("div", { className: "pk-login-side-content", children: sideContent }),
          /* @__PURE__ */ jsx3("small", { className: "pk-login-side-footer", children: sideFooter })
        ] }),
        /* @__PURE__ */ jsx3("main", { className: "pk-login-main", children: /* @__PURE__ */ jsx3(
          SignInPanel,
          {
            className: "pk-admin-login-card",
            title,
            description,
            usernameLabel,
            usernameType,
            passwordLabel,
            submitLabel,
            pendingLabel,
            rememberLabel,
            forgotPasswordLabel,
            onForgotPassword,
            error,
            footer,
            onSubmit
          }
        ) })
      ] })
    }
  );
}
function csvCell(value) {
  let text = value == null ? "" : typeof value === "object" ? JSON.stringify(value) : String(value);
  if (/^[\s]*[=+@-]/.test(text)) text = `'${text}`;
  return `"${text.replaceAll('"', '""')}"`;
}
function serializeCsv(rows = [], columns) {
  if (!Array.isArray(rows)) throw Error("CSV rows must be an array");
  const keys = columns?.length ? columns : Object.keys(rows[0] ?? {}).map((key) => ({ key, label: key }));
  const lines = [
    keys.map((column) => csvCell(column.label ?? column.key)).join(","),
    ...rows.map((row) => keys.map((column) => {
      const value = column.value ? column.value(row) : row[column.key];
      return csvCell(value);
    }).join(","))
  ];
  return "\uFEFF" + lines.join("\r\n");
}
function CsvExportButton({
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
    setTimeout(() => URL.revokeObjectURL(url), 1e3);
  }
  return /* @__PURE__ */ jsx3(Button, { ...props, type: "button", className: cx2(className), disabled: !rows.length || props.disabled, onClick: download, children: label ?? t?.("export.csv", "Export CSV") ?? "Export CSV" });
}
function parseCsv(source) {
  if (typeof source !== "string") throw Error("CSV content must be text");
  const text = source.replace(/^\uFEFF/, "");
  const rows = [];
  let row = [], cell = "", quoted = false, afterQuote = false, cellQuoted = false;
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (quoted) {
      if (char === '"') {
        if (text[i + 1] === '"') {
          cell += '"';
          i++;
        } else {
          quoted = false;
          afterQuote = true;
        }
      } else cell += char;
      continue;
    }
    if (afterQuote && char !== "," && char !== "\r" && char !== "\n" && char !== " " && char !== "	")
      throw Error("Unexpected text after a quoted CSV value");
    if (char === '"') {
      if (cell.length || afterQuote) throw Error("Unexpected quote in CSV value");
      quoted = true;
      cellQuoted = true;
      continue;
    }
    if (char === ",") {
      row.push(cellQuoted ? cell : cell.trim());
      cell = "";
      afterQuote = false;
      cellQuoted = false;
      continue;
    }
    if (char === "\r" || char === "\n") {
      if (char === "\r" && text[i + 1] === "\n") i++;
      row.push(cellQuoted ? cell : cell.trim());
      if (row.some((value) => value !== "")) rows.push(row);
      row = [];
      cell = "";
      afterQuote = false;
      cellQuoted = false;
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
function CsvImportButton({
  columns,
  onImport,
  filename = "CSV file",
  label,
  maxBytes = 5 * 1024 * 1024,
  maxRows = 1e4,
  strict = true,
  className,
  ...props
}) {
  const { t } = usePanel();
  const input = useRef3(null);
  const [busy, setBusy] = useState4(false);
  const [message, setMessage] = useState4("");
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
        const headerToKey = /* @__PURE__ */ new Map();
        for (const column of definitions) {
          headerToKey.set(String(column.key), String(column.key));
          if (column.label != null) headerToKey.set(String(column.label), String(column.key));
        }
        const headers = Object.keys(records[0] ?? {});
        const unknown = headers.filter((header) => !headerToKey.has(header));
        const missing = definitions.filter((column) => column.required && !headers.some((header) => headerToKey.get(header) === String(column.key)));
        if (strict && unknown.length || missing.length)
          throw Error(missing.length ? `Missing required columns: ${missing.map((column) => column.label ?? column.key).join(", ")}` : `Unknown columns: ${unknown.join(", ")}`);
        records = records.map((record) => Object.fromEntries(Object.entries(record).filter(([header]) => headerToKey.has(header)).map(([header, value]) => [headerToKey.get(header), value])));
      }
      await onImport(records, file);
      setMessage(`${records.length} rows ready`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not read CSV");
    } finally {
      setBusy(false);
    }
  }
  return /* @__PURE__ */ jsxs3("span", { className: cx2("pk-import", className), children: [
    /* @__PURE__ */ jsx3("input", { ref: input, type: "file", accept: ".csv,text/csv", "aria-label": filename, onChange: readFile, hidden: true }),
    /* @__PURE__ */ jsx3(Button, { ...props, type: "button", disabled: busy || props.disabled, onClick: () => input.current?.click(), children: busy ? t?.("import.reading", "Reading\u2026") ?? "Reading\u2026" : label ?? t?.("import.button", "Import CSV") ?? "Import CSV" }),
    message && /* @__PURE__ */ jsx3("span", { className: "pk-import-message", role: message.includes("ready") ? "status" : "alert", children: message })
  ] });
}
export {
  AdminLoginPage,
  AdminPanel,
  Alert,
  AuditLog,
  Avatar,
  Badge,
  Breadcrumbs,
  Button,
  Calendar,
  Card,
  Chart,
  CommandPalette,
  Confirmation,
  CsvExportButton,
  CsvImportButton,
  Dashboard,
  DonutChart,
  Drawer,
  FileUpload,
  Form,
  FormBuilder,
  Icon,
  Kanban,
  MediaManager,
  Modal,
  Money,
  Navbar,
  Notification,
  Pagination,
  PeriodSelector,
  ProductImage,
  RelationshipManager,
  Repeater,
  RichTextEditor,
  SchemaFields,
  Select,
  SelectionToolbar,
  Sidebar,
  SignInPanel,
  Spark,
  StatCard,
  StatusBadge,
  StoreBrand,
  Table,
  Tabs,
  TextArea,
  TextInput,
  VirtualList,
  Widget,
  connectInvalidation,
  createDataProvider,
  createGraphQLProvider,
  createRelationshipProvider,
  parseCsv,
  resilientProvider,
  serializeCsv,
  subscribeToEvents,
  usePanel,
  useResource,
  withQueryCache
};
