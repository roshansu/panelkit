package dev.panelkit;
import jakarta.persistence.*;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.orm.jpa.*;
import org.springframework.orm.jpa.vendor.HibernateJpaVendorAdapter;
import org.springframework.jdbc.datasource.DriverManagerDataSource;
import org.springframework.mock.web.MockHttpServletRequest;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.*;
import java.time.Instant;

class HibernateCrudTest {
 @Entity(name="Purchase") @Table(name="purchases")
 public static class Purchase {
  @Id String id=UUID.randomUUID().toString();
  String title,tenant;
  int quantity;
  public String getId(){return id;}
  public String getTitle(){return title;} public void setTitle(String v){title=v;}
  public int getQuantity(){return quantity;} public void setQuantity(int v){quantity=v;}
  public String getTenant(){return tenant;} public void setTenant(String v){tenant=v;}
 }
 @Entity(name="AuditEntry") @Table(name="panelkit_audit_events")
 public static class AuditEntry {
  @Id String id=UUID.randomUUID().toString();
  int version; Instant occurredAt; String actor,tenant,resource,operation,recordId;
 }
 @Entity(name="RelationEdge")
 public static class Edge {
  @Id String id=UUID.randomUUID().toString();
  String parentKey,childKey;
 }
 @Test void crud() throws Exception{
  String driver=System.getenv().getOrDefault("MATRIX_ENGINE","h2");
  var config=new org.hibernate.cfg.Configuration().addAnnotatedClass(Edge.class).addAnnotatedClass(Purchase.class).addAnnotatedClass(AuditEntry.class);
  if(driver.equals("mongodb")){
   config.setProperty("hibernate.dialect","MongoDB");
   config.setProperty("com.mongodb.hibernate.semantics.nulls","MQL");
  }else{
   config.setProperty("hibernate.connection.username",System.getenv().getOrDefault("DB_USER","sa"));
   config.setProperty("hibernate.connection.password",System.getenv().getOrDefault("DB_PASS",""));
   config.setProperty("hibernate.hbm2ddl.auto","create-drop");
  }
  config.setProperty("jakarta.persistence.jdbc.url",System.getenv().getOrDefault("MATRIX_JDBC","jdbc:h2:mem:studio;DB_CLOSE_DELAY=-1"));
  try(var emf=config.buildSessionFactory()){
   for(var kind:Relation.Kind.values()){
    var pair=new Relation("[\"tenant\",\""+kind+"\"]","c");
    pair.validate(kind,Relation.Operation.ATTACH,List.of(),true,true);
    var edge=new Edge();edge.parentKey=pair.parent();edge.childKey=pair.child();
    java.util.function.Function<EntityManager,JpaLinks<Edge>> links=s->new JpaLinks<>(s,Edge.class,"parentKey","childKey",p->edge,(p,o)->true,p->p.equals(pair),id->fail());
    emf.inTransaction(s->pair.apply(kind,Relation.Operation.ATTACH,links.apply(s)));
    if(!driver.equals("mongodb"))try(var s=emf.openSession()){
     var tx=s.beginTransaction();s.remove(s.find(Edge.class,edge.id));s.flush();tx.rollback();
    }
    emf.inTransaction(s->{
     var saved=s.find(Edge.class,edge.id);
     pair.validate(kind,Relation.Operation.DETACH,List.of(new Relation(saved.parentKey,saved.childKey)),true,true);
     pair.apply(kind,Relation.Operation.DETACH,links.apply(s));
    });
    emf.inTransaction(s->assertNull(s.find(Edge.class,edge.id)));
   }
   var panel=Panel.make("postgres").resources(Panel.Resource.make("Orders").form(Panel.Field.make("title"),Panel.Field.make("quantity","number")));
   var audit=new ArrayList<AuditEvent>();var shared=SharedEntityManagerCreator.createSharedEntityManager(emf);
   var service=new HibernateCrud(panel,shared,new JpaTransactionManager(emf),
      Map.of("Orders",new HibernateCrud.Binding(Purchase.class,"id","tenant")),r->(String)r.getAttribute("tenant"),event->{
       audit.add(event);var row=new AuditEntry();row.version=event.version();row.occurredAt=event.occurredAt();row.actor=event.actor();
       row.tenant=event.tenant();row.resource=event.resource();row.operation=event.operation();row.recordId=event.recordId();shared.persist(row);
      });
   var req=new MockHttpServletRequest();req.setUserPrincipal(()->"sam");req.setAttribute("tenant","A");
   var mapper=new ObjectMapper();req.setMethod("POST");
   service.handle(req,"Orders",mapper.valueToTree(Map.of("values",List.of("Desk","3"))));
   req.setMethod("GET");var row=mapper.valueToTree(service.handle(req,"Orders",null)).get(0);
   assertEquals("Desk",row.get("values").get(0).asText());
   req.setAttribute("tenant","B");assertEquals(List.of(),service.handle(req,"Orders",null));
   for(var op:List.of("PUT","DELETE")){
    req.setMethod(op);assertEquals(404,assertThrows(ResponseStatusException.class,()->service.handle(req,"Orders",row)).getStatusCode().value());
   }
   req.setAttribute("tenant","A");req.setMethod("PUT");
   service.handle(req,"Orders",mapper.valueToTree(Map.of("id",row.get("id"),"values",List.of("Chair","4"))));
   req.setMethod("GET");assertTrue(service.handle(req,"Orders",null).toString().contains("Chair"));
   var queryReq=new MockHttpServletRequest();queryReq.setUserPrincipal(()->"sam");queryReq.setAttribute("tenant","A");queryReq.setMethod("GET");
   queryReq.setParameter("meta","1");queryReq.setParameter("offset","0");queryReq.setParameter("limit","10");
   queryReq.setParameter("sort","quantity");queryReq.setParameter("order","desc");queryReq.setParameter("search","hair");queryReq.setParameter("filter.title","Chair");
   var page=(Map<?,?>)service.handle(queryReq,"Orders",null);assertEquals(1L,page.get("total"));assertTrue(page.get("rows").toString().contains("Chair"));
   queryReq.setParameter("recordId",UUID.randomUUID().toString());
   assertEquals(0L,((Map<?,?>)service.handle(queryReq,"Orders",null)).get("total"));
   queryReq.setParameter("sort","tenant");assertThrows(ResponseStatusException.class,()->service.handle(queryReq,"Orders",null));
   req.setMethod("DELETE");service.handle(req,"Orders",row);
   req.setMethod("GET");assertEquals(List.of(),service.handle(req,"Orders",null));
   assertEquals(List.of("create","update","delete"),audit.stream().map(AuditEvent::operation).toList());
   assertEquals("sam",audit.get(0).actor());assertEquals("A",audit.get(0).tenant());
   try(var verify=emf.createEntityManager()){
    var persisted=verify.createQuery("select a from AuditEntry a",AuditEntry.class).getResultList();
    assertEquals(3,persisted.size());assertEquals("sam",persisted.get(0).actor);assertEquals("A",persisted.get(0).tenant);
   }
  }
 }
}
