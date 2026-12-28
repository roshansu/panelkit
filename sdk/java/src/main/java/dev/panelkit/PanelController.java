package dev.panelkit;

import com.fasterxml.jackson.databind.*;
import com.fasterxml.jackson.databind.node.*;
import jakarta.servlet.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.web.csrf.CsrfToken;

import java.io.*;
import java.net.URI;
import java.nio.charset.StandardCharsets;
import java.security.SecureRandom;
import java.util.*;
import java.util.stream.StreamSupport;

@RestController
@RequestMapping("/admin")
public final class PanelController {
    @FunctionalInterface public interface Data {
        Object handle(HttpServletRequest request,String resource,JsonNode body) throws Exception;
    }
    @FunctionalInterface public interface Callback {
        void run(HttpServletRequest request,String id) throws Exception;
    }
    @FunctionalInterface public interface ActionHook {
        void run(HttpServletRequest request,String id) throws Exception;
    }
    @FunctionalInterface public interface ActionAfterHook {
        void run(HttpServletRequest request,String id) throws Exception;
    }
    @FunctionalInterface public interface ActionAuthorization {
        boolean allowed(HttpServletRequest request,String id) throws Exception;
    }
    @FunctionalInterface public interface ActionErrorHook {
        void run(HttpServletRequest request,String id,Exception error) throws Exception;
    }
    @FunctionalInterface public interface ActionWork { void run() throws Exception; }
    @FunctionalInterface public interface ActionTransaction {
        void run(HttpServletRequest request,List<String> ids,ActionWork work) throws Exception;
    }
    @FunctionalInterface public interface FieldAccess {
        boolean allowed(HttpServletRequest request,String resource,String field,String operation,
                        String recordId,JsonNode values) throws Exception;
    }
    public record Action(String resource,String key,String label,boolean editors,Callback run,
                         ActionHook before,ActionAfterHook after,ActionAuthorization authorize,ActionErrorHook onError,
                         ActionTransaction transaction,String scope) {
        public Action(String resource,String key,String label,boolean editors,Callback run,
                      ActionHook before,ActionAfterHook after,ActionAuthorization authorize,ActionErrorHook onError,
                      ActionTransaction transaction){
            this(resource,key,label,editors,run,before,after,authorize,onError,transaction,"record");
        }
        public Action(String resource,String key,String label,boolean editors,Callback run,
                      ActionHook before,ActionAfterHook after,ActionAuthorization authorize,ActionErrorHook onError){
            this(resource,key,label,editors,run,before,after,authorize,onError,null,"record");
        }
        public Action(String resource,String key,String label,boolean editors,Callback run){
            this(resource,key,label,editors,run,null,null,null,null,null);
        }
        public Action(String resource,String key,String label,boolean editors,Callback run,
                      ActionHook before,ActionAfterHook after){
            this(resource,key,label,editors,run,before,after,null,null,null);
        }
        public Action(String resource,String key,String label,boolean editors,Callback run,
                      ActionHook before,ActionAfterHook after,ActionAuthorization authorize){
            this(resource,key,label,editors,run,before,after,authorize,null,null);
        }
    }
    private final Map<String,List<Action>> plugins=new LinkedHashMap<>();
    private final ObjectNode config;
    private final ObjectMapper mapper=new ObjectMapper();
    private final String origin,template;
    private final Data data;
    private AuditSink audit=event->java.util.logging.Logger.getLogger("panelkit.audit").info(event.toString());
    private FieldAccess fieldAccess=(request,resource,field,operation,id,values)->true;

