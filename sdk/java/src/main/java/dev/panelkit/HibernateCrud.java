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
    private java.util.function.Consumer<Map<String,Object>> auditSink;
    public HibernateCrud audit(java.util.function.Consumer<Map<String,Object>> sink){this.auditSink=Objects.requireNonNull(sink);return this;}
    private static final Logger log=Logger.getLogger("panelkit.audit");
    public HibernateCrud(Panel panel, EntityManager em, PlatformTransactionManager manager,
                         Map<String,Binding> bindings,Function<HttpServletRequest,String> tenant) throws Exception {
        this.em=em;this.transaction=new TransactionTemplate(manager);this.tenant=tenant;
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
    @Override public Object handle(HttpServletRequest req,String resource,JsonNode body){
        var m=mappings.get(resource);
        if(m==null||req.getUserPrincipal()==null)throw new ResponseStatusException(HttpStatus.FORBIDDEN);
        String scope=tenant==null?null:tenant.apply(req);
        if(tenant!=null&&(scope==null||scope.isBlank()))throw new ResponseStatusException(HttpStatus.FORBIDDEN);
        String method=req.getMethod();
        if(!List.of("GET","POST","PUT","DELETE").contains(method))throw bad();
        Object result=transaction.execute(tx->dispatch(m,method,scope,req,body));
        if(method.equals("GET"))return result;
        if(auditSink!=null){
            auditSink.accept(Map.of("actor",req.getUserPrincipal().getName(),"tenant",scope==null?"":scope,"resource",resource,"method",method,"id",result,"time",Instant.now().toString()));
            return null;
        }
        try{
            log.info(new ObjectMapper().writeValueAsString(Map.of("actor",req.getUserPrincipal().getName(),"tenant",scope==null?"":scope,"resource",resource,"method",method,"id",result,"time",Instant.now().toString())));
        }catch(com.fasterxml.jackson.core.JsonProcessingException e){log.warning("Audit serialization failed");}
        return null;
    }
    private <T> Object dispatch(Mapping m,String method,String scope,HttpServletRequest req,JsonNode body){
        var b=m.binding();
        var cb=em.getCriteriaBuilder();
        @SuppressWarnings("unchecked") Class<T> type=(Class<T>)b.entity();
        var query=cb.createQuery(type);
        Root<T> root=query.from(type);
        List<Predicate> where=new ArrayList<>();
        if(scope!=null)where.add(cb.equal(root.get(b.tenantField()),scope));
        if(method.equals("GET")){
            Function<String,String> param = name -> {
                var values = req.getParameterValues(name);
                if(values == null) return null;
                if(values.length != 1 || values[0].isEmpty() || values[0].length()>256) throw bad();
                return values[0];
            };
            String sort = Optional.ofNullable(param.apply("sort")).orElse(b.key());
            String direction = Optional.ofNullable(param.apply("direction")).orElse("asc");
            if(!sort.equals(b.key())&&!m.fields().contains(sort)||!List.of("asc","desc").contains(direction)) throw bad();
            for(var pair:List.of(List.of("searchField","search"),List.of("filterField","filterValue"))){
                String field=param.apply(pair.get(0)), value=param.apply(pair.get(1));
                if((field==null)!=(value==null))throw bad();
                if(field!=null){
                    if(!m.fields().contains(field))throw bad();
                    var fieldType=em.getMetamodel().entity(type).getSingularAttribute(field).getJavaType();
                    if(pair.get(0).equals("searchField")){
                        if(fieldType!=String.class)throw bad();
                        // locate performs literal substring matching without LIKE wildcards.
                        where.add(cb.gt(cb.locate(root.get(field),value),0));
                    }else where.add(cb.equal(root.get(field),fieldValue(value,fieldType,m.form().path(field))));
                }
            }
            var order=direction.equals("desc")?cb.desc(root.get(sort)):cb.asc(root.get(sort));
            query.select(root).where(where.toArray(Predicate[]::new)).orderBy(sort.equals(b.key())?new jakarta.persistence.criteria.Order[]{order}:new jakarta.persistence.criteria.Order[]{order,cb.asc(root.get(b.key()))});
            var q=em.createQuery(query).setFirstResult(integer(req.getParameter("offset"),0,Integer.MAX_VALUE));
            int limit=integer(req.getParameter("limit"),-1,100);
            if(limit==0)throw bad();
            if(limit>0)q.setMaxResults(limit);
            return q.getResultList().stream().map(item->{
                BeanWrapper props=PropertyAccessorFactory.forBeanPropertyAccess(item);
                return Map.of("id",String.valueOf(props.getPropertyValue(b.key())),"values",m.fields().stream()
                    .map(f->Objects.toString(props.getPropertyValue(f),"")).toList());
            }).toList();
        }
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
        if(method.equals("DELETE")){em.remove(entity);return body.get("id").asText();}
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
        return String.valueOf(props.getPropertyValue(b.key()));
    }
}
