package dev.panelkit;

import com.fasterxml.jackson.databind.*;
import jakarta.persistence.*;
import jakarta.persistence.criteria.*;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.BeanWrapper;
import org.springframework.beans.PropertyAccessorFactory;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.PlatformTransactionManager;
import org.springframework.transaction.support.TransactionTemplate;
import org.springframework.web.server.ResponseStatusException;
import java.time.*;
import java.util.*;
import java.util.function.Function;
import java.util.logging.Logger;
import java.util.stream.StreamSupport;

public final class HibernateCrud implements PanelController.Data {
    public record Binding(Class<?> entity,String key,String tenantField) {}
    private record Mapping(Binding binding,List<String> fields,JsonNode form,Class<?> keyType){}
    private final Map<String,Mapping> mappings=new HashMap<>();
    private final EntityManager em;
    private final TransactionTemplate transaction;
    private final Function<HttpServletRequest,String> tenant;
    private AuditSink audit;
    public HibernateCrud audit(java.util.function.Consumer<Map<String,Object>> sink){
        this.audit=e->sink.accept(Map.of("resource",e.resource(),"actor",e.actor(),"id",e.recordId(),"time",e.occurredAt().toString(),"tenant",Objects.toString(e.tenant(),""),"method",switch(e.operation()){case "create"->"POST";case "update"->"PUT";default->"DELETE";}));
        return this;
    }
    private static final Logger log=Logger.getLogger("panelkit.audit");
    public HibernateCrud(Panel panel, EntityManager em, PlatformTransactionManager manager,
                         Map<String,Binding> bindings,Function<HttpServletRequest,String> tenant) throws Exception {
        this(panel,em,manager,bindings,tenant,event->log.info(event.toString()));
    }
    public HibernateCrud(Panel panel, EntityManager em, PlatformTransactionManager manager,
                         Map<String,Binding> bindings,Function<HttpServletRequest,String> tenant,
                         AuditSink audit) throws Exception {
        this.em=em;this.transaction=new TransactionTemplate(manager);this.tenant=tenant;
        this.audit=Objects.requireNonNull(audit);
        var cfg=new ObjectMapper().readTree(panel.json());
        for(var r:cfg.get("resources")){
            var name=r.get("name").asText();
            Binding b=Objects.requireNonNull(bindings.get(name),name);
            var meta=em.getMetamodel().entity(b.entity());
            var fields=StreamSupport.stream(r.get("fields").spliterator(),false).map(JsonNode::asText).toList();
            if(!meta.hasSingleIdAttribute()||!meta.getSingularAttribute(b.key()).isId()||
                (b.tenantField()!=null)!=(tenant!=null)||fields.contains(b.key())||b.tenantField()!=null&&fields.contains(b.tenantField())||
                fields.isEmpty()||new HashSet<>(fields).size()!=fields.size())throw new IllegalArgumentException(name);
            if(tenant!=null&&meta.getSingularAttribute(b.tenantField()).getJavaType()!=String.class)throw new IllegalArgumentException("Expected string tenant");
            for(String f:fields){
                var attr=meta.getSingularAttribute(f);
                if(attr.isAssociation()||attr.isVersion()||attr.getPersistentAttributeType()!=jakarta.persistence.metamodel.Attribute.PersistentAttributeType.BASIC)
                    throw new IllegalArgumentException(f);
            }
            mappings.put(name,new Mapping(b,fields,cfg.path("models").path(name).path("form"),meta.getIdType().getJavaType()));
        }
    }
    private static ResponseStatusException bad(){return new ResponseStatusException(HttpStatus.BAD_REQUEST);}
    private static Object convert(String value,Class<?> type){
        if(type==LocalDate.class)return LocalDate.parse(value);
        if((type==Boolean.class||type==boolean.class)&&!List.of("true","false").contains(value))throw bad();
        return new org.springframework.beans.SimpleTypeConverter().convertIfNecessary(value,type);
    }
    private static Object fieldValue(String value,Class<?> type,JsonNode spec){
        if(value.isBlank()){
            if(!spec.path("optional").asBoolean()||type.isPrimitive())throw bad();
            return null;
        }
        if(spec.path("options").size()>0&&!StreamSupport.stream(spec.get("options").spliterator(),false).anyMatch(n->value.equals(n.asText())))throw bad();
        try{return convert(value,type);}catch(RuntimeException e){throw bad();}
    }
    private static int integer(String n,int fallback,int max){
        if(n==null)return fallback;
        try{int i=Integer.parseInt(n);if(i<0||i>max)throw bad();return i;}catch(NumberFormatException ex){throw bad();}
    }
    private boolean mongoDialect(){return String.valueOf(em.getEntityManagerFactory().getProperties().get("hibernate.dialect")).toLowerCase(Locale.ROOT).contains("mongodb");}
    private <T> List<Predicate> predicates(CriteriaBuilder cb,Root<T> root,Mapping m,String scope,HttpServletRequest req){
        List<Predicate> where=new ArrayList<>();
        String id=req.getParameter("recordId");
        if(id!=null)where.add(cb.equal(root.get(m.binding().key()),fieldValue(id,m.keyType(),com.fasterxml.jackson.databind.node.MissingNode.getInstance())));
        if(scope!=null)where.add(cb.equal(root.get(m.binding().tenantField()),scope));
        String filter=req.getParameter("filterField"),legacyValue=req.getParameter("filterValue"),target=req.getParameter("searchField");
        if(target!=null&&(!m.fields().contains(target)||req.getParameter("search")==null))throw bad();
        if(filter!=null||legacyValue!=null){
            if(filter==null||!m.fields().contains(filter)||legacyValue==null||legacyValue.length()>512)throw bad();
            where.add(cb.equal(root.get(filter),fieldValue(legacyValue,root.get(filter).getJavaType(),com.fasterxml.jackson.databind.node.MissingNode.getInstance())));
        }
        for(var entry:req.getParameterMap().entrySet())if(entry.getKey().startsWith("filter.")){
            String field=entry.getKey().substring(7);
            if(!m.fields().contains(field)||entry.getValue().length!=1||entry.getValue()[0].length()>512)throw bad();
            String value=entry.getValue()[0];if(value.isBlank())continue;
            try{where.add(cb.equal(root.get(field),fieldValue(value,root.get(field).getJavaType(),m.form().path(field))));}
            catch(RuntimeException ex){throw bad();}
        }
        String search=req.getParameter("search");
        if(search!=null){
            if(search.length()>200)throw bad();
            if(!search.isBlank()){
                boolean mongo=mongoDialect();
                String term=(mongo?search:search.toLowerCase(Locale.ROOT)).replace("\\","\\\\").replace("%","\\%").replace("_","\\_");
                List<Predicate> any=new ArrayList<>();
                for(String field:m.fields())if((target==null||target.equals(field))&&root.get(field).getJavaType()==String.class)
                    any.add(cb.like(mongo?root.<String>get(field):cb.lower(root.get(field)),cb.literal("%"+term+"%"),'\\'));
                if(!any.isEmpty())where.add(cb.or(any.toArray(Predicate[]::new)));
            }
        }
        return where;
    }
    @Override public Object handle(HttpServletRequest req,String resource,JsonNode body){
        var m=mappings.get(resource);
        if(m==null||req.getUserPrincipal()==null)throw new ResponseStatusException(HttpStatus.FORBIDDEN);
        String scope=tenant==null?null:tenant.apply(req);
        if(tenant!=null&&(scope==null||scope.isBlank()))throw new ResponseStatusException(HttpStatus.FORBIDDEN);
        String method=req.getMethod();
        if(!List.of("GET","POST","PUT","DELETE").contains(method))throw bad();
        Object result=transaction.execute(tx->dispatch(resource,m,method,scope,req,body));
        if(method.equals("GET"))return result;
        return null;
    }
    private <T> Object dispatch(String resource,Mapping m,String method,String scope,HttpServletRequest req,JsonNode body){
        var b=m.binding();
        var cb=em.getCriteriaBuilder();
        @SuppressWarnings("unchecked") Class<T> type=(Class<T>)b.entity();
        var query=cb.createQuery(type);
        Root<T> root=query.from(type);
        if(method.equals("GET")){
            boolean metadata="1".equals(req.getParameter("meta"));
            int offset=integer(req.getParameter("offset"),0,Integer.MAX_VALUE);
            int limit=integer(req.getParameter("limit"),metadata?25:-1,100);
            if(limit==0)throw bad();
            String sort=req.getParameter("sort");if(sort==null)sort=b.key();
            if(!sort.equals(b.key())&&!m.fields().contains(sort))throw bad();
            String order=req.getParameter("order");if(order==null)order=req.getParameter("direction");if(order==null)order="asc";
            if(!List.of("asc","desc").contains(order))throw bad();
            var ordering=order.equals("asc")?cb.asc(root.get(sort)):cb.desc(root.get(sort));
            query.select(root).where(predicates(cb,root,m,scope,req).toArray(Predicate[]::new))
                .orderBy(sort.equals(b.key())?List.of(ordering):List.of(ordering,cb.asc(root.get(b.key()))));
            var q=em.createQuery(query).setFirstResult(offset);
            if(limit>0)q.setMaxResults(limit);
            var rows=q.getResultList().stream().map(item->{
                BeanWrapper props=PropertyAccessorFactory.forBeanPropertyAccess(item);
                return Map.of("id",String.valueOf(props.getPropertyValue(b.key())),"values",m.fields().stream()
                    .map(f->Objects.toString(props.getPropertyValue(f),"")).toList());
            }).toList();
            if(!metadata)return rows;
            CriteriaQuery<Long> count=cb.createQuery(Long.class);Root<T> countRoot=count.from(type);
            count.select(cb.count(countRoot.get(b.key())))
                .where(predicates(cb,countRoot,m,scope,req).toArray(Predicate[]::new));
            // MongoDB Hibernate 1.0 requires an explicit group for accumulators.
            if(mongoDialect())count.groupBy(scope!=null?countRoot.get(b.tenantField()):cb.literal("all"));
            long total=em.createQuery(count).getResultList().stream().mapToLong(Long::longValue).sum();
            return Map.of("rows",rows,"total",total,"offset",offset,"limit",limit);
        }
        List<Predicate> where=new ArrayList<>();if(scope!=null)where.add(cb.equal(root.get(b.tenantField()),scope));
        if(body==null)throw bad();
        T entity;
        if(method.equals("POST"))entity=org.springframework.beans.BeanUtils.instantiateClass(type);
        else{
            if(!body.path("id").isTextual())throw bad();
            where.add(cb.equal(root.get(b.key()),fieldValue(body.get("id").asText(),m.keyType(),com.fasterxml.jackson.databind.node.MissingNode.getInstance())));
            query.select(root).where(where.toArray(Predicate[]::new));
            entity=em.createQuery(query).getResultStream().findFirst().orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND));
        }
        BeanWrapper props=PropertyAccessorFactory.forBeanPropertyAccess(entity);
        if(method.equals("DELETE")){
            em.remove(entity);
            String id=body.get("id").asText();
            audit.record(new AuditEvent(1,Instant.now(),req.getUserPrincipal().getName(),scope,resource,"delete",id));
            return id;
        }
        var values=body.path("values");
        if(!values.isArray()||values.size()!=m.fields().size())throw bad();
        for(int i=0;i<values.size();i++){
            if(!values.get(i).isTextual())throw bad();
            String f=m.fields().get(i);
            props.setPropertyValue(f,fieldValue(values.get(i).asText(),props.getPropertyType(f),m.form().path(f)));
        }
        if(scope!=null)props.setPropertyValue(b.tenantField(),scope);
        if(method.equals("POST"))em.persist(entity);
        em.flush();
        String id=String.valueOf(props.getPropertyValue(b.key()));
        audit.record(new AuditEvent(1,Instant.now(),req.getUserPrincipal().getName(),scope,resource,
            method.equals("POST")?"create":"update",id));
        return id;
    }
}
