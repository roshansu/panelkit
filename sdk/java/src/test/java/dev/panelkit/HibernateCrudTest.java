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

class HibernateCrudTest {
 @Entity(name="Purchase") @Table(name="purchases")
 public static class Purchase {
  @Id @GeneratedValue Long id;
  String title,tenant;
  int quantity;
  public Long getId(){return id;}
  public String getTitle(){return title;} public void setTitle(String v){title=v;}
  public int getQuantity(){return quantity;} public void setQuantity(int v){quantity=v;}
  public String getTenant(){return tenant;} public void setTenant(String v){tenant=v;}
 }
 @Test void crud() throws Exception{
  var factory=new LocalContainerEntityManagerFactoryBean();
  factory.setDataSource(new DriverManagerDataSource("jdbc:h2:mem:studio;DB_CLOSE_DELAY=-1","sa",""));
  factory.setPackagesToScan("dev.panelkit");factory.setJpaVendorAdapter(new HibernateJpaVendorAdapter());
  factory.setJpaPropertyMap(Map.of("hibernate.hbm2ddl.auto","create-drop"));factory.afterPropertiesSet();
  try{
   var emf=factory.getObject();
   var panel=Panel.make("postgres").resources(Panel.Resource.make("Orders").form(Panel.Field.make("title"),Panel.Field.make("quantity","number")));
   var service=new HibernateCrud(panel,SharedEntityManagerCreator.createSharedEntityManager(emf),new JpaTransactionManager(emf),
      Map.of("Orders",new HibernateCrud.Binding(Purchase.class,"id","tenant")),r->(String)r.getAttribute("tenant"));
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
   req.setMethod("DELETE");service.handle(req,"Orders",row);
   req.setMethod("GET");assertEquals(List.of(),service.handle(req,"Orders",null));
  }finally{factory.destroy();}
 }
}
