using System;
using System.Linq;
using System.Linq.Expressions;
using System.Collections.Generic;
using System.Text.Json;
using System.Text.Json.Nodes;
using System.Threading.Tasks;
using System.ComponentModel;
using System.Globalization;
using Microsoft.AspNetCore.Http;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;

namespace PanelKit;

public sealed class EntityCrud<TContext> where TContext:DbContext {
    private Func<object,Task> auditSink;
    public EntityCrud<TContext> Audit(Func<object,Task> sink){auditSink=sink??throw new ArgumentNullException(nameof(sink));return this;}
    private readonly JsonNode config;
    private readonly Func<HttpContext,string> tenant;
    private readonly Dictionary<string,Func<HttpContext,JsonElement?,Task<object>>> mappings=new();
    public EntityCrud(Panel panel,Func<HttpContext,string> tenant=null){
        config=JsonNode.Parse(panel.Json());this.tenant=tenant;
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
                string Param(string name){
                    if(!ctx.Request.Query.TryGetValue(name,out var values))return null;
                    if(values.Count!=1||string.IsNullOrEmpty(values[0])||values[0].Length>256)throw Failure();
                    return values[0];
                }
                var sort=Param("sort")??key.Name;var direction=Param("direction")??"asc";
                if(sort!=key.Name&&!fields.Contains(sort)||direction is not ("asc" or "desc"))throw Failure();
                foreach(var pair in new[]{("searchField","search"),("filterField","filterValue")}){
                    var field=Param(pair.Item1);var value=Param(pair.Item2);
                    if((field==null)!=(value==null))throw Failure();
                    if(field!=null){
                        if(!fields.Contains(field))throw Failure();
                        var property=props.Single(p=>p.Name==field);
                        var argument=Expression.Parameter(typeof(TEntity),"row");
                        var member=Expression.Property(argument,property);
                        Expression condition;
                        if(pair.Item1=="searchField"){
                            if(property.PropertyType!=typeof(string))throw Failure();
                            condition=Expression.AndAlso(Expression.NotEqual(member,Expression.Constant(null,typeof(string))),
                                Expression.Call(member,typeof(string).GetMethod("Contains",new[]{typeof(string)}),Expression.Constant(value)));
                        }else condition=Expression.Equal(member,Expression.Convert(Expression.Constant(ConvertValue(property.PropertyType,value,false)),property.PropertyType));
                        query=query.Where(Expression.Lambda<Func<TEntity,bool>>(condition,argument));
                    }
                }
                var ordered=direction=="desc"?query.AsNoTracking().OrderByDescending(x=>EF.Property<object>(x,sort)):
                    query.AsNoTracking().OrderBy(x=>EF.Property<object>(x,sort));
                query=(sort==key.Name?ordered:ordered.ThenBy(x=>EF.Property<object>(x,key.Name))).Skip(Read("offset",0,0,int.MaxValue));
                int limit=Read("limit",0,1,100);
                if(limit>0)query=query.Take(limit);
                var rows=await query.ToListAsync(ctx.RequestAborted);
                string Display(object v)=>v switch {
                    DateOnly d=>d.ToString("yyyy-MM-dd"),bool b=>b?"true":"false",
                    _=>Convert.ToString(v,CultureInfo.InvariantCulture)??""
                };
                return rows.Select(x=>new {id=Display(key.GetValue(x)),values=props.Select(p=>Display(p.GetValue(x))).ToArray()}).ToArray();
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
            var auditEvent=new{time=DateTimeOffset.UtcNow,actor=ctx.User.Identity?.Name,tenant=scope,resource,method,id=key.GetValue(item)};
            if(auditSink!=null)await auditSink(auditEvent);else Console.WriteLine(JsonSerializer.Serialize(auditEvent));
            return null;
        });
        return this;
    }
    public Task<object> Handle(HttpContext ctx,string resource,JsonElement? body){
        if(!mappings.TryGetValue(resource,out var run))throw Failure(403);
        return run(ctx,body);
    }
}
