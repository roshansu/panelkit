export function prismaRelations({db,kind,authorize,exists,deleteChild}) {
  return async (actor,operation,parent,child) => db.$transaction(async tx=>{
    const allowed=await authorize(tx,actor,operation,parent,child);
    if(allowed!==true) throw Error("Forbidden");
    const endpoints=await exists(tx,actor,parent,child);
    const links=await tx.edge.findMany({where:{OR:[{parent},{child}]}});
    const plan=relationChange(kind,operation,parent,child,links,allowed,endpoints);
    if(plan.insert) return tx.edge.create({data:plan.insert});
    await tx.edge.delete({where:{parent_child:plan.remove}});
    if(plan.deleteChild) await deleteChild(tx,actor,child);
  });
}
// Load the incident links inside the caller's transaction.
export function relationChange(kind, operation, parent, child, links, allowed, exists) {
  if (allowed !== true) throw Error("Forbidden");
  if (exists !== true || !parent?.trim() || !child?.trim()) throw Error("Missing endpoint");
  if (!["one","many","junction"].includes(kind)) throw Error("Unknown relationship");
  const linked = links.some(x => x.parent === parent && x.child === child);
  const shared = links.some(x => x.child === child && x.parent !== parent);
  if (operation === "attach") {
    if (linked || (kind !== "junction" && shared) || (kind === "one" && links.some(x => x.parent === parent)))
      throw Error("Relationship conflict");
    return { insert: {parent, child} };
  }
  if (!linked || !["detach","delete"].includes(operation) || (operation === "delete" && shared))
    throw Error("Relationship conflict");
  return { remove: {parent, child}, deleteChild: operation === "delete" };
}
