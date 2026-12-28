import type { Panel } from "./index.mjs";
import type { Request, Router } from "express";
type Role = "admin" | "editor" | "viewer";
export interface Identity {
  id: string;
  role: Role;
}
export interface Context {
  user: Identity;
  resource: string;
  method: string;
  request: Request;
}
export interface RecordRow {
  id: string;
  values: string[];
}
export interface PageResult<T = RecordRow> {
  rows: T[];
  total: number;
  offset: number;
  limit: number;
}
export interface AuditEvent {
  version: 1;
  occurredAt: string;
  actor: string;
  tenant: string | null;
  resource: string;
  operation: "create" | "update" | "delete" | "action";
  recordId: string | null;
}
type MaybePromise<T> = T | Promise<T>;
export interface RuntimePlugin {
  name: string;
  actions: Array<{
    resource: string;
    key: string;
    label: string;
    roles?: ("admin" | "editor")[];
    scope?: "record" | "resource";
    run: (event: Context & { id?: string }) => MaybePromise<void>;
    before?: (event: Context & { id?: string }) => MaybePromise<void>;
    after?: (event: Context & { id?: string }) => MaybePromise<void>;
    authorize?: (event: Context & { id?: string }) => MaybePromise<boolean>;
    onError?: (event: Context & { id?: string; ids?: string[] }, error: unknown) => MaybePromise<void>;
    transaction?: (event: Context & { ids: string[] }, execute: () => MaybePromise<void>) => MaybePromise<void>;
  }>;
}
export function panelKit(options: {
  extensionScript?: string;
  connected?: boolean;
  audit?: (event: AuditEvent) => MaybePromise<void>;
  panel: Panel;
  inbox?: {
    findUnique(args:{where:{owner:string},select:{revision:true,payload:true}}):PromiseLike<{revision:number,payload:string}|null>;
    create(args:{data:{owner:string,revision:number,payload:string}}):PromiseLike<unknown>;
    updateMany(args:{where:{owner:string,revision:number},data:{revision:number,payload:string}}):PromiseLike<{count:number}>;
  };
  origin: string;
  identity: (request: Request) => MaybePromise<Identity | null | undefined>;
  handle: (
    event: Context & { body: unknown; query: Request["query"] },
  ) => MaybePromise<RecordRow[] | PageResult | void>;
  fieldAccess?: (event: Context & {
    field: string;
    operation: "read" | "create" | "update" | "filter";
    recordId: string | null;
    values: string[] | null;
  }) => MaybePromise<boolean>;
}): { router: Router; install: (plugin: RuntimePlugin) => () => void };
