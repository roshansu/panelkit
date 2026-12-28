import type { ReactNode, ReactElement, ChangeEvent, ReactEventHandler } from "react";
export function useResource<T = unknown>(
  url: string | null,
  options?: { revision?: string | number; delay?: number },
): {
  data: T | undefined;
  error: Error | undefined;
  loading: boolean;
  refresh: () => void;
};
export type ResourceRecord = { id: string; values: string[] };
export type ResourcePage = {
  rows: ResourceRecord[];
  total: number;
  offset: number;
  limit: number;
};
export type DataQuery = {
  search?: string;
  filters?: Record<string, string | number | boolean | null | undefined>;
  sort?: { field: string; order: "asc" | "desc" } | null;
  page?: number;
  pageSize?: number;
  signal?: AbortSignal;
};
export type PanelKitDataProvider = {
  request(path: string, options?: { method?: string; body?: unknown; signal?: AbortSignal }): Promise<unknown>;
  list(resource: string, query?: DataQuery): Promise<ResourcePage>;
  get(resource:string,id:string|number,options?:{signal?:AbortSignal}):Promise<unknown>;
  create(resource: string, values: string[], options?: { signal?: AbortSignal }): Promise<unknown>;
  update(resource: string, id: string | number, values: string[], options?: { signal?: AbortSignal }): Promise<unknown>;
  remove(resource: string, id: string | number, options?: { signal?: AbortSignal }): Promise<unknown>;
  action(resource: string, callback: string, id: string | number, payload?: Record<string, unknown>, options?: { signal?: AbortSignal }): Promise<unknown>;
  resourceAction(resource: string, callback: string, payload?: Record<string, unknown>, options?: { signal?: AbortSignal }): Promise<unknown>;
  bulkAction(resource: string, callback: string, ids: (string | number)[], payload?: Record<string, unknown>, options?: {
    signal?: AbortSignal;
    atomic?: boolean;
    onProgress?: (progress: { completed: number; total: number; id: string; succeeded: number; failed: number }) => void;
  }): Promise<{ succeeded: string[]; failed: { id: string; error: unknown }[] }>;
};
export function createDataProvider(options?: {
  baseUrl?: string;
  fetcher?: typeof fetch;
  credentials?: RequestCredentials;
  headers?: HeadersInit | (() => HeadersInit);
}): PanelKitDataProvider;
export type GraphQLOperation = {
  document: string;
  variables?: Record<string, unknown>;
  select?: (data: unknown) => unknown;
};
export type GraphQLProvider = PanelKitDataProvider & {
  request(document: string, options?: { variables?: Record<string, unknown>; signal?: AbortSignal }): Promise<unknown>;
  get(resource: string, id: string | number, options?: { signal?: AbortSignal }): Promise<unknown>;
};
export function createGraphQLProvider(options: {
  endpoint: string;
  fetcher?: typeof fetch;
  credentials?: RequestCredentials;
  headers?: HeadersInit | (() => HeadersInit);
  operations: Record<string, (input: Record<string, unknown>) => GraphQLOperation>;
}): GraphQLProvider;
export function withQueryCache(provider: PanelKitDataProvider, options?: {
  ttlMs?: number;
  now?: () => number;
}): PanelKitDataProvider & {
  seed(resource: string, query: DataQuery, value: ResourcePage): void;
  invalidate(resource?: string): void;
};
export function subscribeToEvents<T = unknown>(url: string, options: {
  onEvent: (event: T) => void;
  onError?: (error: unknown) => void;
  EventSourceType?: typeof EventSource;
  withCredentials?: boolean;
}): () => void;
export type RelationshipProvider = {
  list(query?: DataQuery): Promise<ResourcePage>;
  attach(relatedId: string | number | string[], payload?: Record<string, unknown>, options?: { signal?: AbortSignal }): Promise<unknown>;
  deleteRelated(relatedId: string | number | string[], payload?: Record<string, unknown>, options?: { signal?: AbortSignal }): Promise<unknown>;
  detach(relatedId: string | number | string[], payload?: Record<string, unknown>, options?: { signal?: AbortSignal }): Promise<unknown>;
};
export function createRelationshipProvider(options: {
  provider: PanelKitDataProvider;
  parentResource: string;
  parentId: string | number | string[];
  relatedResource: string;
  foreignKey: string;
  attachAction: string;
  detachAction: string;
  deleteAction?: string;
}): RelationshipProvider;
export function Pagination(props: {
  previous?: ReactNode;
  next?: ReactNode;
  disabled?: boolean;
  compact?: boolean;
  page: number;
  size: number;
  total: number;
  onChange: (page: number) => void;
}): ReactElement;
export function VirtualList<T>(props: {
  items: readonly T[];
  height: number;
  rowHeight: number;
  renderRow: (item: T, index: number) => ReactNode;
  overscan?: number;
  label?: string;
}): ReactElement;

