using System;
using System.Linq;
using System.Linq.Expressions;
using System.Collections.Generic;
using System.Text.Json;
using System.Text.Json.Nodes;
using System.Threading.Tasks;
using System.ComponentModel;
using System.Globalization;
using System.Threading;
using Microsoft.AspNetCore.Http;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;

namespace PanelKit;

public sealed class EntityCrud<TContext> where TContext:DbContext {
    private readonly JsonNode config;
    private readonly Func<HttpContext,string> tenant;
    private Func<AuditEvent,CancellationToken,Task> audit;
    public void Audit(Func<object,Task> sink){
        audit=(e,_)=>sink(new {actor=e.Actor,resource=e.Resource,id=e.RecordId,time=e.OccurredAt,tenant=e.Tenant,method=e.Operation switch{"create"=>"POST","update"=>"PUT",_=>"DELETE"}});
    }
    private readonly Dictionary<string,Func<HttpContext,JsonElement?,Task<object>>> mappings=new();
    public EntityCrud(Panel panel,Func<HttpContext,string> tenant=null,
        Func<AuditEvent,CancellationToken,Task> audit=null){
        config=JsonNode.Parse(panel.Json());this.tenant=tenant;
        this.audit=audit??((eventData,_)=>{Console.WriteLine(JsonSerializer.Serialize(eventData));return Task.CompletedTask;});
    }
    private static BadHttpRequestException Failure(int status=400)=>new("PanelKit operation rejected",status);
    private static object ConvertValue(Type type,string value,bool optional){
        if(string.IsNullOrWhiteSpace(value)){
            if(optional && (!type.IsValueType||Nullable.GetUnderlyingType(type)!=null))return null;
            throw Failure();
        }
        try{return TypeDescriptor.GetConverter(Nullable.GetUnderlyingType(type)??type).ConvertFromInvariantString(value);}
        catch(Exception e) when(e is FormatException or ArgumentException or NotSupportedException or OverflowException){throw Failure();}
    }
    public EntityCrud<TContext> Map<TEntity>(string resource,string tenantField=null) where TEntity:class,new(){
        var fields=config["resources"].AsArray().Single(r=>r["name"].ToString()==resource)["fields"].AsArray().Select(v=>v.ToString()).ToArray();
        if((tenant!=null)!=(tenantField!=null)||fields.Contains(tenantField)||fields.Length==0||fields.Distinct().Count()!=fields.Length)throw new ArgumentException(resource);
        var form=config["models"][resource]["form"];
        mappings.Add(resource,async (ctx,body)=>{
            var db=ctx.RequestServices.GetRequiredService<TContext>();
            var entity=db.Model.FindEntityType(typeof(TEntity))??throw new InvalidOperationException(resource);
            var key=entity.FindPrimaryKey().Properties.Single().PropertyInfo;
            var props=fields.Select(f=>entity.FindProperty(f)?.PropertyInfo??throw new InvalidOperationException(f)).ToArray();
            if(fields.Contains(key.Name)||props.Any(p=>!p.CanWrite||entity.FindProperty(p.Name).IsConcurrencyToken))throw new InvalidOperationException(resource);
            var scope=tenant?.Invoke(ctx);
            var set=db.Set<TEntity>();
            IQueryable<TEntity> query=set;
            if(tenant!=null){
                if(string.IsNullOrWhiteSpace(scope)||entity.FindProperty(tenantField)?.ClrType!=typeof(string))throw Failure(403);
                query=query.Where(x=>EF.Property<string>(x,tenantField)==scope);
            }
            var method=ctx.Request.Method;
            if(method=="GET"){
                int Read(string name,int fallback,int min,int max){
                    if(!ctx.Request.Query.ContainsKey(name))return fallback;
                    if(!int.TryParse(ctx.Request.Query[name],out var n)||n<min||n>max)throw Failure();
                    return n;
                }
                bool metadata=ctx.Request.Query["meta"]=="1";
                int offset=Read("offset",0,0,int.MaxValue),limit=Read("limit",metadata?25:0,1,100);
                if(ctx.Request.Query.TryGetValue("recordId",out var requested)){
                    if(requested.Count!=1)throw Failure();
                    var pk=ConvertValue(key.PropertyType,requested[0],false);
                    var p=Expression.Parameter(typeof(TEntity));
                    query=query.Where(Expression.Lambda<Func<TEntity,bool>>(Expression.Equal(Expression.Property(p,key),Expression.Constant(pk,key.PropertyType)),p));
                }
                string sort=ctx.Request.Query["sort"].FirstOrDefault()??key.Name;
                string order=ctx.Request.Query["order"].FirstOrDefault()??ctx.Request.Query["direction"].FirstOrDefault()??"asc";
                if(sort!=key.Name&&!fields.Contains(sort)||order is not ("asc" or "desc"))throw Failure();
                var target=ctx.Request.Query["searchField"].FirstOrDefault();
                if(target!=null&&(!fields.Contains(target)||!ctx.Request.Query.ContainsKey("search")))throw Failure();
                var legacy=ctx.Request.Query["filterField"].FirstOrDefault();
                if(legacy!=null||ctx.Request.Query.ContainsKey("filterValue")){
                    if(legacy==null||!fields.Contains(legacy)||!ctx.Request.Query.ContainsKey("filterValue"))throw Failure();
                    var prop=props[Array.IndexOf(fields,legacy)];
                    var val=ConvertValue(prop.PropertyType,ctx.Request.Query["filterValue"].ToString(),false);
                    var arg=Expression.Parameter(typeof(TEntity));
                    query=query.Where(Expression.Lambda<Func<TEntity,bool>>(Expression.Equal(Expression.Property(arg,prop),Expression.Convert(Expression.Constant(val),prop.PropertyType)),arg));
                }
                foreach(var pair in ctx.Request.Query.Where(p=>p.Key.StartsWith("filter.",StringComparison.Ordinal))){
                    var field=pair.Key[7..];if(!fields.Contains(field)||pair.Value.Count!=1)throw Failure();
                    var raw=pair.Value[0];if(raw==null||raw.Length>512)throw Failure();if(string.IsNullOrWhiteSpace(raw))continue;
                    var property=props[Array.IndexOf(fields,field)];var spec=form[field];
                    if(raw!=""&&spec["options"] is JsonArray choices&&!choices.Any(x=>x.ToString()==raw))throw Failure();
                    var value=ConvertValue(property.PropertyType,raw,spec["optional"]?.GetValue<bool>()==true);
                    var param=Expression.Parameter(typeof(TEntity));
                    var equal=Expression.Equal(Expression.Property(param,property),Expression.Convert(Expression.Constant(value),property.PropertyType));
                    query=query.Where(Expression.Lambda<Func<TEntity,bool>>(equal,param));
                }
                var search=ctx.Request.Query["search"].FirstOrDefault();
                if(search!=null){
                    if(search.Length>200)throw Failure();
                    if(!string.IsNullOrWhiteSpace(search)){
                        var param=Expression.Parameter(typeof(TEntity));Expression predicate=null;
                        foreach(var property in props.Where(p=>p.PropertyType==typeof(string)&&(target==null||target==p.Name))){
                            var contains=Expression.Call(Expression.Property(param,property),typeof(string).GetMethod(nameof(string.Contains),new[]{typeof(string)}),Expression.Constant(search.Trim()));
                            predicate=predicate==null?contains:Expression.OrElse(predicate,contains);
                        }
                        if(predicate!=null)query=query.Where(Expression.Lambda<Func<TEntity,bool>>(predicate,param));
                    }
                }
                query=query.AsNoTracking();
                long total=metadata?await query.LongCountAsync(ctx.RequestAborted):0L;
                IOrderedQueryable<TEntity> ordered=order=="asc"?query.OrderBy(x=>EF.Property<object>(x,sort)):query.OrderByDescending(x=>EF.Property<object>(x,sort));
                if(sort!=key.Name)ordered=ordered.ThenBy(x=>EF.Property<object>(x,key.Name));
                query=ordered.Skip(offset);
                if(limit>0)query=query.Take(limit);
                var rows=await query.ToListAsync(ctx.RequestAborted);
                string Display(object v)=>v switch {
                    DateOnly d=>d.ToString("yyyy-MM-dd"),bool b=>b?"true":"false",
                    _=>Convert.ToString(v,CultureInfo.InvariantCulture)??""
                };
                var result=rows.Select(x=>new {id=Display(key.GetValue(x)),values=props.Select(p=>Display(p.GetValue(x))).ToArray()}).ToArray();
                return metadata?(object)new {rows=result,total,offset,limit}:result;
            }
            if(!body.HasValue||method is not ("POST" or "PUT" or "DELETE"))throw Failure();
            var b=body.Value;
            TEntity item;
            if(method=="POST")item=new TEntity();
            else{
                if(!b.TryGetProperty("id",out var id)||id.ValueKind!=JsonValueKind.String)throw Failure();
                var value=ConvertValue(key.PropertyType,id.GetString(),false);
                var param=Expression.Parameter(typeof(TEntity));
                var eq=Expression.Equal(Expression.Property(param,key),Expression.Constant(value,key.PropertyType));
                item=await query.SingleOrDefaultAsync(Expression.Lambda<Func<TEntity,bool>>(eq,param),ctx.RequestAborted)??throw Failure(404);
            }
            if(method=="DELETE")set.Remove(item);
            else{
                if(!b.TryGetProperty("values",out var values)||values.ValueKind!=JsonValueKind.Array||values.GetArrayLength()!=fields.Length)throw Failure();
                var converted=new object[fields.Length];
                for(int i=0;i<fields.Length;i++){
                    if(values[i].ValueKind!=JsonValueKind.String)throw Failure();
                    var value=values[i].GetString();
                    var spec=form[fields[i]];
                    if(value!=""&&spec["options"] is JsonArray list&&!list.Any(x=>x.ToString()==value))throw Failure();
                    converted[i]=ConvertValue(props[i].PropertyType,value,spec["optional"]?.GetValue<bool>()==true);
                }
                for(int i=0;i<fields.Length;i++)props[i].SetValue(item,converted[i]);
                if(method=="POST"){
                    if(tenant!=null)db.Entry(item).Property(tenantField).CurrentValue=scope;
                    set.Add(item);
                }
            }
            await db.SaveChangesAsync(ctx.RequestAborted);
            await audit(new AuditEvent(1,DateTimeOffset.UtcNow,
                ctx.User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value??ctx.User.Identity?.Name??"",
                scope,resource,method=="POST"?"create":method=="PUT"?"update":"delete",
                Convert.ToString(key.GetValue(item),CultureInfo.InvariantCulture)??""),ctx.RequestAborted);
            return null;
        });
        return this;
    }
    public Task<object> Handle(HttpContext ctx,string resource,JsonElement? body){
        if(!mappings.TryGetValue(resource,out var run))throw Failure(403);
        return run(ctx,body);
    }
}
