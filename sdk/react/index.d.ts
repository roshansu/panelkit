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