import type {
  ComponentPropsWithoutRef as Props,
  ElementType,
  FormEvent,
} from "react";
type Div = Props<"div">;
type Component<P = Div> = (props: P) => ReactElement | null;
type Custom<P> = Omit<Div, keyof P> & P;
type Config = {
  brand?: ReactNode;
  theme?: string;
  locale?: string;
  messages?: Record<string, string>;
  t?: (key: string, fallback?: string) => string;
  tokens?: Record<string, string | number>;
  icons?: Record<string, ElementType>;
  classes?: Record<string, string>;
};
export const AdminPanel: Component<
  Div & Config & { density?: string; sidebar?: ReactNode; navbar?: ReactNode }
>;
export function usePanel(): Config & { closeMenu?: () => void };
export const Icon: Component<{
  name: string;
  fallback?: ReactNode;
  [key: string]: unknown;
}>;
export const Card: Component<Props<"section">>,
  Widget: Component<Props<"section">>,
  Navbar: Component<Props<"header">>,
  Button: Component<Props<"button">>,
  Dashboard: Component,
  Alert: Component;
type MenuItem = {
  id: string;
  label: ReactNode;
  icon?: ReactNode;
  badge?: ReactNode;
};
export const Sidebar: Component<
  Custom<{
    items?: MenuItem[];
    active?: string;
    onSelect?: (id: string) => void;
  }>
>;
export const Breadcrumbs: Component<
  Div & { items?: ReactNode[]; separator?: ReactNode }
>;
export const Tabs: Component<
  Custom<{
    items: (MenuItem & { content: ReactNode })[];
    value?: string;
    onChange?: (id: string) => void;
    label?: string;
  }>
>;
export const StatCard: Component<
  Custom<{
    label?: ReactNode;
    title?: string;
    value: ReactNode;
    icon?: ReactNode;
    color?: string;
    trend?: ReactNode;
    data?: number[];
  }>
>;
export const Spark: Component<{ data: number[]; color?: string }>;
export const Chart: Component<
  Custom<{
    data: number[];
    prior?: number[];
    labels?: ReactNode[];
    type?: "line" | "area" | "bar" | "Line" | "Area" | "Bar";
    title?: ReactNode;
    format?: (n: number) => ReactNode;
    axis?: (n: number) => ReactNode;
    compareLabel?: string;
    previousLabel?: string;
    currentLabel?: string;
    checkIcon?: ReactNode;
  }>
>;
type Dialog = Omit<Props<"dialog">, "onClose"> & {
  onClose: () => void;
  center?: boolean;
};
export const Modal: Component<Dialog>,
  Drawer: Component<Dialog>,
  Confirmation: Component<
    Dialog & {
      confirmLabel?: string;
      cancelLabel?: string;
      onConfirm: () => void;
    }
  >;
export const Notification: Component<
  Div & { onClose?: () => void; duration?: number }
>;
export const Form: Component<
  Props<"form"> & {
    heading?: ReactNode;
    description?: ReactNode;
    actions?: ReactNode;
    onValues?: (values: FormData, event: FormEvent<HTMLFormElement>) => void;
  }
>;
type Field = { label?: ReactNode; error?: ReactNode; wrapperClass?: string };
type Option = string | { label: ReactNode; value: string | number };
export const TextInput: Component<Props<"input"> & Field>,
  Select: Component<Props<"select"> & Field & { options?: Option[] }>,
  TextArea: Component<Props<"textarea"> & Field>;
export const FileUpload: Component<
  Omit<Props<"input">, "onError"> &
    Field & {
      onFiles?: (files: File[]) => void;
      maxBytes?: number;
      onError?: (reason: string) => void;
    }
>;
export function Repeater<T>(
  props: Custom<{
    items: T[];
    onChange: (items: T[]) => void;
    renderItem: (
      item: T,
      update: (value: T) => void,
      index: number,
    ) => ReactNode;
    createItem?: () => T;
    addLabel?: string;
    min?: number;
    max?: number;
  }>,
): ReactElement;
export const RichTextEditor: Component<
  Custom<{
    value: string;
    onChange: (s: string) => void;
    label?: string;
    name?: string;
  }>
