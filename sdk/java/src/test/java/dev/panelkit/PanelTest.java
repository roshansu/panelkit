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
 @Test void run() throws Exception {
 var panel=Panel.make("postgres").resources(Panel.Resource.make("Orders").form(Panel.Field.make("Title")));
 var h=new PanelController(panel,base,(req,resource,body)->List.of(Map.of("id","1","values",List.of("Draft"))));
 AtomicInteger invoked=new AtomicInteger();
 h.install("Billing",new PanelController.Action("Orders","pay","Mark paid",false,(r,id)->{assertEquals("1",id);invoked.incrementAndGet();}));
 var mvc=MockMvcBuilders.standaloneSetup(h).build();
 mvc.perform(get("/admin").secure(true).header("Host","example.test")).andExpect(status().isUnauthorized());
 var html=mvc.perform(get("/admin").with(as("admin"))).andExpect(status().isOk()).andReturn().getResponse().getContentAsString();
 assertTrue(html.contains("X-PanelKit"));assertFalse(html.contains("__PANEL__"));
 mvc.perform(get("/admin/api/Orders").with(as("viewer"))).andExpect(jsonPath("$[0].id").value("1"));
 mvc.perform(post(path).with(as("admin"))).andExpect(status().isForbidden());
 for(String role:List.of("viewer","editor","admin")){
 mvc.perform(post(path).with(as(role)).header("Origin",base).header("X-PanelKit","1").contentType("application/json").content("{\"id\":\"1\"}"))
 .andExpect(status().is(role.equals("admin")?204:403));}
 h.remove("Billing");
 mvc.perform(post(path).with(as("admin")).header("Origin",base).header("X-PanelKit","1").contentType("application/json").content("{\"id\":\"1\"}")).andExpect(status().isForbidden());
 assertEquals(1,invoked.get());
 }
}
