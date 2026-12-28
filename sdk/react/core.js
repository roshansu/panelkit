"use client";
import { createElement as h, useState, useEffect, useRef } from "react";
import { usePanel } from "./ui.jsx";

/** Create a small typed client for the PanelKit host/ORM REST contract. */
export function createDataProvider({
  baseUrl = "",
  fetcher = (...args) => fetch(...args),
  credentials = "same-origin",
  headers = {},
} = {}) {
  if (typeof fetcher !== "function") throw Error("A fetch implementation is required");
  const root = String(baseUrl).replace(/\/$/, "");
  const makeHeaders = (body) => ({
    Accept: "application/json",
    ...(typeof headers === "function" ? headers() : headers),
    ...(body === undefined ? {} : { "Content-Type": "application/json" }),
  });
  async function request(path, { method = "GET", body, signal } = {}) {
    const response = await fetcher(root + path, {
      method,
      credentials,
      headers: makeHeaders(body),
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
      ...(signal ? { signal } : {}),
    });
    if (!response.ok) {
      const error = Error(`PanelKit request failed (${response.status})`);
      error.status = response.status;
      throw error;
    }
    if (response.status === 204) return undefined;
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
      signal,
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
        limit: String(pageSize),
      });
      if (search) params.set("search", String(search));
      if (sort) {
        params.set("sort", String(sort.field));
        params.set("order", sort.order === "desc" ? "desc" : "asc");
      }
      for (const [field, value] of Object.entries(filters))
        if (value !== undefined && value !== null && String(value) !== "")
          params.set(`filter.${field}`, String(value));
      return request(`${resourcePath(resource)}?${params}`, { signal });
    },
    async get(resource,id,{signal}={}){
      const page=await request(resourcePath(resource)+"?"+new URLSearchParams({recordId:String(id),limit:"1"}),{signal});
      const row=(page.rows??page)[0];
      if(!row||String(row.id)!==String(id))throw Object.assign(Error("Record not found"),{status:404});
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
        method: "POST", body: { payload }, signal,
      });
    },
    async bulkAction(resource, callback, ids, payload = {}, { signal, onProgress, atomic = false } = {}) {
      const unique = [...new Set(ids.map(String))];
      if (atomic) {
        if (unique.length) await request(`${resourcePath(resource)}/actions/${encodeURIComponent(callback)}/bulk`, {
          method: "POST", body: { ids: unique, payload }, signal,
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
    },
  });
}

/** Adapt domain-specific GraphQL documents to the PanelKit CRUD provider contract. */
export function createGraphQLProvider({
  endpoint,
  operations,
  fetcher = (...args) => fetch(...args),
  credentials = "same-origin",
  headers = {},
} = {}) {
  if (typeof endpoint !== "string" || !endpoint.trim() || typeof fetcher !== "function")
    throw Error("A GraphQL endpoint and fetch implementation are required");
  async function request(document, { variables = {}, signal } = {}) {
    if (typeof document !== "string" || !document.trim()) throw Error("A GraphQL document is required");
    const response = await fetcher(endpoint, {
      method: "POST",
      credentials,
      headers: { Accept: "application/json", "Content-Type": "application/json", ...(typeof headers === "function" ? headers() : headers) },
      body: JSON.stringify({ query: document, variables }),
      ...(signal ? { signal } : {}),
    });
    let result;
    try { result = await response.json(); } catch { throw Error(`GraphQL response was not JSON (${response.status})`); }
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
    list(resource, query = {}) { return run("list", { resource, query }, query.signal); },
    get(resource, id, { signal } = {}) { return run("get", { resource, id: String(id) }, signal); },
    create(resource, values, { signal } = {}) { return run("create", { resource, values }, signal); },
    update(resource, id, values, { signal } = {}) { return run("update", { resource, id: String(id), values }, signal); },
    remove(resource, id, { signal } = {}) { return run("remove", { resource, id: String(id) }, signal); },
    action(resource, callback, id, payload = {}, { signal } = {}) { return run("action", { resource, callback, id: String(id), payload }, signal); },
    resourceAction(resource, callback, payload = {}, { signal } = {}) { return run("resourceAction", { resource, callback, payload }, signal); },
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
        try { await run("action", { resource, callback, id, payload }, signal); succeeded.push(id); }
        catch (error) { failed.push({ id, error }); }
        onProgress?.({ completed: index + 1, total: unique.length, id, succeeded: succeeded.length, failed: failed.length });
      }
      return { succeeded, failed };
    },
  });
}