>;
export type Column<T> = {
  key: string | number;
  label?: ReactNode;
  sortable?: boolean;
  value?: (row: T) => unknown;
  render?: (row: T, value: unknown) => ReactNode;
};
export function Table<T>(
  props: Custom<{
    rows: T[];
    columns: (Column<T> | string)[];
    rowKey?: (row: T) => string | number;
    onRowClick?: (row: T) => void;
    onSort?: (key: string | number, direction: 1 | -1) => void;
    server?: { total: number; page: number; pageSize: number };
    onQueryChange?: (query: {
      search: string;
      filters: Record<string, string>;
      sort: { field: string; order: "asc" | "desc" } | null;
      page: number;
      pageSize: number;
    }) => void;
    sortable?: boolean;
    searchable?: boolean;
    filters?: { key: string; label: string; options: Option[] }[];
    stacked?: boolean;
    exportable?:boolean;
    exportFilename?:string;
    viewKey?:string;
    paginated?: boolean;
    pageSize?: number;
    bulkActions?: { label: string; run: (rows: T[]) => void }[];
    empty?: ReactNode;
    sortIcon?: ReactNode;
  }>,
): ReactElement;
export function RelationshipManager<T>(props: {
  title?: string;
  rows: T[];
  columns: (Column<T> | string)[];
  total?: number;
  page?: number;
  pageSize?: number;
  filters?: { key: string; label: string; options: Option[] }[];
  onQueryChange?: (query: {
    search: string;
    filters: Record<string, string>;
    sort: { field: string; order: "asc" | "desc" } | null;
    page: number;
    pageSize: number;
  }) => void;
  onAttach?: () => void | Promise<void>;
  onCreate?: () => void | Promise<void>;
  onEdit?: (row: T) => void | Promise<void>;
  onDetach?: (row: T) => void | Promise<void>;
  onDelete?: (row: T) => void | Promise<void>;
  empty?: ReactNode;
  className?: string;
}): ReactElement;
export type AuditEventRecord = {
  id?: string;
  recordId?: string;
  occurredAt?: string;
  time?: string;
  actor?: string;
  operation?: string;
  resource?: string;
  before?: unknown;
  after?: unknown;
  [key: string]: unknown;
};
export function AuditLog(props: {
  events?: AuditEventRecord[];
  empty?: ReactNode;
  className?: string;
} & Props<"section">): ReactElement;
type Entry = { title: string; date: string };
export const Calendar: Component<
  Custom<{
    value?: string;
    onChange: (day: string) => void;
    events?: Entry[];
    locale?: string;
    renderDay?: (day: string, events: Entry[]) => ReactNode;
  }>
>;
export function Kanban<
  T extends { id: string | number; column: string; title: string },
>(
  props: Custom<{
    columns: MenuItem[];
    items: T[];
    onChange: (items: T[]) => void;
    renderItem?: (item: T) => ReactNode;
  }>,
): ReactElement;
type Media = { id: string | number; src: string; name: string };
export const MediaManager: Component<
  Custom<{
    items: Media[];
    onSelect?: (item: Media) => void;
    onRemove?: (item: Media) => void;
    onUpload?: (files: File[]) => void;
    renderItem?: (item: Media) => ReactNode;
  }>
>;
export type FieldDefinition = {
  id: string;
  label: string;
  type: string;
  required?: boolean;
  options?: string[];
  views?: Partial<Record<"list" | "detail" | "create" | "edit" | "filter", boolean>>;
  access?: Partial<Record<"read" | "create" | "update" | "filter", ("admin" | "editor" | "viewer")[]>>;
};
export const FormBuilder: Component<
  Custom<{
    fields: FieldDefinition[];
    onChange: (fields: FieldDefinition[]) => void;
    types?: string[];
  }>
>;
export const SchemaFields: Component<
  Div & {
    fields: FieldDefinition[];
    renderField?: (field: FieldDefinition) => ReactNode;
    view?: "list" | "detail" | "create" | "edit" | "filter";
    role?: "admin" | "editor" | "viewer";
  }
>;

export const Avatar: Component<
  Props<"span"> & { name: string; palette?: string[] }
>;
export const Badge: Component<Props<"span"> & { value?: string }>;
export type Segment = { name: string; n: number; color: string };
export const DonutChart: Component<
  Custom<{
    data: Segment[];
    label?: ReactNode;
    title?: ReactNode;
    action?: ReactNode;
    onSelect?: (item: Segment) => void;
  }>
>;
export const StoreBrand: Component<
  Div & { brand: ReactNode; mark?: ReactNode; caption?: ReactNode }
>;
export const ProductImage: Component<
  Omit<Div, "onError"> & {
    src?: string;
    alt?: string;
    fallback?: ReactNode;
    aspectRatio?: string;
    fit?: "cover" | "contain" | "fill";
    onError?: ReactEventHandler<HTMLImageElement>;
  }
