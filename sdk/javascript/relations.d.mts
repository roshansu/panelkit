export function prismaRelations<T,A>(options:{
 db:{$transaction<R>(fn:(tx:T)=>Promise<R>):Promise<R>};
 kind:"one"|"many"|"junction";
 authorize(tx:T,actor:A,operation:string,parent:string,child:string):Promise<boolean>;
 exists(tx:T,actor:A,parent:string,child:string):Promise<boolean>;
 deleteChild(tx:T,actor:A,child:string):Promise<void>
}):(actor:A,operation:"attach"|"detach"|"delete",parent:string,child:string)=>Promise<unknown>;
type Link = {parent:string; child:string};
export function relationChange(kind:"one"|"many"|"junction", operation:"attach"|"detach"|"delete", parent:string, child:string, links:Link[], allowed:boolean, exists:boolean): {insert:Link}|{remove:Link;deleteChild:boolean};
