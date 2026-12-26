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

@RestController
@RequestMapping("/admin")
public final class PanelController {
    @FunctionalInterface public interface Data {
        Object handle(HttpServletRequest request,String resource,JsonNode body) throws Exception;
    }
    @FunctionalInterface public interface Callback {
        void run(HttpServletRequest request,String id) throws Exception;
    }
    public record Action(String resource,String key,String label,boolean editors,Callback run) {}
    private final Map<String,List<Action>> plugins=new LinkedHashMap<>();
    private final ObjectNode config;
    private final ObjectMapper mapper=new ObjectMapper();
    private final String origin,template;
    private final Data data;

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
    private boolean connected;
    public PanelController connected(){connected=true; return this;}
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
        for(Action a:actions)if(!config.path("models").has(a.resource())||a.run()==null||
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
            if(!visible(model,role))continue;
            resources.add(r);models.set(name,model);
            if(editable(model,role))actions(name,role).forEach((key,a)->
                ((ArrayNode)model.get("actions")).addObject().put("callback",key).put("label",a.label()));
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
        res.getWriter().write(template.replace("__NONCE__",nonce).replace("__PANEL__",Base64.getEncoder().encodeToString(mapper.writeValueAsBytes(page))));
    }
    @RequestMapping(value={"/api/{resource}","/api/{resource}/actions/{callback}"},method={RequestMethod.GET,RequestMethod.POST,RequestMethod.PUT,RequestMethod.DELETE})
    public void api(HttpServletRequest req,HttpServletResponse res,@PathVariable String resource,@PathVariable(required=false) String callback)throws Exception{
        String role=authorize(req,res);if(role==null)return;
        var m=config.path("models").path(resource);
        String method=req.getMethod();
        boolean write=!"GET".equals(method);
        if(!visible(m,role)||write&&(!editable(m,role)||"DELETE".equals(method)&&!"admin".equals(role))||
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
            if(action==null){res.setStatus(403);return;}
            String id=body.path("id").textValue();
            if(id==null||id.isBlank()||id.length()>512){res.setStatus(400);return;}
            action.run().run(req,id);
        }else{
            Object result=data.handle(req,resource,body);
            if(!write){res.setContentType("application/json");mapper.writeValue(res.getOutputStream(),result);return;}
        }
        res.setStatus(204);
    }
}
