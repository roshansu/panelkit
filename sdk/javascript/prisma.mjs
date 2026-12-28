// Pass generated Prisma model delegates, never a model name from the request.
function reject(status = 400) {
  throw Object.assign(new Error("Invalid PanelKit operation"), {
    panelStatus: status,
  });
}
function scalar(value, kind) {
  if (typeof value !== "string" || value.length > 350000) reject();
  switch (kind) {
    case "Int":
      if (!/^-?\d+$/.test(value) || !Number.isSafeInteger(Number(value)))
        reject();
      return Number(value);
    case "BigInt":
      if (!/^-?\d+$/.test(value)) reject();
      return BigInt(value);
    case "Float":
      if (!value.trim() || !Number.isFinite(Number(value))) reject();
      return Number(value);
    case "Boolean":
      if (!["true", "false"].includes(value)) reject();
      return value === "true";
    case "DateTime":
      if (!Number.isFinite(Date.parse(value))) reject();
      return new Date(value);
    case "String":
    case "Decimal":
    case undefined:
      return value;
    default:
      reject();
  }
}
export function prismaCrud(
  panel,
  bindings,
  { tenant, audit = (e) => console.info(JSON.stringify(e)) } = {},
) {
  const cfg = JSON.parse(panel.json());
  const resources = new Map(cfg.resources.map((r) => [r.name, r.fields]));
  for (const [name, fields] of resources) {
    const b = bindings[name];
    if (
      !b?.model ||
      b.tenantField === (b.key || "id") ||
      !fields.length ||
      new Set(fields).size !== fields.length ||
      fields.includes(b.key || "id") ||
      (b.tenantField && fields.includes(b.tenantField)) ||
      !!b.tenantField !== !!tenant
    )
      throw Error("Invalid mapping or missing tenant binding: " + name);
  }
  return async (ctx) => {
    const { method, resource, user, body } = ctx;
    let query=ctx.query??{};
    const fields = resources.get(resource);
    if (!fields) reject(403);
    const { model, key = "id", tenantField, types = {} } = bindings[resource];
    const form = cfg.models[resource].form;
    const scope = {};
    if (tenant) {
      const t = await tenant(ctx);
      if (typeof t !== "string" || !t.trim()) reject(403);
      scope[tenantField] = t;
    }
    const select = Object.fromEntries([key, ...fields].map((f) => [f, true]));
    if (method === "GET") {
      const skip = Number(query.offset ?? 0),
        take = query.limit === undefined ? (query.meta === "1" ? 25 : undefined) : Number(query.limit),
        sort = query.sort ?? key,
        direction = query.order ?? query.direction ?? "asc";
      if(query.searchField!==undefined&&(!fields.includes(query.searchField)||query.search===undefined))reject();
      if(query.filterField!==undefined||query.filterValue!==undefined){if(!fields.includes(query.filterField)||typeof query.filterValue!=="string")reject();query={...query,["filter."+query.filterField]:query.filterValue};}
      if (
        !Number.isSafeInteger(skip) ||
        skip < 0 ||
        (take !== undefined &&
          (!Number.isInteger(take) || take < 1 || take > 100))
      )
        reject();
      if ((!fields.includes(sort) && sort !== key) || !["asc", "desc"].includes(direction)) reject();
      const where = { ...scope };
      const conditions = [];
      if(query.recordId!==undefined)conditions.push({[key]:scalar(query.recordId,types[key])});
      for (const [name, value] of Object.entries(query)) {
        if (!name.startsWith("filter.")) continue;
        const field = name.slice(7);
        if (!fields.includes(field) || typeof value !== "string" || value.length > 512) reject();
        if (form[field]?.options?.length && !form[field].options.includes(value)) reject();
        conditions.push({[field]:scalar(value, types[field])});
      }
      const search = query.search;
      if (search !== undefined) {
        if (typeof search !== "string" || search.length > 200) reject();
        const searchable = fields.filter((field) => (!query.searchField||field===query.searchField)&&!["number", "date", "toggle", "file", "image"].includes(form[field]?.type));
        if (search.trim() && searchable.length) conditions.push({OR:searchable.map((field) => ({ [field]: { contains: search.trim() } }))});
      }
      if (conditions.length) where.AND = [...(Array.isArray(scope.AND) ? scope.AND : scope.AND ? [scope.AND] : []), ...conditions];
      const args = {
        select,
        where,
        orderBy: sort === key ? { [sort]: direction } : [{ [sort]: direction }, { [key]: "asc" }],
        skip,
        ...(take ? { take } : {}),
      };
      const [data, total] = await Promise.all([
        model.findMany(args),
        query.meta === "1" ? model.count({ where }) : Promise.resolve(undefined),
      ]);
      const rows = data.map((r) => ({
        id: String(r[key]),
        values: fields.map((f) =>
          r[f] instanceof Date
            ? r[f].toISOString().slice(0, form[f]?.type === "date" ? 10 : 24)
            : String(r[f] ?? ""),
        ),
      }));
      return query.meta === "1" ? { rows, total, offset: skip, limit: take } : rows;
    }
    if (!["POST", "PUT", "DELETE"].includes(method)) reject(405);
    const where = { ...scope };
    if (method !== "POST") {
      if (!body?.id) reject();
      where[key] = scalar(body.id, types[key]);
    }
    const data = {};
    if (method !== "DELETE") {
      if (!Array.isArray(body?.values) || body.values.length !== fields.length)
        reject();
      fields.forEach((f, i) => {
        const v = body.values[i],
          spec = form[f] || {};
        if (
          typeof v !== "string" ||
          (!v.trim() && !spec.optional) ||
          (v !== "" && spec.options?.length && !spec.options.includes(v))
        )
          reject();
        data[f] = v === "" && spec.optional ? null : scalar(v, types[f]);
      });
    }
    let id = body.id;
    if (method === "POST")
      id = String(
        (
          await model.create({
            data: { ...data, ...scope },
            select: { [key]: true },
          })
        )[key],
      );
    else {
      try {
        if (method === "PUT")
          await model.update({ where, data, select: { [key]: true } });
        else await model.delete({ where, select: { [key]: true } });
      } catch (err) {
        if (err.code === "P2025") reject(404);
        throw err;
      }
    }
    const occurredAt = new Date().toISOString();
    const operation = method === "POST" ? "create" : method === "PUT" ? "update" : "delete";
    await audit({
      version: 1,
      occurredAt,
      actor: String(user.id),
      tenant: tenantField ? scope[tenantField] ?? null : null,
      resource,
      operation,
      recordId: String(id),
      // Keep the original names while existing consumers move to the v1 event fields.
      time: occurredAt,
      method,
      id: String(id),
    });
  };
}