/** Add bounded TTL caching to provider list queries with explicit mutation invalidation. */
export function withQueryCache(provider, { ttlMs = 15000, now = () => Date.now() } = {}) {
  if (!provider || typeof provider.list !== "function" || !Number.isFinite(ttlMs) || ttlMs < 0)
    throw Error("A provider and non-negative cache TTL are required");
  const cache = new Map();
  let generation=0;
  const keyFor = (resource, query) => JSON.stringify([resource, query.search ?? "", query.filters ?? {}, query.sort ?? null, query.page ?? 0, query.pageSize ?? 25]);
  function invalidate(resource) {
    generation++;
    if (resource === undefined) cache.clear();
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
      const started=generation;
      const value = await provider.list(resource, query);
      if(started!==generation)return value;
      if(cache.size>=256)cache.delete(cache.keys().next().value);
      cache.set(key, { value: structuredClone(value), expires: now() + ttlMs });
      return value;
    },
    seed(resource, query, value) { cache.set(keyFor(resource, query ?? {}), { value: structuredClone(value), expires: now() + ttlMs }); },
    invalidate,
    create(resource, ...args) { return mutate(resource, "create", ...args); },
    update(resource, ...args) { return mutate(resource, "update", ...args); },
    remove(resource, ...args) { return mutate(resource, "remove", ...args); },
    action(resource, ...args) { return mutate(resource, "action", ...args); },
    resourceAction(resource, ...args) { return mutate(resource, "resourceAction", ...args); },
    async bulkAction(resource, ...args) {
      const result = await provider.bulkAction(...[resource, ...args]);
      if (result.succeeded.length) invalidate(resource);
      return result;
    },
  });
}

/** Subscribe to application-owned server-sent events and return a cleanup function. */
export function subscribeToEvents(url, { onEvent, onError, EventSourceType = globalThis.EventSource, withCredentials = true } = {}) {
  if (typeof url !== "string" || !url.trim() || typeof onEvent !== "function" || typeof EventSourceType !== "function")
    throw Error("An event URL, EventSource implementation and onEvent callback are required");
  const source = new EventSourceType(url, { withCredentials });
  source.onmessage = (message) => {
    try { onEvent(JSON.parse(message.data)); }
    catch (error) { onError?.(error); }
  };
  source.onerror = (error) => onError?.(error);
  return () => source.close();
}

/** Bind server paging and explicit host actions to one parent/child relation. */
export function createRelationshipProvider({
  provider,
  parentResource,
  parentId,
  relatedResource,
  foreignKey,
  attachAction,
  detachAction,
  deleteAction,
}) {
  if (!provider || typeof provider.list !== "function" || typeof provider.action !== "function")
    throw Error("A PanelKit data provider is required");
  if (![parentResource, relatedResource, foreignKey, attachAction, detachAction].every((value) => typeof value === "string" && value.trim()))
    throw Error("Parent, related resource, foreign key and action names are required");
  if (attachAction === detachAction) throw Error("Distinct relationship actions required");
  function key(value) {
    if (Array.isArray(value) && value.length && value.every(x=>typeof x==="string" && x.trim())) return JSON.stringify(value);
    if ((typeof value==="string" && value.trim()) || Number.isSafeInteger(value)) return String(value);
    throw Error("Invalid relationship key");
  }
  parentId=key(parentId);

  return Object.freeze({
    list(query = {}) {
      return provider.list(relatedResource, {
        ...query,
        filters: { ...query.filters, [foreignKey]: String(parentId) },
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
    },
  });
}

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
  previous,
  next,
  disabled = false,
  compact = false,
}) {
  const { t } = usePanel();
  previous ??= t?.("pagination.previous", "Previous") ?? "Previous";
  next ??= t?.("pagination.next", "Next") ?? "Next";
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
  label,
}) {
  const { t } = usePanel();
  label ??= t?.("list.records", "Records") ?? "Records";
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
