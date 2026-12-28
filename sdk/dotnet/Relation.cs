using System;
using System.Linq;
using System.Collections.Generic;
namespace PanelKit;
public sealed record Relation(string Parent,string Child){
    public enum Kind { One, Many, Junction }
    public enum Operation { Attach, Detach, Delete }
    public interface IStore {
        bool Allowed(Relation pair,Operation operation);
        bool EndpointsExist(Relation pair);
        ICollection<Relation> Incident(Relation pair);
        void Insert(Relation pair);
        void Remove(Relation pair);
        void DeleteChild(string child);
    }
    public void Apply(Kind kind,Operation op,IStore store){
        if(!store.Allowed(this,op))throw new UnauthorizedAccessException();
        if(!store.EndpointsExist(this))throw new ArgumentException();
        Validate(kind,op,store.Incident(this),true,true);
        if(op==Operation.Attach)store.Insert(this);
        else {
            store.Remove(this);
            if(op==Operation.Delete)store.DeleteChild(Child);
        }
    }
    public void Validate(Kind kind,Operation op,ICollection<Relation> links,bool allowed,bool exists){
        if(!allowed)throw new UnauthorizedAccessException();
        if(!exists||string.IsNullOrWhiteSpace(Parent)||string.IsNullOrWhiteSpace(Child)||!Enum.IsDefined(kind)||!Enum.IsDefined(op))
            throw new ArgumentException();
        bool linked=links.Contains(this);
        bool shared=links.Any(x=>Child==x.Child&&Parent!=x.Parent);
        if(op==Operation.Attach ? linked || kind!=Kind.Junction&&shared ||
            kind==Kind.One&&links.Any(x=>Parent==x.Parent)
            : !linked || op==Operation.Delete&&shared)
            throw new InvalidOperationException("Relationship conflict");
    }
}
