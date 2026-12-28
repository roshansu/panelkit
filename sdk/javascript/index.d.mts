export type Kind =
  | "text"
  | "email"
  | "number"
  | "date"
  | "textarea"
  | "toggle"
  | "select"
  | "file"
  | "image"
  | "repeater"
  | "richtext";
export class Field {
  static make(name: string, type?: Kind): Field;
  step(step: string): this;
  required(): this;
  optional(): this;
  belongsTo(resource: string): this;
  views(views: Partial<Record<"list" | "detail" | "create" | "edit" | "filter", boolean>>): this;
  access(access: Partial<Record<"read" | "create" | "update" | "filter", ("admin" | "editor" | "viewer")[]>>): this;
  options(...values: string[]): this;
}
export class Resource {
  static make(name: string): Resource;
  form(...fields: Field[]): this;
  roles(...roles: ("admin" | "editor" | "viewer")[]): this;
  permissions(permissions: Partial<Record<"read" | "create" | "update" | "delete", ("admin" | "editor" | "viewer")[]>>): this;
  existing(key: string, writable?: boolean): this;
  action(label: string, field: string, value: string): this;
  widget(
    label: string,
    op: "avg" | "sum" | "count" | "distinct",
    field: string,
  ): this;
}
export class Panel {
  static make(driver: "postgres" | "mysql" | "sqlserver" | "mongodb"): Panel;
  resources(...resources: Resource[]): this;
  theme(theme: Record<string, unknown>): this;
  layout(design: Record<string, unknown>): this;
  plugin(register: (panel: Panel) => void): this;
  json(): string;
}
