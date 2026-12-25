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
    this.config = { database, resources: [], models: {} };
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
