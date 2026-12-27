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
    const { method, resource, user, body, query } = ctx;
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
        take = query.limit === undefined ? undefined : Number(query.limit);
      if (
        !Number.isSafeInteger(skip) ||
        skip < 0 ||
        (take !== undefined &&
          (!Number.isInteger(take) || take < 1 || take > 100))
      )
        reject();
      const value = (name) => {
        const v = query[name];
        if (v === undefined) return null;
        if (typeof v !== "string" || !v.length || v.length > 256) reject();
        return v;
      };
      const sort = value("sort") ?? key,
        direction = value("direction") ?? "asc";
      if (
        ![key, ...fields].includes(sort) ||
        !["asc", "desc"].includes(direction)
      )
        reject();
      const where = { ...scope };
      for (const [fieldParam, inputParam, contains] of [
        ["searchField", "search", true],
        ["filterField", "filterValue", false],
      ]) {
        const field = value(fieldParam),
          input = value(inputParam);
        if ((field === null) !== (input === null)) reject();
        if (field !== null) {
          if (!fields.includes(field)) reject();
          if (contains && ![undefined, "String"].includes(types[field]))
            reject();
          const condition = contains
            ? { [field]: { contains: input } }
            : { [field]: scalar(input, types[field]) };
          (where.AND ??= []).push(condition);
        }
      }
      const rows = await model.findMany({
        select,
        where,
        orderBy:
          sort === key
            ? { [key]: direction }
            : [{ [sort]: direction }, { [key]: "asc" }],
        skip,
        ...(take ? { take } : {}),
      });
      return rows.map((r) => ({
        id: String(r[key]),
        values: fields.map((f) =>
          r[f] instanceof Date
            ? r[f].toISOString().slice(0, form[f]?.type === "date" ? 10 : 24)
            : String(r[f] ?? ""),
        ),
      }));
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
    await audit({
      time: new Date().toISOString(),
      actor: user.id,
      tenant: scope[tenantField] ?? null,
      resource,
      method,
      id,
    });
  };
}
