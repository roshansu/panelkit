package dev.panelkit;
import java.util.Collection;
public record Relation(String parent,String child) {
    public enum Kind { ONE, MANY, JUNCTION }
    public enum Operation { ATTACH, DETACH, DELETE }
    public interface Store {
        boolean allowed(Relation pair,Operation op);
        boolean endpointsExist(Relation pair);
        Collection<Relation> incident(Relation pair);
        void insert(Relation pair);
        void remove(Relation pair);
        void deleteChild(String child);
    }
    // Supply a tenant-scoped store bound to the current transaction.
    public void apply(Kind kind,Operation op,Store store){
        if(!store.allowed(this,op))throw new SecurityException();
        if(!store.endpointsExist(this))throw new IllegalArgumentException();
        validate(kind,op,store.incident(this),true,true);
        if(op==Operation.ATTACH)store.insert(this);
        else {
            store.remove(this);
            if(op==Operation.DELETE)store.deleteChild(child);
        }
    }
    public void validate(Kind kind,Operation op,Collection<Relation> links,boolean allowed,boolean exists){
        if(!allowed)throw new SecurityException();
        if(!exists||parent==null||parent.isBlank()||child==null||child.isBlank()||kind==null||op==null)
            throw new IllegalArgumentException();
        boolean linked=links.contains(this);
        boolean shared=links.stream().anyMatch(x->child.equals(x.child)&&!parent.equals(x.parent));
        if(op==Operation.ATTACH ? linked || kind!=Kind.JUNCTION&&shared ||
            kind==Kind.ONE&&links.stream().anyMatch(x->parent.equals(x.parent))
            : !linked || op==Operation.DELETE&&shared)
            throw new IllegalStateException("Relationship conflict");
    }
}
