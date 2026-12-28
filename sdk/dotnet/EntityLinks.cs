using Microsoft.EntityFrameworkCore;
using System;
using System.Linq;
using System.Collections.Generic;
namespace PanelKit;
public sealed class EntityLinks<E>(DbContext db,string parent,string child,Func<Relation,E> factory,
    Func<Relation,Relation.Operation,bool> permission,Func<Relation,bool> endpoints,Action<string> delete):Relation.IStore where E:class {
    public bool Allowed(Relation pair,Relation.Operation op)=>permission(pair,op);
    public bool EndpointsExist(Relation pair)=>endpoints(pair);
    public ICollection<Relation> Incident(Relation pair)=>db.Set<E>().Where(e=>EF.Property<string>(e,parent)==pair.Parent ||
        EF.Property<string>(e,child)==pair.Child).Select(e=>new Relation(EF.Property<string>(e,parent),EF.Property<string>(e,child))).ToList();
    public void Insert(Relation pair)=>db.Add(factory(pair));
    public void Remove(Relation pair)=>db.Remove(db.Set<E>().Single(e=>EF.Property<string>(e,parent)==pair.Parent && EF.Property<string>(e,child)==pair.Child));
    public void DeleteChild(string id)=>delete(id);
}
