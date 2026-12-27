"use client";

// core.js
import { createElement as h, useState, useEffect, useRef } from "react";
function useResource(url, { revision = 0, delay = 0 } = {}) {
  const [tick, setTick] = useState(0);
  const [state, set] = useState({});
  const key = JSON.stringify([url, revision, tick]);
  useEffect(() => {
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
  previous = "Previous",
  next = "Next",
  disabled = false,
  compact = false
}) {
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
  label = "Records"
}) {
  const ref = useRef(null);
  const [top, scroll] = useState(0);
  useEffect(() => {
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

// ui.jsx
import React, {
  createContext,
  useContext,
  useEffect as useEffect2,
  useId,
  useRef as useRef2,
  useState as useState2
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
  const [menu, showMenu] = useState2(false);
  const closeMenu = () => showMenu(false);
  useEffect2(() => {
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
      value: { brand, theme, tokens, icons, classes, closeMenu },
      children: /* @__PURE__ */ jsxs(
        "div",
        {
          ...props,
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
  const id = useId(), [index, set] = useState2(0);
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
  const ref = useRef2(null);
  useEffect2(() => {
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
  useEffect2(() => {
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
  const ref = useRef2();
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
        d: path,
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
  const [tip, setTip] = useState2(null), [enabled, setCompare] = useState2(true);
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
                      x: 640 * i / Math.max(days - 1, 1) - w / 2,
                      y: 200 * (1 - v / cap),
                      width: w,
                      height: 200 * v / cap,
                      rx: "3",
                      fill: "var(--accent)"
                    },
                    i
                  );
                }) : /* @__PURE__ */ jsx(
                  "path",
                  {
                    d: path,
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

// collections.jsx
import React2, { useState as useState3, useEffect as useEffect3 } from "react";
import { Fragment as Fragment2, jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
var getId = (r) => r.id;
function Table({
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
    const csvCell = (value) => {
      let text = value == null ? "" : String(value);
      if (/^[\s]*[=+@\-\t\r]/.test(text)) text = "'" + text;
      return '"' + text.replaceAll('"', '""') + '"';
    };
    const csv = [
      cols.map((c) => csvCell(typeof c.label === "string" ? c.label : c.key)).join(","),
      ...exportRowsData.map(
        (row) => cols.map((c) => csvCell(get(row, c))).join(",")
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
function Calendar({
  value,
  onChange,
  events = [],
  locale,
  renderDay,
  ...props
}) {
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
function SchemaFields({ fields, renderField, ...props }) {
  return /* @__PURE__ */ jsx2("div", { ...props, className: "fields " + (props.className || ""), children: fields.map((f) => {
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
export {
  AdminPanel,
  Alert,
  Avatar,
  Badge,
  Breadcrumbs,
  Button,
  Calendar,
  Card,
  Chart,
  Confirmation,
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
  Navbar,
  Notification,
  Pagination,
  Repeater,
  RichTextEditor,
  SchemaFields,
  Select,
  Sidebar,
  Spark,
  StatCard,
  Table,
  Tabs,
  TextArea,
  TextInput,
  VirtualList,
  Widget,
  usePanel,
  useResource
};
