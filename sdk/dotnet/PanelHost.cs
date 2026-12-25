using System;
using System.IO;
using System.Linq;
using System.Text;
using System.Text.Json;
using System.Text.Json.Nodes;
using System.Collections.Generic;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Routing;

namespace PanelKit;

public sealed record BackendAction(string Resource, string Key, string Label,
    Func<HttpContext,string,Task> Run, bool Editors=false);

public sealed class PanelHost {
    private readonly string origin;
    private readonly JsonObject config;
    private readonly Func<HttpContext,string,JsonElement?,Task<object>> handle;
    private readonly Dictionary<string,BackendAction[]> plugins=new();
    private readonly object gate=new();
    private readonly string template;
    public PanelHost(Panel panel,string origin,Func<HttpContext,string,JsonElement?,Task<object>> handle){
        var uri=new Uri(origin);
        if(uri.Scheme!="https"||uri.GetLeftPart(UriPartial.Authority)!=origin||uri.UserInfo!="")
            throw new ArgumentException("Expected a canonical HTTPS origin");
        this.origin=origin;
        this.handle=handle??throw new ArgumentNullException(nameof(handle));
        config=JsonNode.Parse(panel.Json()).AsObject();
        using var reader=new StreamReader(typeof(PanelHost).Assembly.GetManifestResourceStream("PanelKit.html"));
        template=reader.ReadToEnd();
    }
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
            if(!valid(name)||actions.Any(a=>!valid(a.Key)||a.Run==null||config["models"][a.Resource]==null||!ids.Add(a.Resource+"/"+a.Key)))
                throw new ArgumentException("Invalid plugin");
            plugins.Add(name,actions.ToArray());
        }
    }
    public bool Remove(string name){lock(gate)return plugins.Remove(name);}
    private Dictionary<string,BackendAction> Actions(string name,string role){
        lock(gate)return plugins.SelectMany(p=>p.Value.Where(a=>a.Resource==name&&(role=="admin"||role=="editor"&&a.Editors))
            .Select(a=>(Key:p.Key+"_"+a.Key,Value:a))).ToDictionary(p=>p.Key,p=>p.Value);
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
        var resource=req.RouteValues["resource"]?.ToString();
        if(resource==null){
            var page=config.DeepClone();
            page["native"]=true;page["account"]=Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(ctx.User.FindFirstValue(ClaimTypes.NameIdentifier)??ctx.User.Identity.Name)));page["role"]=role;
            var models=page["models"].AsObject();
            var resources=page["resources"].AsArray();
            foreach(var r in resources.ToArray()){
                var name=r["name"].ToString();var model=models[name];
                if(!visible(model)){models.Remove(name);resources.Remove(r);continue;}
                if(editable(model))foreach(var entry in Actions(name,role))
                    model["actions"].AsArray().Add(new JsonObject{["callback"]=entry.Key,["label"]=entry.Value.Label});
            }
            var nonce=Convert.ToBase64String(RandomNumberGenerator.GetBytes(18));
            res.Headers["Content-Security-Policy"]=$"default-src 'none'; script-src 'nonce-{nonce}'; style-src 'unsafe-inline'; img-src data: blob:; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'";
            res.ContentType="text/html; charset=utf-8";
            await res.WriteAsync(template.Replace("__NONCE__",nonce).Replace("__PANEL__",Convert.ToBase64String(Encoding.UTF8.GetBytes(page.ToJsonString()))));return;
        }
        var m=config["models"][resource];
        if(!visible(m)||write&&(!editable(m)||req.Method=="DELETE"&&role!="admin")){res.StatusCode=403;return;}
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
            if(!Actions(resource,role).TryGetValue(key,out var action)){res.StatusCode=403;return;}
            if(!body.Value.TryGetProperty("id",out var id)||id.ValueKind!=JsonValueKind.String||string.IsNullOrWhiteSpace(id.GetString())||id.GetString().Length>512){res.StatusCode=400;return;}
            await action.Run(ctx,id.GetString());
        }else{
            object result;try{result=await handle(ctx,resource,body);}catch(BadHttpRequestException e){res.StatusCode=e.StatusCode;return;}
            if(!write){await res.WriteAsJsonAsync(result,ctx.RequestAborted);return;}
        }
        res.StatusCode=204;
    }
}
public static class PanelEndpoints {
    public static void MapPanelKit(this IEndpointRouteBuilder endpoints,PanelHost host,string policy){
        if(string.IsNullOrWhiteSpace(policy))throw new ArgumentException("Named authorization policy required");
        var group=endpoints.MapGroup("/admin").RequireAuthorization(policy);
        group.MapGet("/",host.Dispatch);
        group.MapMethods("/api/{resource}",new[]{"GET","POST","PUT","DELETE"},host.Dispatch);
        group.MapPost("/api/{resource}/actions/{callback}",host.Dispatch);
    }
}
