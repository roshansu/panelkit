import express from "express";
import { readFileSync } from "node:fs";
import { createHash, randomBytes } from "node:crypto";
const template = readFileSync(
  new URL("./panelkit.html", import.meta.url),
  "utf8",
);
const valid = /^[A-Za-z][A-Za-z0-9_]{0,47}$/;
const roles = ["admin", "editor", "viewer"];
export function panelKit({ extensionScript, panel, origin, identity, handle, inbox, audit = (event) => console.info(JSON.stringify(event)), fieldAccess = () => true, connected = false }) {
  if (
    (extensionScript !== undefined && !/^\/[a-zA-Z0-9_/-]+\.js$/.test(extensionScript)) ||
    extensionScript?.startsWith("//") ||
    !origin ||
    new URL(origin).origin !== origin ||
    !origin.startsWith("https://") ||
    typeof identity !== "function" ||
    typeof handle !== "function" ||
    typeof fieldAccess !== "function" ||
    typeof audit !== "function"
  )
    throw Error("HTTPS origin, identity and handle required");
  const ui = connected && readFileSync(new URL("./panelkit-ui.html", import.meta.url), "utf8");
  const config = JSON.parse(panel.json());
  const models = new Map(
    config.resources.map((r) => [r.name, config.models[r.name]]),
  );
  if (
    !models.size ||
    models.size !== config.resources.length ||
    [...models.keys()].some((n) => !valid.test(n))
  )
    throw Error("Invalid resources");
  const plugins = new Map();
  function install({ name, actions }) {
    if (!valid.test(name) || plugins.has(name) || !Array.isArray(actions))
      throw Error("Invalid plugin");
    const entries = actions.map(
      ({ resource, key, label, roles: permitted = ["admin"], scope = "record", run, before, after, authorize, onError, transaction }) => {
        if (
          !valid.test(key) ||
          !models.has(resource) ||
          !["record", "resource"].includes(scope) ||
          typeof run !== "function" ||
          (before !== undefined && typeof before !== "function") ||
          (after !== undefined && typeof after !== "function") ||
          (authorize !== undefined && typeof authorize !== "function") ||
          (onError !== undefined && typeof onError !== "function") ||
          (transaction !== undefined && typeof transaction !== "function") ||
          !permitted.length ||
          permitted.some((r) => !["admin", "editor"].includes(r))
        )
          throw Error("Invalid action");
        return {
          resource,
          scope,
          callback: name + "_" + key,
          label,
          roles: [...permitted],
          run,
          before,
          after,
          authorize,
          onError,
          transaction,
        };
      },
    );
    const ids = new Set();
    for (const a of [...[...plugins.values()].flat(), ...entries]) {
      const id = a.resource + "/" + a.callback;
      if (ids.has(id)) throw Error("Duplicate callback");
      ids.add(id);
    }
    plugins.set(name, entries);
    return () => {
      if (plugins.get(name) === entries) plugins.delete(name);
    };
  }
  const router = express.Router({ caseSensitive: true });
  router.use(async (req, res, next) => {
    res.set({
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "no-referrer",
      "X-Frame-Options": "DENY",
    });
    if (
      !req.secure ||
      "https://" + req.get("host") !== origin ||
      (req.get("origin") && req.get("origin") !== origin)
    )
      return res.sendStatus(403);
    if (
      req.method !== "GET" &&
      (req.get("origin") !== origin ||
        req.get("X-PanelKit") !== "1" ||
        !req.is("application/json"))
    ) {
      return res.sendStatus(403);
    }
    const user = await identity(req);
    if (!user?.id) return res.sendStatus(401);
    if (!roles.includes(user.role)) return res.sendStatus(403);
    res.locals.pk = { id: user.id, role: user.role };
    next();
  });
  const visible = (m, role) => !m.roles?.length || m.roles.includes(role);
  const editable = (m, role) =>
    role !== "viewer" &&
    (!m.key || (m.writable && config.database !== "mongodb"));
  const permitted = (m, operation, role) => {
    const explicit = m.permissions?.[operation];
    if (explicit) return explicit.includes(role);
    if (operation === "read") return visible(m, role);
    if (operation === "delete") return role === "admin" && editable(m, role);
    return editable(m, role);
  };
  const fieldAllowed = async (ctx, field, operation, recordId, values) => {
    const roles = models.get(ctx.resource)?.form?.[field]?.access?.[operation];
    if (Array.isArray(roles) && !roles.includes(ctx.user.role)) return false;
    return !!(await fieldAccess({ ...ctx, field, operation, recordId, values }));
  };
  const actions = (resource, role) =>
    [...plugins.values()]
      .flat()
      .filter((a) => a.resource === resource && a.roles.includes(role));
  if (inbox) router.all("/inbox", express.json({limit:"1mb"}), async(req,res)=>{
    const owner = createHash("sha256").update(String(res.locals.pk.id)).digest("hex");
    if(req.method==="GET") return res.json(await inbox.findUnique({
      where:{owner},select:{revision:true,payload:true}
    }) || {revision:0,payload:null});
    if(req.method!=="POST") return res.sendStatus(405);
    const {revision,payload}=req.body||{};
    if(typeof payload!=="string" || !Number.isSafeInteger(revision)||revision<0) return res.sendStatus(400);
    try {
      const {events}=JSON.parse(payload);
      if(!Array.isArray(events)||events.length>200) return res.sendStatus(400);
    }catch{return res.sendStatus(400)}
    if(!revision){
      try{await inbox.create({data:{owner,revision:1,payload}})}
      catch(e){if(e.code==="P2002")return res.sendStatus(409);throw e}
    }else if(!(await inbox.updateMany({where:{owner,revision},data:{revision:revision+1,payload}})).count)
      return res.sendStatus(409);
    res.sendStatus(204);
  });
  router.get("/", (req, res) => {
    const { role } = res.locals.pk;
    const resources = config.resources.filter((r) =>
      visible(models.get(r.name), role) && permitted(models.get(r.name), "read", role),
    );
    const filtered = Object.fromEntries(
      resources.map(({ name }) => {
        const m = models.get(name);
        return [
          name,
          {
            ...m,
            actions: permitted(m, "update", role) ? [
              ...m.actions,
              ...actions(name, role).filter((action) => action.scope === "record").map(({ label, callback }) => ({
                    label,
                    callback,
                  })),
            ] : [],
            resourceActions: permitted(m, "update", role) ? actions(name, role).filter((action) => action.scope === "resource").map(({ label, callback }) => ({label, callback})) : [],
          },
        ];
      }),
    );
    const nonce = randomBytes(18).toString("base64");
    const json = JSON.stringify({
      ...config,
      role,
      native: true, disableExecutables:process.env.PANELKIT_DISABLE_EXECUTABLES==="1" || !!config.disableExecutables, inboxDB: !!inbox,
      account: createHash("sha256")
        .update(String(res.locals.pk.id))
        .digest("hex"),
      resources,
      models: filtered,
    });
    if (ui) {
      res.set("Content-Security-Policy", "frame-ancestors 'none'; base-uri 'none'");
      return res.type("html").send(ui.replace("__PK_NODES__", Buffer.from(json).toString("base64")));
    }
    res.set(
      "Content-Security-Policy",
      `default-src 'none'; worker-src blob:; script-src 'wasm-unsafe-eval' 'nonce-${nonce}'; style-src 'unsafe-inline'; img-src data: blob:; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'`,
    );
    res
      .type("html")
      .send(
        template
          .replace("<!--PK_APP-->", extensionScript ? '<script nonce="'+nonce+'" src="'+extensionScript+'"></script>' : "")
          .replace("__NONCE__", nonce)
          .replace("__PANEL__", Buffer.from(json).toString("base64")),
      );
  });
  router.post("/api/:resource/actions/:callback/resource", express.json({ limit: "2mb" }), async (req, res, next) => {
    const { resource, callback } = req.params, user = res.locals.pk, m = models.get(resource);
    try {
      if (!m || !visible(m, user.role) || !permitted(m, "update", user.role)) return res.sendStatus(403);
      const action = actions(resource, user.role).find((entry) => entry.callback === callback);
      if (!action || action.scope !== "resource") return res.sendStatus(403);
      const context = { user, resource, method: req.method, request: req };
      if (action.authorize && !(await action.authorize(context))) return res.sendStatus(403);
      try {
        await action.before?.(context);
        await action.run(context);
        await action.after?.(context);
      } catch (error) {
        try { await action.onError?.(context, error); } catch {}
        throw error;
      }
      const occurredAt = new Date().toISOString();
      await audit({version:1,occurredAt,actor:String(user.id),tenant:null,resource,operation:"action",recordId:null,time:occurredAt,method:"ACTION",id:null});
      return res.sendStatus(204);
    } catch (error) { return next(error); }
  });
  router.post("/api/:resource/actions/:callback/bulk", express.json({ limit: "2mb" }), async (req, res, next) => {
    const { resource, callback } = req.params, user = res.locals.pk, m = models.get(resource);
    try {
      if (!m || !visible(m, user.role) || !permitted(m, "update", user.role)) return res.sendStatus(403);
      const action = actions(resource, user.role).find((entry) => entry.callback === callback);
      if (!action || !action.transaction) return res.sendStatus(action ? 501 : 403);
      const ids = req.body?.ids;
      if (!Array.isArray(ids) || ids.length < 1 || ids.length > 1000 || ids.some((id) => typeof id !== "string" || !id.trim() || id.length > 512) || new Set(ids).size !== ids.length)
        return res.sendStatus(400);
      const contexts = ids.map((id) => ({ user, resource, method: req.method, request: req, id, ids }));
      for (const context of contexts) if (action.authorize && !(await action.authorize(context))) return res.sendStatus(403);
      let actionErrorHandled = false;
      const execute = async () => {
        for (const context of contexts) {
          try {
            await action.before?.(context);
            await action.run(context);
            await action.after?.(context);
          } catch (error) {
            actionErrorHandled = true;
            try { await action.onError?.(context, error); } catch {}
            throw error;
          }
        }
      };
      try {
        await action.transaction({ user, resource, method: req.method, request: req, ids }, execute);
      } catch (error) {
        if (action.onError && !actionErrorHandled) {
          try { await action.onError({ user, resource, method: req.method, request: req, ids }, error); } catch {}
        }
        throw error;
      }
      const occurredAt = new Date().toISOString();
      for (const id of ids) await audit({ version: 1, occurredAt, actor: String(user.id), tenant: null, resource,
        operation: "action", recordId: id, time: occurredAt, method: "ACTION", id });
      res.sendStatus(204);
    } catch (error) { next(error); }
  });
  router.all(
    ["/api/:resource", "/api/:resource/actions/:callback"],
    express.json({ limit: "2mb" }),
    async (req, res) => {
      const { resource, callback } = req.params,
        user = res.locals.pk,
        m = models.get(resource),
        method = req.method;
      if (
        !m ||
        !visible(m, user.role) ||
        !["GET", "POST", "PUT", "DELETE"].includes(method)
      )
        return res.sendStatus(403);
      const operation = method === "GET" ? "read" : method === "POST" ? "create" : method === "PUT" ? "update" : "delete";
      if (!permitted(m, operation, user.role)) return res.sendStatus(403);
      const id = req.body?.id;
      const ctx = { user, resource, method, request: req };
      if (callback) {
        if (!permitted(m, "update", user.role)) return res.sendStatus(403);
        const action = actions(resource, user.role).find(
          (a) => a.callback === callback,
        );
        if (!action || action.scope !== "record" || method !== "POST") return res.sendStatus(403);
        if (typeof id !== "string" || !id.trim() || id.length > 512)
          return res.sendStatus(400);
        const actionContext = { ...ctx, id };
        if (action.authorize && !(await action.authorize(actionContext))) return res.sendStatus(403);
        try {
          await action.before?.(actionContext);
          await action.run(actionContext);
          await action.after?.(actionContext);
        } catch (error) {
          await action.onError?.(actionContext, error);
          throw error;
        }
        const occurredAt = new Date().toISOString();
        await audit({ version: 1, occurredAt, actor: String(user.id), tenant: null, resource,
          operation: "action", recordId: id, time: occurredAt, method: "ACTION", id });
        return res.sendStatus(204);
      }
      const fieldNames = config.resources.find((entry) => entry.name === resource)?.fields ?? [];
      if (method === "GET") {
        const requested = new Set(Object.keys(req.query).filter(k=>k.startsWith("filter.")).map(k=>k.slice(7)));
        for (const key of ["filterField","searchField","sort"]) {
          const value = req.query[key];
          if (value === undefined || (key==="sort" && value==="id" && !fieldNames.includes(value))) continue;
          if (!fieldNames.includes(value)) return res.sendStatus(400);
          requested.add(value);
        }
        if (req.query.search && !req.query.searchField) fieldNames.forEach(field=>requested.add(field));
        for (const field of requested) {
          if (!fieldNames.includes(field) || !(await fieldAllowed(ctx, field, "filter", null, null))) return res.sendStatus(403);
        }
      } else if (method === "POST" || method === "PUT") {
        const values = req.body?.values;
        if (!Array.isArray(values) || values.length !== fieldNames.length) return res.sendStatus(400);
        for (let i = 0; i < fieldNames.length; i++) if (!(await fieldAllowed(ctx, fieldNames[i], method === "POST" ? "create" : "update", req.body?.id ?? null, values))) return res.sendStatus(403);
      }
      const result = await handle({ ...ctx, body: req.body, query: req.query });
      if (method === "GET") {
        const rows = Array.isArray(result) ? result : result?.rows;
        if (Array.isArray(rows)) for (const row of rows) if (Array.isArray(row.values)) {
          for (let i = 0; i < Math.min(fieldNames.length, row.values.length); i++) if (!(await fieldAllowed(ctx, fieldNames[i], "read", String(row.id), row.values))) row.values[i] = "";
        }
        return res.json(result);
      }
      res.sendStatus(204);
    },
  );
  router.use((err, req, res, next) => {
    if (res.headersSent) return next(err);
    if ([400, 403, 404, 405].includes(err.panelStatus))
      return res.sendStatus(err.panelStatus);
    res.sendStatus(
      err.type === "entity.too.large"
        ? 413
        : err.type === "entity.parse.failed"
          ? 400
          : 500,
    );
  });
  return { router, install };
}
