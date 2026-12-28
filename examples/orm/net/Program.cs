using PanelKit;
using Microsoft.AspNetCore.Http;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using System.Text.Json;
using System.Security.Claims;
using MongoDB.EntityFrameworkCore.Extensions;
var engine=Environment.GetEnvironmentVariable("MATRIX_ENGINE")??"sqlite";
var connection=Environment.GetEnvironmentVariable("MATRIX_EF");
var services=new ServiceCollection().AddDbContext<Store>(o=>{
 switch(engine){
 case "postgres": o.UseNpgsql(connection);break;
 case "mysql": o.UseMySql(connection,ServerVersion.AutoDetect(connection));break;
 case "sqlserver": o.UseSqlServer(connection);break;
 case "mongodb": o.UseMongoDB(connection,"ef_test");break;
 case "sqlite": o.UseSqlite("Data Source=:memory:");break;
 default:throw new ArgumentException(engine);
 }
}).BuildServiceProvider();
using var scope=services.CreateScope();
var db=scope.ServiceProvider.GetRequiredService<Store>();
if(engine=="sqlite")db.Database.OpenConnection();
if(engine!="mongodb")db.Database.EnsureCreated();
foreach(var kind in Enum.GetValues<Relation.Kind>()){
    var pair=new Relation(JsonSerializer.Serialize(new[]{"tenant",kind.ToString()}),"c");
    pair.Validate(kind,Relation.Operation.Attach,Array.Empty<Relation>(),true,true);
    var edge=new Edge{Parent=pair.Parent,Child=pair.Child};
    var links=new EntityLinks<Edge>(db,"Parent","Child",p=>edge,(p,op)=>true,p=>p==pair,id=>throw new Exception());
    pair.Apply(kind,Relation.Operation.Attach,links);
    await db.SaveChangesAsync();
    db.ChangeTracker.Clear();
    var saved=await db.Set<Edge>().SingleAsync();
    pair.Validate(kind,Relation.Operation.Detach,new[]{new Relation(saved.Parent,saved.Child)},true,true);
    if(engine!="mongodb"){
        await using var tx=await db.Database.BeginTransactionAsync();
        db.Remove(saved);
        await db.SaveChangesAsync();
        await tx.RollbackAsync();
        db.ChangeTracker.Clear();
    }
    pair.Apply(kind,Relation.Operation.Detach,links);
    await db.SaveChangesAsync();
    if(await db.Set<Edge>().AnyAsync())throw new Exception("Detach failed");
}
var panel=Panel.Make("postgres").Resources(Resource.Make("Orders").Form(Field.Make("Title"),Field.Make("Quantity","number")));
var audit=new List<AuditEvent>();
var crud=new EntityCrud<Store>(panel,c=>c.Items["tenant"] as string,async (eventData,ct)=>{
    audit.Add(eventData);
    db.PanelKitAuditEvents.Add(new AuditEventRow{Version=eventData.Version,OccurredAt=eventData.OccurredAt,
        Actor=eventData.Actor,Tenant=eventData.Tenant,Resource=eventData.Resource,
        Operation=eventData.Operation,RecordId=eventData.RecordId});
    await db.SaveChangesAsync(ct);
}).Map<Order>("Orders","Tenant");
var ctx=new DefaultHttpContext{RequestServices=scope.ServiceProvider,User=new ClaimsPrincipal(new ClaimsIdentity(new[]{new Claim(ClaimTypes.Name,"sam")},"test"))};
async Task<JsonElement> Call(string method,string tenant,object body=null){
 ctx.Request.Method=method;ctx.Items["tenant"]=tenant;
 return JsonSerializer.SerializeToElement(await crud.Handle(ctx,"Orders",JsonSerializer.SerializeToElement(body)));
}
await Call("POST","A",new{values=new[]{"Desk","3"}});
var item=(await Call("GET","A"))[0];
ctx.Request.QueryString=QueryString.Create("recordId","missing");
if((await Call("GET","A")).GetArrayLength()!=0)throw new Exception("Record filter ignored");
ctx.Request.QueryString=QueryString.Empty;
if((await Call("GET","B")).GetArrayLength()!=0)throw new Exception();
foreach(var verb in new[]{"PUT","DELETE"}){
 try{await Call(verb,"B",item);throw new Exception();}
 catch(BadHttpRequestException e) when(e.StatusCode==404){}
}
await Call("PUT","A",new{id=item.GetProperty("id"),values=new[]{"Chair","4"}});
if((await Call("GET","A"))[0].GetProperty("values")[0].GetString()!="Chair")throw new Exception();
ctx.Request.QueryString=QueryString.Create(new Dictionary<string,string>{
    ["meta"]="1",["offset"]="0",["limit"]="10",["sort"]="Quantity",["order"]="desc",
    ["search"]="hair",["filter.Title"]="Chair"
});
var page=JsonSerializer.SerializeToElement(await crud.Handle(ctx,"Orders",null));
if(page.GetProperty("total").GetInt64()!=1||page.GetProperty("rows")[0].GetProperty("values")[0].GetString()!="Chair")throw new Exception("Server query contract failed");
ctx.Request.QueryString=QueryString.Empty;
await Call("DELETE","A",item);
if((await Call("GET","A")).GetArrayLength()!=0)throw new Exception();
if(audit.Select(e=>e.Operation).SequenceEqual(new[]{"create","update","delete"})==false||audit[0].Actor!="sam"||audit[0].Tenant!="A")throw new Exception("Audit hook contract failed");
var stored=await db.PanelKitAuditEvents.OrderBy(e=>e.Id).ToListAsync();
if(stored.Count!=3||stored[0].Actor!="sam"||stored[0].Tenant!="A")throw new Exception("Durable audit storage failed");
Console.WriteLine("EF Core CRUD and tenant checks passed");
class Edge {public string Id{get;set;}=Guid.NewGuid().ToString(); public string Parent{get;set;} public string Child{get;set;}}
class Store(DbContextOptions<Store> options):DbContext(options){ public DbSet<Edge> Edges=>Set<Edge>(); public DbSet<Order> Orders=>Set<Order>(); public DbSet<AuditEventRow> PanelKitAuditEvents=>Set<AuditEventRow>();}
class Order{public string Id{get;set;}=Guid.NewGuid().ToString(); public string Tenant{get;set;} public string Title{get;set;} public int Quantity{get;set;}}
class AuditEventRow{public string Id{get;set;}=Guid.NewGuid().ToString();public int Version{get;set;}public DateTimeOffset OccurredAt{get;set;}public string Actor{get;set;}public string Tenant{get;set;}public string Resource{get;set;}public string Operation{get;set;}public string RecordId{get;set;}}
