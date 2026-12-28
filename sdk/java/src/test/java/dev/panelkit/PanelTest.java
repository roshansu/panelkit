package dev.panelkit;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.test.web.servlet.request.RequestPostProcessor;
import java.util.*;
import java.util.concurrent.atomic.AtomicInteger;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;
import org.springframework.security.web.csrf.DefaultCsrfToken;
import org.springframework.security.web.csrf.CsrfToken;
class PanelTest {
 static final String base="https://example.test",path="/admin/api/Orders/actions/Billing_pay";
 RequestPostProcessor as(String role){return r->{r.setSecure(true);r.addHeader("Host","example.test");
 r.setUserPrincipal(()->"sam");r.addUserRole(role);
 r.setAttribute(CsrfToken.class.getName(),new DefaultCsrfToken("X-CSRF-TOKEN","_csrf","test"));return r;};}
 @Test void inbox() throws Exception {
 var source=new org.h2.jdbcx.JdbcDataSource();
 source.setURL("jdbc:h2:mem:inbox;DB_CLOSE_DELAY=-1");
 try(var db=source.getConnection();var stmt=db.createStatement()){
   stmt.execute("CREATE TABLE _panelkit_inbox(owner_id VARCHAR(64) PRIMARY KEY, revision BIGINT NOT NULL, payload TEXT NOT NULL)");
 }
 var panel=Panel.make("postgres").resources(Panel.Resource.make("Orders").form(Panel.Field.make("Title")));
 var mvc=MockMvcBuilders.standaloneSetup(new PanelController(panel,base,(r,n,b)->null).inbox(source)).build();
 var url="/admin/inbox";
 String body=new com.fasterxml.jackson.databind.ObjectMapper().writeValueAsString(Map.of("revision",0,"payload","{\"events\":[]}"));
 for(int code:List.of(204,409))
   mvc.perform(post(url).with(as("viewer")).header("Origin",base).header("X-PanelKit","1").contentType("application/json").content(body)).andExpect(status().is(code));
 mvc.perform(get(url).with(as("viewer"))).andExpect(jsonPath("$.revision").value(1));
 }
 @Test void run() throws Exception {
 var panel=Panel.make("postgres").resources(Panel.Resource.make("Orders").form(Panel.Field.make("Title").views(Map.of("list",true,"detail",true,"create",true,"edit",true,"filter",true)).access(Map.of(
   "read",List.of("admin","editor","viewer"),"update",List.of("admin"))))
   .roles("admin","editor","viewer").permissions(Map.of(
     "read",List.of("admin","editor","viewer"),"create",List.of("admin","editor"),
     "update",List.of("admin","editor"),"delete",List.of("admin"))));
 var h=new PanelController(panel,base,(req,resource,body)->List.of(Map.of("id","1","values",List.of("Draft"))));
 h.fieldAccess((req,resource,field,operation,id,values)->{
   if(operation.equals("read")&&req.isUserInRole("viewer"))return false;
   if(operation.equals("update")&&"2".equals(id))return false;
   if(operation.equals("filter"))return false;
   return true;
 });
 var audits=new ArrayList<AuditEvent>();h.audit(audits::add);
 AtomicInteger invoked=new AtomicInteger();
 AtomicInteger validationErrors=new AtomicInteger();
 AtomicInteger transactions=new AtomicInteger();
 AtomicInteger resourceRuns=new AtomicInteger();
 var actionTrace=new ArrayList<String>();
 h.install("Billing",new PanelController.Action("Orders","pay","Mark paid",false,
   (r,id)->{assertEquals("1",id);actionTrace.add("run");invoked.incrementAndGet();},
   (r,id)->actionTrace.add("before"),(r,id)->actionTrace.add("after"),(r,id)->id.equals("1"),null,
   (r,ids,work)->{transactions.incrementAndGet();work.run();}),
   new PanelController.Action("Orders","fail","Validate",false,(r,id)->{throw new IllegalArgumentException("invalid order details");},
     null,null,(r,id)->true,(r,id,error)->validationErrors.incrementAndGet()),
   new PanelController.Action("Orders","reindex","Reindex catalogue",false,(r,id)->{assertNull(id);assertNotNull(r.getAttribute("panelkit.action.payload"));resourceRuns.incrementAndGet();},null,null,null,null,null,"resource"));
 var mvc=MockMvcBuilders.standaloneSetup(h).build();
 mvc.perform(get("/admin").secure(true).header("Host","example.test")).andExpect(status().isUnauthorized());
 var html=mvc.perform(get("/admin").with(as("admin"))).andExpect(status().isOk()).andReturn().getResponse().getContentAsString();
 assertTrue(html.contains("X-PanelKit"));assertFalse(html.contains("__PANEL__"));
 mvc.perform(get("/admin/api/Orders").with(as("viewer"))).andExpect(jsonPath("$[0].id").value("1")).andExpect(jsonPath("$[0].values[0]").value(""));
 for(String query:java.util.List.of("filterField=Title&filterValue=x","searchField=Title&search=x","sort=Title","search=x"))
  mvc.perform(get("/admin/api/Orders?"+query).with(as("admin"))).andExpect(status().isForbidden());
 mvc.perform(get("/admin/api/Orders?filter.Title=Draft").with(as("admin"))).andExpect(status().isForbidden());
 for(String role:List.of("viewer","editor","admin")){
   int read=200;int create=role.equals("viewer")?403:204;int update=role.equals("admin")?204:403;int delete=role.equals("admin")?204:403;
   mvc.perform(get("/admin/api/Orders").with(as(role))).andExpect(status().is(read));
   mvc.perform(post("/admin/api/Orders").with(as(role)).header("Origin",base).header("X-PanelKit","1").contentType("application/json").content("{\"id\":\"1\",\"values\":[\"Draft\"]}")).andExpect(status().is(create));
   mvc.perform(put("/admin/api/Orders").with(as(role)).header("Origin",base).header("X-PanelKit","1").contentType("application/json").content("{\"id\":\"1\",\"values\":[\"Paid\"]}")).andExpect(status().is(update));
   mvc.perform(delete("/admin/api/Orders").with(as(role)).header("Origin",base).header("X-PanelKit","1").contentType("application/json").content("{\"id\":\"1\"}")).andExpect(status().is(delete));
 }
 mvc.perform(post("/admin/api/Orders").with(as("admin")).header("Origin",base).header("X-PanelKit","1").contentType("application/json").content("{\"id\":\"1\",\"values\":[]}")).andExpect(status().isBadRequest());
 mvc.perform(put("/admin/api/Orders").with(as("admin")).header("Origin",base).header("X-PanelKit","1").contentType("application/json").content("{\"id\":\"2\",\"values\":[\"Paid\"]}")).andExpect(status().isForbidden());
 mvc.perform(post(path).with(as("admin"))).andExpect(status().isForbidden());
 for(String role:List.of("viewer","editor","admin")){
 mvc.perform(post(path).with(as(role)).header("Origin",base).header("X-PanelKit","1").contentType("application/json").content("{\"id\":\"1\"}"))
 .andExpect(status().is(role.equals("admin")?204:403));}
 mvc.perform(post(path).with(as("admin")).header("Origin",base).header("X-PanelKit","1").contentType("application/json").content("{\"id\":\"2\"}")).andExpect(status().isForbidden());
 mvc.perform(post(path+"/bulk").with(as("admin")).header("Origin",base).header("X-PanelKit","1").contentType("application/json").content("{\"ids\":[\"1\"]}")).andExpect(status().isNoContent());
 mvc.perform(post(path+"/bulk").with(as("admin")).header("Origin",base).header("X-PanelKit","1").contentType("application/json").content("{\"ids\":[\"1\",\"2\"]}")).andExpect(status().isForbidden());
 mvc.perform(post("/admin/api/Orders/actions/Billing_fail/bulk").with(as("admin")).header("Origin",base).header("X-PanelKit","1").contentType("application/json").content("{\"ids\":[\"1\"]}")).andExpect(status().is(501));
 assertEquals(1,transactions.get());
 mvc.perform(post("/admin/api/Orders/actions/Billing_reindex/resource").with(as("admin")).header("Origin",base).header("X-PanelKit","1").contentType("application/json").content("{\"payload\":{\"source\":\"test\"}}"))
   .andExpect(status().isNoContent());
 assertEquals(1,resourceRuns.get());
 assertThrows(jakarta.servlet.ServletException.class,()->mvc.perform(post("/admin/api/Orders/actions/Billing_fail").with(as("admin")).header("Origin",base).header("X-PanelKit","1").contentType("application/json").content("{\"id\":\"1\"}")));
 assertEquals(1,validationErrors.get());
 h.remove("Billing");
 mvc.perform(post(path).with(as("admin")).header("Origin",base).header("X-PanelKit","1").contentType("application/json").content("{\"id\":\"1\"}")).andExpect(status().isForbidden());
 mvc.perform(post("/admin/api/Orders/actions/Billing_reindex/resource").with(as("admin")).header("Origin",base).header("X-PanelKit","1").contentType("application/json").content("{\"payload\":{}}"))
   .andExpect(status().isForbidden());
 assertEquals(2,invoked.get());
 assertEquals(List.of("before","run","after","before","run","after"),actionTrace);
 assertEquals("action",audits.get(0).operation());assertEquals("sam",audits.get(0).actor());
 }
}
