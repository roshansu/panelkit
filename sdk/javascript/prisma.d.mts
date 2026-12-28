import type {Panel} from './index.mjs'
import type {AuditEvent,Context,PageResult,RecordRow} from './express.mjs'
export interface PrismaBinding {
 model:object
 key?:string
 tenantField?:string
 types?:Record<string,'Int'|'Float'|'BigInt'|'DateTime'|'Boolean'|'String'|'Decimal'>
}
type RequestContext=Context & {body:unknown;query:Record<string,unknown>}
export function prismaCrud(panel:Panel,bindings:Record<string,PrismaBinding>,options?:{
 tenant?:(ctx:RequestContext)=>string|Promise<string>
 audit?:(event:AuditEvent)=>void|Promise<void>
}):(ctx:RequestContext)=>Promise<RecordRow[]|PageResult|void>