    public PanelController(Panel panel,String origin,Data data) throws IOException {
        URI uri=URI.create(origin);
        if(!"https".equals(uri.getScheme())||uri.getHost()==null||uri.getUserInfo()!=null||
          !origin.equals("https://"+uri.getRawAuthority()))throw new IllegalArgumentException("Expected HTTPS origin");
        this.origin=origin;
        this.data=Objects.requireNonNull(data);
        this.config=(ObjectNode)mapper.readTree(panel.json());
        try(var file=PanelController.class.getResourceAsStream("/panelkit.html")){
            this.template=new String(Objects.requireNonNull(file).readAllBytes(),StandardCharsets.UTF_8);
        }
    }
    private String extensionScript="";
    public PanelController extensionScript(String path){
        if(path.startsWith("//")||!path.matches("/[a-zA-Z0-9_/-]+[.]js"))throw new IllegalArgumentException();
        extensionScript=path;return this;
    }
    private boolean connected;
    public PanelController connected(){connected=true; return this;}
    public PanelController audit(AuditSink sink){audit=Objects.requireNonNull(sink);return this;}
    public PanelController fieldAccess(FieldAccess policy){fieldAccess=Objects.requireNonNull(policy);return this;}
    private boolean fieldAllowed(HttpServletRequest request,String resource,String role,String field,
                                 String operation,String recordId,JsonNode values)throws Exception{
        JsonNode allowed=config.path("models").path(resource).path("form").path(field).path("access").path(operation);
        if(allowed.isArray()&&!StreamSupport.stream(allowed.spliterator(),false).anyMatch(item->role.equals(item.asText())))return false;
        return fieldAccess.allowed(request,resource,field,operation,recordId,values);
    }
    // Apply trusted layout configuration before registering the controller.
    public PanelController layout(String json) throws IOException {
        var design=mapper.readTree(json).path("models");
        config.path("models").fields().forEachRemaining(entry->{
            var layout=design.path(entry.getKey());
            ObjectNode m=(ObjectNode)entry.getValue();
            for(String k:List.of("order","widgets","designed","packs"))
                if(layout.hasNonNull(k))m.set(k,layout.get(k));
            m.path("form").fields().forEachRemaining(field->{
                for(String key:List.of("label","step")){
                    var value=layout.path("form").path(field.getKey()).path(key);
                    if(value.isTextual())((ObjectNode)field.getValue()).set(key,value);
                }
            });
        });
        return this;
    }
    public synchronized void install(String name,Action... actions){
        Set<String> ids=new HashSet<>();
        if(plugins.containsKey(name)||!name.matches("[A-Za-z][A-Za-z0-9]{0,47}"))
            throw new IllegalArgumentException("Invalid plugin");
        for(Action a:actions)if(!config.path("models").has(a.resource())||a.run()==null||!("record".equals(a.scope())||"resource".equals(a.scope()))||
            !a.key().matches("[A-Za-z][A-Za-z0-9]{0,47}")||!ids.add(a.resource()+"/"+a.key()))
            throw new IllegalArgumentException("Invalid callback");
        plugins.put(name,List.of(actions));
    }
    public synchronized void remove(String name){plugins.remove(name);}
    private synchronized Map<String,Action> actions(String resource,String role){
        Map<String,Action> out=new LinkedHashMap<>();
        plugins.forEach((name,list)->list.stream().filter(a->a.resource().equals(resource)&&
            (role.equals("admin")||role.equals("editor")&&a.editors())).forEach(a->out.put(name+"_"+a.key(),a)));
        return out;
    }
    private boolean visible(JsonNode m,String role){
        if(m.isMissingNode())return false;
        for(var r:m.path("roles"))if(role.equals(r.asText()))return true;
        return m.path("roles").isEmpty();
    }
    private boolean editable(JsonNode m,String role){
        return !role.equals("viewer")&&(!m.has("key")||m.path("writable").asBoolean()&&!"mongodb".equals(config.path("database").asText()));
    }
    private boolean permitted(JsonNode m,String operation,String role){
        JsonNode explicit=m.path("permissions").path(operation);
        if(explicit.isArray())for(JsonNode allowed:explicit)if(role.equals(allowed.asText()))return true;
        if(explicit.isArray())return false;
        if(operation.equals("read"))return visible(m,role);
        if(operation.equals("delete"))return role.equals("admin")&&editable(m,role);
        return editable(m,role);
    }
    private String authorize(HttpServletRequest req,HttpServletResponse res){
        res.setHeader("Cache-Control","no-store");
        res.setHeader("X-Frame-Options","DENY");
        res.setHeader("X-Content-Type-Options","nosniff");
        res.setHeader("Referrer-Policy","no-referrer");
        boolean write=!"GET".equals(req.getMethod());
        String source=req.getHeader("Origin");
        if(!req.isSecure()||!origin.equals("https://"+req.getHeader("Host"))||
            (write||source!=null)&&!origin.equals(source)||
            write&&(!"1".equals(req.getHeader("X-PanelKit"))||req.getContentType()==null||
                !req.getContentType().split(";")[0].trim().equalsIgnoreCase("application/json"))){
            res.setStatus(403);return null;
        }
        if(req.getUserPrincipal()==null||req.getUserPrincipal().getName().isBlank()){res.setStatus(401);return null;}
        for(String role:List.of("admin","editor","viewer"))if(req.isUserInRole(role))return role;
        res.setStatus(403);return null;
    }
    private javax.sql.DataSource inboxDB;
    public PanelController inbox(javax.sql.DataSource source){
        inboxDB=Objects.requireNonNull(source);
        return this;
    }
    @RequestMapping(value="/inbox",method={RequestMethod.GET,RequestMethod.POST})
    public void inboxRequest(HttpServletRequest req,HttpServletResponse res)throws Exception{
        if(authorize(req,res)==null)return;
        if(inboxDB==null){res.setStatus(404);return;}
        var owner=HexFormat.of().formatHex(java.security.MessageDigest.getInstance("SHA-256")
            .digest(req.getUserPrincipal().getName().getBytes(StandardCharsets.UTF_8)));
        if("GET".equals(req.getMethod())){
            try(var db=inboxDB.getConnection();
                var q=db.prepareStatement("SELECT revision,payload FROM _panelkit_inbox WHERE owner_id=?")){
                q.setString(1,owner);
                try(var r=q.executeQuery()){
                    var data=mapper.createObjectNode().put("revision",0);
                    if(r.next())data.put("revision",r.getLong(1)).put("payload",r.getString(2));
                    res.setContentType("application/json");
                    mapper.writeValue(res.getOutputStream(),data);
                }
            }
            return;
        }
        byte[] raw=req.getInputStream().readNBytes(1048577);
        if(raw.length>1048576){res.setStatus(413);return;}
        long revision;
        String payload;
        try{
            var doc=mapper.readTree(raw);
            revision=doc.path("revision").asLong(-1);
            payload=doc.path("payload").asText("");
            var events=mapper.readTree(payload).path("events");
            if(revision<0||!events.isArray()||events.size()>200){res.setStatus(400);return;}
        }catch(IOException e){res.setStatus(400);return;}
        String sql=revision==0?"INSERT INTO _panelkit_inbox(payload,owner_id,revision) VALUES(?,?,1)":
            "UPDATE _panelkit_inbox SET payload=?,revision=revision+1 WHERE owner_id=? AND revision=?";
        try(var db=inboxDB.getConnection();var q=db.prepareStatement(sql)){
            q.setString(1,payload);q.setString(2,owner);
            if(revision!=0)q.setLong(3,revision);
            res.setStatus(q.executeUpdate()==1?204:409);
        }catch(java.sql.SQLException e){
            if(revision==0&&String.valueOf(e.getSQLState()).startsWith("23"))res.setStatus(409);
            else throw e;
        }
    }
    @GetMapping({"","/"})
    public void page(HttpServletRequest req,HttpServletResponse res)throws IOException{
        String role=authorize(req,res);if(role==null)return;
        var page=config.deepCopy().put("native",true).put("role",role);
        page.put("disableExecutables","1".equals(System.getenv("PANELKIT_DISABLE_EXECUTABLES")));
        page.put("inboxDB",inboxDB!=null);
        page.put("account",UUID.nameUUIDFromBytes(req.getUserPrincipal().getName().getBytes(StandardCharsets.UTF_8)).toString());
        var resources=page.putArray("resources");
        var models=page.putObject("models");
        for(var r:config.path("resources")){
            String name=r.path("name").asText();
            ObjectNode model=config.path("models").path(name).deepCopy();
            if(!visible(model,role)||!permitted(model,"read",role))continue;
            resources.add(r);models.set(name,model);
            var resourceActions=model.putArray("resourceActions");
            if(permitted(model,"update",role))actions(name,role).forEach((key,a)->{
                if(a.scope().equals("record"))((ArrayNode)model.get("actions")).addObject().put("callback",key).put("label",a.label());
                else resourceActions.addObject().put("callback",key).put("label",a.label());
            });
            else ((ArrayNode)model.get("actions")).removeAll();
        }
        if(req.getAttribute(CsrfToken.class.getName()) instanceof CsrfToken csrf)
            page.putObject("csrf").put("header",csrf.getHeaderName()).put("value",csrf.getToken());
        byte[] random=new byte[18];new SecureRandom().nextBytes(random);
        if(connected){
            res.setContentType("text/html;charset=UTF-8");
            res.setHeader("Content-Security-Policy","frame-ancestors 'none'; base-uri 'none'");
            res.getWriter().write(Ui.TEMPLATE.replace("__PK_NODES__", Base64.getEncoder().encodeToString(mapper.writeValueAsBytes(page))));
            return;
        }
        String nonce=Base64.getEncoder().encodeToString(random);
        res.setHeader("Content-Security-Policy","default-src 'none'; worker-src blob:; script-src 'wasm-unsafe-eval' 'nonce-"+nonce+"'; style-src 'unsafe-inline'; img-src data: blob:; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'");
        res.setContentType("text/html;charset=UTF-8");
        res.getWriter().write(template.replace("<!--PK_APP-->",extensionScript.isEmpty()?"":"<script nonce='"+nonce+"' src='"+extensionScript+"'></script>").replace("__NONCE__",nonce).replace("__PANEL__",Base64.getEncoder().encodeToString(mapper.writeValueAsBytes(page))));
    }
    @RequestMapping(value={"/api/{resource}","/api/{resource}/actions/{callback}"},method={RequestMethod.GET,RequestMethod.POST,RequestMethod.PUT,RequestMethod.DELETE})
    public void api(HttpServletRequest req,HttpServletResponse res,@PathVariable String resource,@PathVariable(required=false) String callback)throws Exception{
        String role=authorize(req,res);if(role==null)return;
        var m=config.path("models").path(resource);
        String method=req.getMethod();
        boolean write=!"GET".equals(method);
        String operation=callback!=null?"update":switch(method){case "GET"->"read";case "POST"->"create";case "PUT"->"update";case "DELETE"->"delete";default->"";};
        if(!visible(m,role)||!permitted(m,operation,role)||
            callback!=null&&!"POST".equals(method)){res.setStatus(403);return;}
        JsonNode body=null;
        if(write){
            byte[] raw=req.getInputStream().readNBytes(2097153);
            if(raw.length>2097152){res.setStatus(413);return;}
            try{body=mapper.readTree(raw);}catch(IOException e){res.setStatus(400);return;}
            if(body==null||!body.isObject()){res.setStatus(400);return;}
        }
        if(callback!=null){
            var action=actions(resource,role).get(callback);
            if(action==null||!action.scope().equals("record")){res.setStatus(403);return;}
            var payload=((ObjectNode)body).deepCopy();payload.remove("id");req.setAttribute("panelkit.action.payload",payload);
            String id=body.path("id").textValue();
            if(id==null||id.isBlank()||id.length()>512){res.setStatus(400);return;}
            if(action.authorize()!=null&&!action.authorize().allowed(req,id)){res.setStatus(403);return;}
            try{
                if(action.before()!=null)action.before().run(req,id);
                action.run().run(req,id);
                if(action.after()!=null)action.after().run(req,id);
            }catch(Exception error){
                if(action.onError()!=null)try{action.onError().run(req,id,error);}catch(Exception hookError){error.addSuppressed(hookError);}
                throw error;
            }
            audit.record(new AuditEvent(1,java.time.Instant.now(),req.getUserPrincipal().getName(),null,
                resource,"action",id));
        }else{
            var fields=new ArrayList<String>();m.path("form").fieldNames().forEachRemaining(fields::add);
            String recordId=body==null?null:body.path("id").asText(null);
            JsonNode values=body==null?null:body.path("values");
            var requestedFields=new java.util.LinkedHashSet<String>();
            if("GET".equals(method)){
                for(String parameter:req.getParameterMap().keySet())if(parameter.startsWith("filter."))requestedFields.add(parameter.substring(7));
                for(String parameter:java.util.List.of("filterField","searchField","sort")){
                    String value=req.getParameter(parameter);
                    if(value==null||("sort".equals(parameter)&&"id".equals(value)&&!fields.contains(value)))continue;
                    if(!fields.contains(value)){res.setStatus(400);return;}
                    requestedFields.add(value);
                }
                if(req.getParameter("search")!=null&&!req.getParameter("search").isBlank()&&req.getParameter("searchField")==null)requestedFields.addAll(fields);
            }
            for(String field:requestedFields){
                if(!fields.contains(field)||!fieldAllowed(req,resource,role,field,"filter",null,null)){res.setStatus(403);return;}
            }
            if("POST".equals(method)||"PUT".equals(method)){
                if(values==null||!values.isArray()||values.size()!=fields.size()){res.setStatus(400);return;}
                String fieldOperation=method.equals("POST")?"create":"update";
                for(String field:fields)if(!fieldAllowed(req,resource,role,field,fieldOperation,recordId,values)){res.setStatus(403);return;}
            }
            Object result=data.handle(req,resource,body);
            if(!write){
                JsonNode output=mapper.valueToTree(result);
                JsonNode resultRows=output.isArray()?output:output.path("rows");
                if(resultRows.isArray())for(JsonNode row:resultRows){
                    JsonNode rowValues=row.path("values");
                    if(rowValues instanceof ArrayNode array)for(int i=0;i<Math.min(fields.size(),array.size());i++)
                        if(!fieldAllowed(req,resource,role,fields.get(i),"read",row.path("id").asText(),rowValues))array.set(i,TextNode.valueOf(""));
                }
                res.setContentType("application/json");mapper.writeValue(res.getOutputStream(),output);return;
            }
        }
        res.setStatus(204);
    }
    @PostMapping("/api/{resource}/actions/{callback}/resource")
    public void resourceAction(HttpServletRequest req,HttpServletResponse res,@PathVariable String resource,@PathVariable String callback)throws Exception{
        String role=authorize(req,res);if(role==null)return;
        var model=config.path("models").path(resource);
        if(!visible(model,role)||!permitted(model,"update",role)){res.setStatus(403);return;}
        byte[] raw=req.getInputStream().readNBytes(2097153);
        if(raw.length>2097152){res.setStatus(413);return;}
        JsonNode body;try{body=mapper.readTree(raw);}catch(IOException e){res.setStatus(400);return;}
        if(body==null||!body.isObject()){res.setStatus(400);return;}
        req.setAttribute("panelkit.action.payload",body.path("payload"));
        var action=actions(resource,role).get(callback);
        if(action==null||!action.scope().equals("resource")){res.setStatus(403);return;}
        if(action.authorize()!=null&&!action.authorize().allowed(req,null)){res.setStatus(403);return;}
        try{
            if(action.before()!=null)action.before().run(req,null);
            action.run().run(req,null);
            if(action.after()!=null)action.after().run(req,null);
        }catch(Exception error){
            if(action.onError()!=null)try{action.onError().run(req,null,error);}catch(Exception hookError){error.addSuppressed(hookError);}
            throw error;
        }
        audit.record(new AuditEvent(1,java.time.Instant.now(),req.getUserPrincipal().getName(),null,resource,"action",null));
        res.setStatus(204);
    }
    @PostMapping("/api/{resource}/actions/{callback}/bulk")
    public void bulk(HttpServletRequest req,HttpServletResponse res,@PathVariable String resource,@PathVariable String callback)throws Exception{
        String role=authorize(req,res);if(role==null)return;
        var model=config.path("models").path(resource);
        if(!visible(model,role)||!permitted(model,"update",role)){res.setStatus(403);return;}
        byte[] raw=req.getInputStream().readNBytes(2097153);
        if(raw.length>2097152){res.setStatus(413);return;}
        JsonNode body;try{body=mapper.readTree(raw);}catch(IOException e){res.setStatus(400);return;}
        JsonNode idsNode=body==null?null:body.path("ids");
        if(idsNode==null||!idsNode.isArray()||idsNode.isEmpty()||idsNode.size()>1000){res.setStatus(400);return;}
        var ids=new ArrayList<String>();var unique=new HashSet<String>();
        for(JsonNode node:idsNode){
            if(!node.isTextual()||node.asText().isBlank()||node.asText().length()>512||!unique.add(node.asText())){res.setStatus(400);return;}
            ids.add(node.asText());
        }
        var action=actions(resource,role).get(callback);
        if(action==null){res.setStatus(403);return;}
        if(action.scope().equals("resource")){res.setStatus(403);return;}
        req.setAttribute("panelkit.action.payload",body.path("payload"));
        if(action.transaction()==null){res.setStatus(501);return;}
        for(String id:ids)if(action.authorize()!=null&&!action.authorize().allowed(req,id)){res.setStatus(403);return;}
        boolean[] handled={false};
        ActionWork execute=()->{
            for(String id:ids)try{
                if(action.before()!=null)action.before().run(req,id);
                action.run().run(req,id);
                if(action.after()!=null)action.after().run(req,id);
            }catch(Exception error){
                handled[0]=true;
                if(action.onError()!=null)try{action.onError().run(req,id,error);}catch(Exception hookError){error.addSuppressed(hookError);}
                throw error;
            }
        };
        try{action.transaction().run(req,List.copyOf(ids),execute);}
        catch(Exception error){
            if(!handled[0]&&action.onError()!=null)try{action.onError().run(req,null,error);}catch(Exception hookError){error.addSuppressed(hookError);}
            throw error;
        }
        for(String id:ids)audit.record(new AuditEvent(1,java.time.Instant.now(),req.getUserPrincipal().getName(),null,resource,"action",id));
        res.setStatus(204);
    }
}
