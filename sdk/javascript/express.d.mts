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
type MaybePromise<T> = T | Promise<T>;
export interface RuntimePlugin {
  name: string;
  actions: Array<{
    resource: string;
    key: string;
    label: string;
    roles?: ("admin" | "editor")[];
    run: (event: Context & { id: string }) => MaybePromise<void>;
  }>;
}
export function panelKit(options: {
  connected?: boolean;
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
  ) => MaybePromise<RecordRow[] | void>;
}): { router: Router; install: (plugin: RuntimePlugin) => () => void };
