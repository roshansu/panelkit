import express from "express";
import { readFileSync } from "node:fs";
import { createHash, randomBytes } from "node:crypto";
const template = readFileSync(
  new URL("./panelkit.html", import.meta.url),
  "utf8",
);
const valid = /^[A-Za-z][A-Za-z0-9_]{0,47}$/;
const roles = ["admin", "editor", "viewer"];
export function panelKit({ panel, origin, identity, handle, inbox, connected = false }) {
  if (
    !origin ||
    new URL(origin).origin !== origin ||
    !origin.startsWith("https://") ||
    typeof identity !== "function" ||
    typeof handle !== "function"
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
      ({ resource, key, label, roles: permitted = ["admin"], run }) => {
        if (
          !valid.test(key) ||
          !models.has(resource) ||
          typeof run !== "function" ||
          !permitted.length ||
          permitted.some((r) => !["admin", "editor"].includes(r))
        )
          throw Error("Invalid action");
        return {
          resource,
          callback: name + "_" + key,
          label,
          roles: [...permitted],
          run,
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
    )
      return res.sendStatus(403);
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
      visible(models.get(r.name), role),
    );
    const filtered = Object.fromEntries(
      resources.map(({ name }) => {
        const m = models.get(name);
        return [
          name,
          {
            ...m,
            actions: [
              ...m.actions,
              ...(editable(m, role)
                ? actions(name, role).map(({ label, callback }) => ({
                    label,
                    callback,
                  }))
                : []),
            ],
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
          .replace("__NONCE__", nonce)
          .replace("__PANEL__", Buffer.from(json).toString("base64")),
      );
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
      if (
        method !== "GET" &&
        (!editable(m, user.role) ||
          (method === "DELETE" && user.role !== "admin"))
      )
        return res.sendStatus(403);
      const id = req.body?.id;
      const ctx = { user, resource, method, request: req };
      if (callback) {
        const action = actions(resource, user.role).find(
          (a) => a.callback === callback,
        );
        if (!action || method !== "POST") return res.sendStatus(403);
        if (typeof id !== "string" || !id.trim() || id.length > 512)
          return res.sendStatus(400);
        await action.run({ ...ctx, id });
        return res.sendStatus(204);
      }
      const rows = await handle({ ...ctx, body: req.body, query: req.query });
      if (method === "GET") return res.json(rows);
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
