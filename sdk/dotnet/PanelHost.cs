using System;
using System.IO;
using System.Linq;
using System.Text;
using System.Text.Json;
using System.Text.Json.Nodes;
using System.Collections.Generic;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Routing;

namespace PanelKit;

public sealed record BackendAction(string Resource, string Key, string Label,
    Func<HttpContext,string,Task> Run, bool Editors=false,
    Func<HttpContext,string,Task> Before=null, Func<HttpContext,string,Task> After=null,
    Func<HttpContext,string,Task<bool>> Authorize=null,
    Func<HttpContext,string,Exception,Task> OnError=null,
    Func<HttpContext,string[],Func<Task>,Task> Transaction=null,
    string Scope="record");

public sealed class PanelHost {
    private readonly string origin;
    private readonly JsonObject config;
    private readonly Func<HttpContext,string,JsonElement?,Task<object>> handle;
    private readonly Dictionary<string,BackendAction[]> plugins=new();
    private readonly object gate=new();
    private readonly string template;
    private Func<AuditEvent,CancellationToken,Task> audit;
    private Func<HttpContext,string,string,string,string,JsonElement?,Task<bool>> fieldAccess = (_,_,_,_,_,_) => Task.FromResult(true);
    public PanelHost(Panel panel,string origin,Func<HttpContext,string,JsonElement?,Task<object>> handle){
        var uri=new Uri(origin);
        if(uri.Scheme!="https"||uri.GetLeftPart(UriPartial.Authority)!=origin||uri.UserInfo!="")
            throw new ArgumentException("Expected a canonical HTTPS origin");
        this.origin=origin;
        this.handle=handle??throw new ArgumentNullException(nameof(handle));
        config=JsonNode.Parse(panel.Json()).AsObject();
        audit=(eventData,_)=>{Console.WriteLine(JsonSerializer.Serialize(eventData));return Task.CompletedTask;};
        using var reader=new StreamReader(typeof(PanelHost).Assembly.GetManifestResourceStream("PanelKit.html"));
        template=reader.ReadToEnd();
    }
    private string extensionScript="";
    public PanelHost ExtensionScript(string path){
        if(path.StartsWith("//")||!System.Text.RegularExpressions.Regex.IsMatch(path,@"^/[a-zA-Z0-9_/-]+[.]js\z"))throw new ArgumentException();
        extensionScript=path;return this;
    }
    private bool connected;
    public PanelHost Connected(){connected=true; return this;}
    public PanelHost Audit(Func<AuditEvent,CancellationToken,Task> sink){audit=sink??throw new ArgumentNullException(nameof(sink));return this;}
    public PanelHost FieldAccess(Func<HttpContext,string,string,string,string,JsonElement?,Task<bool>> policy){fieldAccess=policy??throw new ArgumentNullException(nameof(policy));return this;}
    public PanelHost Layout(string json){
        var models=JsonNode.Parse(json)["models"];
        foreach(var (name,m) in config["models"].AsObject()){
            var layout=models?[name];
            if(layout==null)continue;
            foreach(var key in new[]{"order","widgets","designed","packs"})
                if(layout[key]!=null)m[key]=layout[key].DeepClone();
            foreach(var (field,spec) in m["form"].AsObject())
                foreach(var key in new[]{"label","step"})
                    if(layout["form"]?[field]?[key]!=null)spec[key]=layout["form"][field][key].GetValue<string>();
        }
        return this;
    }
    public void Install(string name,params BackendAction[] actions){
        lock(gate){
            var ids=new HashSet<string>();
            bool valid(string key)=>System.Text.RegularExpressions.Regex.IsMatch(key,@"^[A-Za-z][A-Za-z0-9]{0,47}\z");
            if(!valid(name)||actions.Any(a=>!valid(a.Key)||a.Run==null||config["models"][a.Resource]==null||!new[]{"record","resource"}.Contains(a.Scope)||!ids.Add(a.Resource+"/"+a.Key)))
                throw new ArgumentException("Invalid plugin");
            plugins.Add(name,actions.ToArray());
        }
    }
    public bool Remove(string name){lock(gate)return plugins.Remove(name);}
    private Dictionary<string,BackendAction> Actions(string name,string role){
        lock(gate)return plugins.SelectMany(p=>p.Value.Where(a=>a.Resource==name&&(role=="admin"||role=="editor"&&a.Editors))
            .Select(a=>(Key:p.Key+"_"+a.Key,Value:a))).ToDictionary(p=>p.Key,p=>p.Value);
    }
    private Func<System.Data.Common.DbConnection> inboxSource;
    public PanelHost Inbox(Func<System.Data.Common.DbConnection> source){
        inboxSource=source??throw new ArgumentNullException(nameof(source));
        return this;
    }
    private async Task InboxRequest(HttpContext ctx){
        var res=ctx.Response;
        if(inboxSource==null){res.StatusCode=404;return;}
        var owner=Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(
            ctx.User.FindFirstValue(ClaimTypes.NameIdentifier)??ctx.User.Identity.Name))).ToLowerInvariant();
        await using var db=inboxSource();
        await db.OpenAsync(ctx.RequestAborted);
        await using var cmd=db.CreateCommand();
        void Param(string name,object value){
            var p=cmd.CreateParameter();p.ParameterName=name;p.Value=value;cmd.Parameters.Add(p);
        }
        Param("@owner",owner);
        if(ctx.Request.Method=="GET"){
            cmd.CommandText="SELECT revision,payload FROM _panelkit_inbox WHERE owner_id=@owner";
            await using var reader=await cmd.ExecuteReaderAsync();
            bool found=await reader.ReadAsync();
            await res.WriteAsJsonAsync(new {revision=found?reader.GetInt64(0):0,payload=found?reader.GetString(1):null});
            return;
        }
        using var data=new MemoryStream();
        var buffer=new byte[8192];
        int count;
        while((count=await ctx.Request.Body.ReadAsync(buffer))>0){
            if(data.Length+count>1048576){res.StatusCode=413;return;}
            data.Write(buffer,0,count);
        }
        long rev;
        try{
            using var doc=JsonDocument.Parse(data.ToArray());
            var obj=doc.RootElement;
            if(obj.ValueKind!=JsonValueKind.Object||!obj.TryGetProperty("revision",out var number)||
                number.ValueKind!=JsonValueKind.Number||!number.TryGetInt64(out rev)||rev<0||
                !obj.TryGetProperty("payload",out var payload)||payload.ValueKind!=JsonValueKind.String||
                JsonNode.Parse(payload.GetString()) is not JsonObject content||
                content["events"] is not JsonArray events||events.Count>200){res.StatusCode=400;return;}
            Param("@payload",payload.GetString());
        }catch(JsonException){res.StatusCode=400;return;}
        cmd.CommandText=rev==0?"INSERT INTO _panelkit_inbox(owner_id,payload,revision) VALUES(@owner,@payload,1)":
            "UPDATE _panelkit_inbox SET payload=@payload,revision=revision+1 WHERE owner_id=@owner AND revision=@rev";
        if(rev!=0)Param("@rev",rev);
        try{res.StatusCode=await cmd.ExecuteNonQueryAsync()==1?204:409;}
        catch(System.Data.Common.DbException ex) when(rev==0&&ex.SqlState?.StartsWith("23")==true){res.StatusCode=409;}
    }
    internal async Task Dispatch(HttpContext ctx){
        var req=ctx.Request;var res=ctx.Response;
        res.Headers["Cache-Control"]="no-store";
        res.Headers["X-Frame-Options"]="DENY";
        res.Headers["X-Content-Type-Options"]="nosniff";
        res.Headers["Referrer-Policy"]="no-referrer";
        var write=req.Method!="GET";
        if(!req.IsHttps||"https://"+req.Host.Value!=origin||
            (write||req.Headers.ContainsKey("Origin"))&&req.Headers.Origin.ToString()!=origin||
            write&&(req.Headers["X-PanelKit"].ToString()!="1"||!req.HasJsonContentType())){
            res.StatusCode=403;return;
        }
        var role=new[]{"admin","editor","viewer"}.FirstOrDefault(ctx.User.IsInRole);
        if(ctx.User.Identity?.IsAuthenticated!=true||string.IsNullOrWhiteSpace(ctx.User.FindFirstValue(ClaimTypes.NameIdentifier)??ctx.User.Identity.Name)){
            res.StatusCode=401;return;
        }
        if(role==null){res.StatusCode=403;return;}
        bool visible(JsonNode m)=>m!=null&&(m["roles"] is not JsonArray roles||roles.Count==0||roles.Any(v=>v.ToString()==role));
        bool editable(JsonNode m)=>role!="viewer"&&(m["key"]==null||(m["writable"]?.GetValue<bool>()==true&&config["database"].ToString()!="mongodb"));
        bool permitted(JsonNode m,string operation){
            if(m?["permissions"]?[operation] is JsonArray allowed)return allowed.Any(v=>v?.ToString()==role);
            if(operation=="read")return visible(m);
            if(operation=="delete")return role=="admin"&&editable(m);
            return editable(m);
        }
        async Task<bool> FieldAllowed(string name,string field,string operation,string recordId,JsonElement? values){
            var roles=config["models"]?[name]?["form"]?[field]?["access"]?[operation] as JsonArray;
            if(roles!=null&&!roles.Any(item=>item?.ToString()==role))return false;
            return await fieldAccess(ctx,name,field,operation,recordId,values);
        }
        if(req.Path.Value?.TrimEnd('/').Equals("/admin/inbox",StringComparison.OrdinalIgnoreCase)==true){
            await InboxRequest(ctx);return;
        }
        var resource=req.RouteValues["resource"]?.ToString();
        if(resource==null){
            var page=config.DeepClone();
            page["disableExecutables"]=Environment.GetEnvironmentVariable("PANELKIT_DISABLE_EXECUTABLES")=="1";page["native"]=true;page["inboxDB"]=inboxSource!=null;page["account"]=Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(ctx.User.FindFirstValue(ClaimTypes.NameIdentifier)??ctx.User.Identity.Name)));page["role"]=role;
            var models=page["models"].AsObject();
            var resources=page["resources"].AsArray();
            foreach(var r in resources.ToArray()){
                var name=r["name"].ToString();var model=models[name];
                if(!visible(model)||!permitted(model,"read")){models.Remove(name);resources.Remove(r);continue;}
                model["resourceActions"]=new JsonArray();
                if(permitted(model,"update"))foreach(var entry in Actions(name,role)){
                    var item=new JsonObject{["callback"]=entry.Key,["label"]=entry.Value.Label};
                    if(entry.Value.Scope=="resource")model["resourceActions"].AsArray().Add(item);
                    else model["actions"].AsArray().Add(item);
                }
                else model["actions"]!.AsArray().Clear();
            }
            if(connected){
                res.ContentType="text/html; charset=utf-8";
                res.Headers["Content-Security-Policy"]="frame-ancestors 'none'; base-uri 'none'";
                await res.WriteAsync(Ui.Template.Replace("__PK_NODES__",Convert.ToBase64String(Encoding.UTF8.GetBytes(page.ToJsonString()))));
                return;
            }
            var nonce=Convert.ToBase64String(RandomNumberGenerator.GetBytes(18));
            res.Headers["Content-Security-Policy"]=$"default-src 'none'; worker-src blob:; script-src 'wasm-unsafe-eval' 'nonce-{nonce}'; style-src 'unsafe-inline'; img-src data: blob:; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'";
            res.ContentType="text/html; charset=utf-8";
            await res.WriteAsync(template.Replace("<!--PK_APP-->",extensionScript==""?"":"<script nonce='"+nonce+"' src='"+extensionScript+"'></script>").Replace("__NONCE__",nonce).Replace("__PANEL__",Convert.ToBase64String(Encoding.UTF8.GetBytes(page.ToJsonString()))));return;
        }
        var m=config["models"][resource];
        var operation=(req.RouteValues["callback"] is string)?"update":req.Method switch{"GET"=>"read","POST"=>"create","PUT"=>"update","DELETE"=>"delete",_=>""};
        if(!visible(m)||!permitted(m,operation)){res.StatusCode=403;return;}
        JsonElement? body=null;
        if(write){
            if(req.ContentLength>2097152){res.StatusCode=413;return;}
            var feature=ctx.Features.Get<Microsoft.AspNetCore.Http.Features.IHttpMaxRequestBodySizeFeature>();
            if(feature is {IsReadOnly:false})feature.MaxRequestBodySize=2097152;
            try{body=await req.ReadFromJsonAsync<JsonElement>(ctx.RequestAborted);}
            catch(JsonException){res.StatusCode=400;return;}
            if(body?.ValueKind!=JsonValueKind.Object){res.StatusCode=400;return;}
        }
        if(req.RouteValues["callback"] is string key){
            if(!Actions(resource,role).TryGetValue(key,out var action)||action.Scope!="record"){res.StatusCode=403;return;}
            var actionPayload=JsonNode.Parse(body.Value.GetRawText()).AsObject();
            actionPayload.Remove("id");
            ctx.Items["PanelKit.ActionPayload"]=JsonSerializer.SerializeToElement(actionPayload);
            if(!body.Value.TryGetProperty("id",out var id)||id.ValueKind!=JsonValueKind.String||string.IsNullOrWhiteSpace(id.GetString())||id.GetString().Length>512){res.StatusCode=400;return;}
            if(action.Authorize!=null&&!await action.Authorize(ctx,id.GetString())){res.StatusCode=403;return;}
            try{
                if(action.Before!=null)await action.Before(ctx,id.GetString());
                await action.Run(ctx,id.GetString());
                if(action.After!=null)await action.After(ctx,id.GetString());
            }catch(Exception e){
                if(action.OnError!=null)try{await action.OnError(ctx,id.GetString(),e);}catch{}
                if(e is BadHttpRequestException bad){res.StatusCode=bad.StatusCode;return;}
                throw;
            }
            await audit(new AuditEvent(1,DateTimeOffset.UtcNow,
                ctx.User.FindFirstValue(ClaimTypes.NameIdentifier)??ctx.User.Identity?.Name??"",
                null,resource,"action",id.GetString()),ctx.RequestAborted);
        }else{
            var resourceConfig=config["resources"].AsArray().FirstOrDefault(item=>item?["name"]?.ToString()==resource);
            var fields=resourceConfig?["fields"]?.AsArray().Select(item=>item?.ToString()??"").ToArray()??Array.Empty<string>();
            string recordId=body?.TryGetProperty("id",out var bodyId)==true?bodyId.ToString():null;
            JsonElement? values=body?.TryGetProperty("values",out var bodyValues)==true?bodyValues:null;
            var requestedFields=new HashSet<string>(StringComparer.Ordinal);
            if(req.Method=="GET"){
                foreach(var pair in req.Query)if(pair.Key.StartsWith("filter.",StringComparison.Ordinal))requestedFields.Add(pair.Key[7..]);
                foreach(var parameter in new[]{"filterField","searchField","sort"}){
                    var value=req.Query[parameter].FirstOrDefault();
                    if(value==null||(parameter=="sort"&&value=="Id"&&!fields.Contains(value)))continue;
                    if(!fields.Contains(value)){res.StatusCode=400;return;}
                    requestedFields.Add(value);
                }
                if(!string.IsNullOrWhiteSpace(req.Query["search"].FirstOrDefault())&&!req.Query.ContainsKey("searchField"))requestedFields.UnionWith(fields);
            }
            foreach(string field in requestedFields){
                if(!fields.Contains(field,StringComparer.Ordinal)||!await FieldAllowed(resource,field,"filter",null,null)){res.StatusCode=403;return;}
            }
            if(req.Method is "POST" or "PUT"){
                if(values is not {ValueKind:JsonValueKind.Array} input||input.GetArrayLength()!=fields.Length){res.StatusCode=400;return;}
                string fieldOperation=req.Method=="POST"?"create":"update";
                foreach(var field in fields)if(!await FieldAllowed(resource,field,fieldOperation,recordId,values)){res.StatusCode=403;return;}
            }
            object result;try{result=await handle(ctx,resource,body);}catch(BadHttpRequestException e){res.StatusCode=e.StatusCode;return;}
            if(!write){
                var output=JsonSerializer.SerializeToNode(result);
                var rows=output is JsonArray array?array:output?["rows"] as JsonArray;
                if(rows!=null)foreach(var row in rows){
                    var rowValues=row?["values"] as JsonArray;
                    if(rowValues==null)continue;
                    string id=row?["id"]?.ToString()??"";
                    for(int i=0;i<Math.Min(fields.Length,rowValues.Count);i++)if(!await FieldAllowed(resource,fields[i],"read",id,JsonSerializer.SerializeToElement(rowValues)))rowValues[i]="";
                }
                await res.WriteAsJsonAsync(output,ctx.RequestAborted);return;
            }
        }
        res.StatusCode=204;
    }
    internal async Task DispatchBulk(HttpContext ctx){
        var req=ctx.Request;var res=ctx.Response;
        res.Headers["Cache-Control"]="no-store";res.Headers["X-Frame-Options"]="DENY";
        res.Headers["X-Content-Type-Options"]="nosniff";res.Headers["Referrer-Policy"]="no-referrer";
        if(!req.IsHttps||"https://"+req.Host.Value!=origin||req.Headers.Origin.ToString()!=origin||
            req.Headers["X-PanelKit"].ToString()!="1"||!req.HasJsonContentType()) {res.StatusCode=403;return;}
        var role=new[]{"admin","editor","viewer"}.FirstOrDefault(ctx.User.IsInRole);
        if(ctx.User.Identity?.IsAuthenticated!=true||string.IsNullOrWhiteSpace(ctx.User.FindFirstValue(ClaimTypes.NameIdentifier)??ctx.User.Identity.Name)){res.StatusCode=401;return;}
        if(role==null){res.StatusCode=403;return;}
        var resource=req.RouteValues["resource"]?.ToString();var callback=req.RouteValues["callback"]?.ToString();
        var model=config["models"]?[resource];
        bool visible= model!=null&&(model["roles"] is not JsonArray roles||roles.Count==0||roles.Any(v=>v.ToString()==role));
        bool editable=role!="viewer"&&(model?["key"]==null||(model?["writable"]?.GetValue<bool>()==true&&config["database"].ToString()!="mongodb"));
        bool permitted= model?["permissions"]?["update"] is JsonArray allowed?allowed.Any(v=>v?.ToString()==role):editable;
        if(!visible||!permitted){res.StatusCode=403;return;}
        if(req.ContentLength>2097152){res.StatusCode=413;return;}
        JsonElement body;try{body=await req.ReadFromJsonAsync<JsonElement>(ctx.RequestAborted);}catch(JsonException){res.StatusCode=400;return;}
        if(body.ValueKind!=JsonValueKind.Object||!body.TryGetProperty("ids",out var requestedIds)||requestedIds.ValueKind!=JsonValueKind.Array||requestedIds.GetArrayLength()<1||requestedIds.GetArrayLength()>1000){res.StatusCode=400;return;}
        var ids=new List<string>();var unique=new HashSet<string>(StringComparer.Ordinal);
        foreach(var item in requestedIds.EnumerateArray()){
            if(item.ValueKind!=JsonValueKind.String||string.IsNullOrWhiteSpace(item.GetString())||item.GetString().Length>512||!unique.Add(item.GetString())){res.StatusCode=400;return;}
            ids.Add(item.GetString());
        }
        if(!Actions(resource,role).TryGetValue(callback,out var action)){res.StatusCode=403;return;}
        if(action.Scope!="record"){res.StatusCode=403;return;}
        if(action.Transaction==null){res.StatusCode=501;return;}
        if(body.TryGetProperty("payload",out var bulkPayload))ctx.Items["PanelKit.ActionPayload"]=bulkPayload;
        foreach(var id in ids)if(action.Authorize!=null&&!await action.Authorize(ctx,id)){res.StatusCode=403;return;}
        bool handled=false;
        async Task Execute(){
            foreach(var id in ids)try{
                if(action.Before!=null)await action.Before(ctx,id);
                await action.Run(ctx,id);
                if(action.After!=null)await action.After(ctx,id);
            }catch(Exception error){
                handled=true;
                if(action.OnError!=null)try{await action.OnError(ctx,id,error);}catch{}
                throw;
            }
        }
        try{await action.Transaction(ctx,ids.ToArray(),Execute);}
        catch(Exception error){
            if(!handled&&action.OnError!=null)try{await action.OnError(ctx,null,error);}catch{}
            if(error is BadHttpRequestException bad){res.StatusCode=bad.StatusCode;return;}
            throw;
        }
        foreach(var id in ids)await audit(new AuditEvent(1,DateTimeOffset.UtcNow,
            ctx.User.FindFirstValue(ClaimTypes.NameIdentifier)??ctx.User.Identity?.Name??"",null,resource,"action",id),ctx.RequestAborted);
        res.StatusCode=204;
    }
    internal async Task DispatchResourceAction(HttpContext ctx){
        var req=ctx.Request;var res=ctx.Response;
        res.Headers["Cache-Control"]="no-store";res.Headers["X-Frame-Options"]="DENY";
        res.Headers["X-Content-Type-Options"]="nosniff";res.Headers["Referrer-Policy"]="no-referrer";
        if(!req.IsHttps||"https://"+req.Host.Value!=origin||req.Headers.Origin.ToString()!=origin||
            req.Headers["X-PanelKit"].ToString()!="1"||!req.HasJsonContentType()) {res.StatusCode=403;return;}
        var role=new[]{"admin","editor","viewer"}.FirstOrDefault(ctx.User.IsInRole);
        if(ctx.User.Identity?.IsAuthenticated!=true||string.IsNullOrWhiteSpace(ctx.User.FindFirstValue(ClaimTypes.NameIdentifier)??ctx.User.Identity.Name)){res.StatusCode=401;return;}
        if(role==null){res.StatusCode=403;return;}
        var resource=req.RouteValues["resource"]?.ToString();var callback=req.RouteValues["callback"]?.ToString();
        var model=config["models"]?[resource];
        bool visible=model!=null&&(model["roles"] is not JsonArray roles||roles.Count==0||roles.Any(v=>v.ToString()==role));
        bool editable=role!="viewer"&&(model?["key"]==null||(model?["writable"]?.GetValue<bool>()==true&&config["database"].ToString()!="mongodb"));
        bool permitted=model?["permissions"]?["update"] is JsonArray allowed?allowed.Any(v=>v?.ToString()==role):editable;
        if(!visible||!permitted){res.StatusCode=403;return;}
        if(req.ContentLength>2097152){res.StatusCode=413;return;}
        JsonElement body;try{body=await req.ReadFromJsonAsync<JsonElement>(ctx.RequestAborted);}catch(JsonException){res.StatusCode=400;return;}
        if(body.ValueKind!=JsonValueKind.Object){res.StatusCode=400;return;}
        if(body.TryGetProperty("payload",out var payload))ctx.Items["PanelKit.ActionPayload"]=payload;
        if(!Actions(resource,role).TryGetValue(callback,out var action)||action.Scope!="resource"){res.StatusCode=403;return;}
        if(action.Authorize!=null&&!await action.Authorize(ctx,null)){res.StatusCode=403;return;}
        try{
            if(action.Before!=null)await action.Before(ctx,null);
            await action.Run(ctx,null);
            if(action.After!=null)await action.After(ctx,null);
        }catch(Exception error){
            if(action.OnError!=null)try{await action.OnError(ctx,null,error);}catch{}
            if(error is BadHttpRequestException bad){res.StatusCode=bad.StatusCode;return;}
            throw;
        }
        await audit(new AuditEvent(1,DateTimeOffset.UtcNow,ctx.User.FindFirstValue(ClaimTypes.NameIdentifier)??ctx.User.Identity?.Name??"",null,resource,"action",null),ctx.RequestAborted);
        res.StatusCode=204;
    }
}
public static class PanelEndpoints {
    public static void MapPanelKit(this IEndpointRouteBuilder endpoints,PanelHost host,string policy){
        if(string.IsNullOrWhiteSpace(policy))throw new ArgumentException("Named authorization policy required");
        var group=endpoints.MapGroup("/admin").RequireAuthorization(policy);
        group.MapGet("/",host.Dispatch);
        group.MapMethods("/inbox",new[]{"GET","POST"},host.Dispatch);
        group.MapMethods("/api/{resource}",new[]{"GET","POST","PUT","DELETE"},host.Dispatch);
        group.MapPost("/api/{resource}/actions/{callback}",host.Dispatch);
        group.MapPost("/api/{resource}/actions/{callback}/bulk",host.DispatchBulk);
        group.MapPost("/api/{resource}/actions/{callback}/resource",host.DispatchResourceAction);
    }
}
