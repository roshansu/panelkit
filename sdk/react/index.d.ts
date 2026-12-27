import type { ReactNode, ReactElement } from "react";
export function useResource<T = unknown>(
  url: string | null,
  options?: { revision?: string | number; delay?: number },
): {
  data: T | undefined;
  error: Error | undefined;
  loading: boolean;
  refresh: () => void;
};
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
    sortable?: boolean;
    searchable?: boolean;
    filters?: { key: string; label: string; options: Option[] }[];
    stacked?: boolean;
    viewKey?: string;
    exportable?: boolean;
    exportFilename?: string;
    paginated?: boolean;
    pageSize?: number;
    bulkActions?: { label: string; run: (rows: T[]) => void }[];
    empty?: ReactNode;
    sortIcon?: ReactNode;
  }>,
): ReactElement;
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
