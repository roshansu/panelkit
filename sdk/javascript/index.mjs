// PanelKit JavaScript SDK. Plugins are trusted build-time functions.
export class Field {
  static make(name, type = "text") {
    return new Field(name, type);
  }
  constructor(name, type) {
    this.name = name;
    this.spec = { type };
  }
  required() {
    this.spec.optional = false;
    return this;
  }
  optional() {
    this.spec.optional = true;
    return this;
  }
  step(step) {
    this.spec.step = step;
    return this;
  }
  options(...options) {
    Object.assign(this.spec, { type: "select", options });
    return this;
  }
  belongsTo(reference) {
    Object.assign(this.spec, { type: "select", reference });
    return this;
  }
  views(views) {
    const allowed = new Set(["list", "detail", "create", "edit", "filter"]);
    if (!views || typeof views !== "object" || Object.entries(views).some(([view, visible]) => !allowed.has(view) || typeof visible !== "boolean"))
      throw Error("Field views must contain boolean list, detail, create, edit or filter values");
    this.spec.views = { ...views };
    return this;
  }
  access(access) {
    const allowed = new Set(["read", "create", "update", "filter"]), roles = new Set(["admin", "editor", "viewer"]);
    if (!access || typeof access !== "object" || Object.entries(access).some(([operation, permitted]) => !allowed.has(operation) || !Array.isArray(permitted) || !permitted.length || permitted.some((role) => !roles.has(role))))
      throw Error("Invalid field access roles");
    this.spec.access = Object.fromEntries(Object.entries(access).map(([operation, permitted]) => [operation, [...new Set(permitted)]]));
    return this;
  }
}
export class Resource {
  static make(name) {
    return new Resource(name);
  }
  constructor(name) {
    this.name = name;
    this.model = { form: {}, actions: [], widgets: [] };
  }
  form(...fields) {
    for (const f of fields) {
      if (Object.hasOwn(this.model.form, f.name))
        throw Error("Duplicate field");
      Object.defineProperty(this.model.form, f.name, {
        value: f.spec,
        enumerable: true,
      });
    }
    return this;
  }
  roles(...roles) {
    this.model.roles = roles;
    return this;
  }
  permissions({ read, create, update, delete: remove }) {
    const permissions = { read, create, update, delete: remove };
    for (const [operation, allowed] of Object.entries(permissions)) {
      if (allowed === undefined) continue;
      if (!Array.isArray(allowed) || !allowed.length || allowed.some((role) => !["admin", "editor", "viewer"].includes(role)))
        throw Error(`Invalid ${operation} permission roles`);
      permissions[operation] = [...new Set(allowed)];
    }
    this.model.permissions = Object.fromEntries(Object.entries(permissions).filter(([, value]) => value !== undefined));
    return this;
  }
  existing(key, writable = false) {
    Object.assign(this.model, { key, writable });
    return this;
  }
  action(label, field, value) {
    this.model.actions.push({ label, field, value });
    return this;
  }
  widget(label, op, field) {
    this.model.widgets.push({ label, op, field });
    return this;
  }
}
export class Panel {
  static make(database) {
    return new Panel(database);
  }
  constructor(database) {
    this.config = { contractVersion: 1, database, resources: [], models: {} };
  }
  resources(...items) {
    for (const r of items) {
      if (Object.hasOwn(this.config.models, r.name))
        throw Error("Duplicate resource");
      this.config.resources.push({
        name: r.name,
        fields: Object.keys(r.model.form),
      });
      Object.defineProperty(this.config.models, r.name, {
        value: r.model,
        enumerable: true,
      });
    }
    return this;
  }
  theme(theme) {
    this.config.theme = theme;
    return this;
  }
  layout(design) {
    for (const { name, fields } of this.config.resources) {
      const layout = design.models?.[name],
        m = this.config.models[name];
      if (!layout) continue;
      for (const k of ["order", "widgets", "designed", "packs"])
        if (layout[k] != null) m[k] = structuredClone(layout[k]);
      for (const field of fields)
        for (const k of ["label", "step"])
          if (typeof layout.form?.[field]?.[k] === "string")
            m.form[field][k] = layout.form[field][k];
    }
    return this;
  }
  plugin(fn) {
    fn(this);
    return this;
  }
  json() {
    return JSON.stringify(this.config, null, 2);
  }
}
