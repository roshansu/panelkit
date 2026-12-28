package dev.panelkit;
import jakarta.persistence.*;
import java.util.*;
import java.util.function.*;

/** A transaction-scoped junction mapping. The supplied entity manager must already filter by tenant. */
public final class JpaLinks<E> implements Relation.Store {
    private final EntityManager em;
    private final Class<E> type;
    private final String parent,child;
    private final Function<Relation,E> factory;
    private final BiPredicate<Relation,Relation.Operation> permission;
    private final Predicate<Relation> endpoints;
    private final Consumer<String> delete;
    public JpaLinks(EntityManager em,Class<E> type,String parent,String child,Function<Relation,E> factory,
                    BiPredicate<Relation,Relation.Operation> permission,Predicate<Relation> endpoints,Consumer<String> delete){
        this.em=em;this.type=type;this.parent=parent;this.child=child;
        this.factory=factory;this.permission=permission;this.endpoints=endpoints;this.delete=delete;
    }
    public boolean allowed(Relation pair,Relation.Operation op){return permission.test(pair,op);}
    public boolean endpointsExist(Relation pair){return endpoints.test(pair);}
    public Collection<Relation> incident(Relation pair){
        var cb=em.getCriteriaBuilder();
        var q=cb.createTupleQuery();
        var e=q.from(type);
        q.multiselect(e.get(parent),e.get(child)).where(cb.or(cb.equal(e.get(parent),pair.parent()),cb.equal(e.get(child),pair.child())));
        return em.createQuery(q).getResultList().stream().map(t->new Relation(t.get(0,String.class),t.get(1,String.class))).toList();
    }
    public void insert(Relation pair){em.persist(factory.apply(pair));}
    public void remove(Relation pair){
        var cb=em.getCriteriaBuilder();
        var q=cb.createQuery(type);
        var e=q.from(type);
        q.select(e).where(cb.equal(e.get(parent),pair.parent()),cb.equal(e.get(child),pair.child()));
        em.remove(em.createQuery(q).getSingleResult());
        em.flush();
    }
    public void deleteChild(String id){delete.accept(id);}
}