>;
export const Money: Component<
  Props<"span"> & {
    value: number | string | null | undefined;
    currency?: string;
    locale?: string;
    compact?: boolean;
  }
>;
export const StatusBadge: Component<
  Props<"span"> & {
    value: string;
    tone?: "neutral" | "success" | "warning" | "danger";
  }
>;
export const PeriodSelector: Component<
  Omit<Props<"label">, "onChange"> & {
    value: string | number;
    options?: (string | number | { value: string | number; label: ReactNode; disabled?: boolean })[];
    onChange?: (value: string, event: ChangeEvent<HTMLSelectElement>) => void;
    label?: string;
    icon?: ReactNode;
  }
>;
export const SelectionToolbar: Component<
  Div & {
    count?: number;
    label?: string;
    actions?: { key?: string | number; label: ReactNode; icon?: ReactNode; tone?: "primary"; disabled?: boolean; run?: () => void }[];
    onClear?: () => void;
  }
>;
export type CommandPaletteItem = {
  id: string | number;
  label: ReactNode;
  description?: ReactNode;
  group?: string;
  keywords?: string;
  icon?: ReactNode;
  disabled?: boolean;
};
export const CommandPalette: Component<
  Div & {
    open?: boolean;
    items?: CommandPaletteItem[];
    loading?: boolean;
    onSelect?: (item: CommandPaletteItem) => void;
    onClose?: () => void;
    title?: string;
    placeholder?: string;
    empty?: ReactNode;
  }
>;
export const SignInPanel: Component<
  Div & {
    brand?: ReactNode;
    mark?: ReactNode;
    title?: ReactNode;
    description?: ReactNode;
    usernameLabel?: ReactNode;
    usernameType?: "text" | "email";
    passwordLabel?: ReactNode;
    submitLabel?: ReactNode;
    pendingLabel?: ReactNode;
    rememberLabel?: ReactNode;
    forgotPasswordLabel?: ReactNode;
    onForgotPassword?: () => void;
    error?: ReactNode;
    footer?: ReactNode;
    onSubmit?: (credentials: { username: string; password: string; remember: boolean }) => void | Promise<void>;
  }
>;
export const AdminLoginPage: Component<
  Div & {
    brand?: ReactNode;
    mark?: ReactNode;
    theme?: string;
    tokens?: Record<string, string | number>;
    eyebrow?: ReactNode;
    welcomeTitle?: ReactNode;
    welcomeDescription?: ReactNode;
    sideContent?: ReactNode;
    sideFooter?: ReactNode;
    title?: ReactNode;
    description?: ReactNode;
    usernameLabel?: ReactNode;
    usernameType?: "text" | "email";
    passwordLabel?: ReactNode;
    submitLabel?: ReactNode;
    pendingLabel?: ReactNode;
    rememberLabel?: ReactNode;
    forgotPasswordLabel?: ReactNode;
    onForgotPassword?: () => void;
    error?: ReactNode;
    footer?: ReactNode;
    onSubmit?: (credentials: { username: string; password: string; remember: boolean }) => void | Promise<void>;
  }
>;
export type ExportColumn<T> = { key: keyof T | string; label?: string; value?: (row: T) => unknown };
export function CsvExportButton<T extends Record<string, unknown>>(props: {
  rows?: T[];
  columns?: ExportColumn<T>[];
  filename?: string;
  label?: ReactNode;
} & Props<"button">): ReactElement;
export function serializeCsv<T extends Record<string, unknown>>(
  rows?: T[],
  columns?: ExportColumn<T>[],
): string;
export function parseCsv(source: string): Record<string, string>[];
export function CsvImportButton(props: {
  columns?: (string | { key: string; label?: string; required?: boolean })[];
  onImport?: (rows: Record<string, string>[], file: File) => void | Promise<void>;
  filename?: string;
  label?: ReactNode;
  maxBytes?: number;
  maxRows?: number;
  strict?: boolean;
  className?: string;
  disabled?: boolean;
}): ReactElement;

export function resilientProvider(provider:PanelKitDataProvider,options?:{retries?:number;delay?:number}):PanelKitDataProvider & {
 latest(key:string,resource:string,query?:DataQuery):Promise<ResourcePage>;
 cancel(key:string):void;
 optimistic<T>(key:string,apply:()=>()=>void,commit:()=>Promise<T>):Promise<T>;
};
export function connectInvalidation(cache:{invalidate(resource:string):void},channel:BroadcastChannel):{invalidate(resource:string):void;close():void};
