"use client";
import { createElement as h, useState, useEffect, useRef } from "react";

export function useResource(url, { revision = 0, delay = 0 } = {}) {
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
    data: current ? state.data : undefined,
    error: current ? state.error : undefined,
    loading: !!url && !current,
    refresh: () => setTick((n) => n + 1),
  };
}

export function Pagination({
  page,
  size,
  total,
  onChange,
  previous = "Previous",
  next = "Next",
  disabled = false,
  compact = false,
}) {
  const end = Math.min(total, (page + 1) * size);
  if (compact)
    return h(
      "div",
      { className: "pages" },
      (total ? page * size + 1 : 0) + "–" + end + " of " + total + " ",
      h(
        "button",
        {
          type: "button",
          className: "btn",
          title: "Previous page",
          disabled: page <= 0,
          onClick: () => onChange(page - 1),
        },
        previous,
      ),
      h(
        "button",
        {
          type: "button",
          className: "btn",
          title: "Next page",
          disabled: disabled || end >= total,
          onClick: () => onChange(page + 1),
        },
        next,
      ),
    );
  return h(
    "nav",
    { "aria-label": "Pagination" },
    h(
      "button",
      {
        type: "button",
        disabled: page <= 0,
        onClick: () => onChange(page - 1),
      },
      previous,
    ),
    h(
      "span",
      { "aria-live": "polite" },
      (total ? page * size + 1 : 0) + "–" + end + " of " + total,
    ),
    h(
      "button",
      {
        type: "button",
        disabled: disabled || end >= total,
        onClick: () => onChange(page + 1),
      },
      next,
    ),
  );
}

export function VirtualList({
  items,
  height,
  rowHeight,
  renderRow,
  overscan = 4,
  label = "Records",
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
      Math.min(top, Math.max(0, items.length * rowHeight - height)) / rowHeight,
    ) - overscan,
  );
  return h(
    "div",
    {
      ref,
      role: "list",
      "aria-label": label,
      tabIndex: 0,
      onScroll: (e) => scroll(e.currentTarget.scrollTop),
      style: { height, overflow: "auto" },
    },
    h(
      "div",
      { style: { height: items.length * rowHeight, position: "relative" } },
      items
        .slice(first, first + Math.ceil(height / rowHeight) + 2 * overscan + 1)
        .map((item, i) => {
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
                width: "100%",
              },
            },
            renderRow(item, index),
          );
        }),
    ),
  );
}
