using PanelKit;
using Microsoft.AspNetCore.Http;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using System.Text.Json;
using System.Security.Claims;
var services=new ServiceCollection().AddDbContext<Store>(o=>o.UseSqlite("Data Source=:memory:")).BuildServiceProvider();
using var scope=services.CreateScope();
var db=scope.ServiceProvider.GetRequiredService<Store>();
db.Database.OpenConnection();db.Database.EnsureCreated();
var panel=Panel.Make("postgres").Resources(Resource.Make("Orders").Form(Field.Make("Title"),Field.Make("Quantity","number")));
var crud=new EntityCrud<Store>(panel,c=>c.Items["tenant"] as string).Map<Order>("Orders","Tenant");
var ctx=new DefaultHttpContext{RequestServices=scope.ServiceProvider,User=new ClaimsPrincipal(new ClaimsIdentity(new[]{new Claim(ClaimTypes.Name,"sam")},"test"))};
async Task<JsonElement> Call(string method,string tenant,object body=null){
 ctx.Request.Method=method;ctx.Items["tenant"]=tenant;
 return JsonSerializer.SerializeToElement(await crud.Handle(ctx,"Orders",JsonSerializer.SerializeToElement(body)));
}
await Call("POST","A",new{values=new[]{"Desk","3"}});
var item=(await Call("GET","A"))[0];
if((await Call("GET","B")).GetArrayLength()!=0)throw new Exception();
foreach(var verb in new[]{"PUT","DELETE"}){
 try{await Call(verb,"B",item);throw new Exception();}
 catch(BadHttpRequestException e) when(e.StatusCode==404){}
}
await Call("PUT","A",new{id=item.GetProperty("id"),values=new[]{"Chair","4"}});
if((await Call("GET","A"))[0].GetProperty("values")[0].GetString()!="Chair")throw new Exception();
await Call("DELETE","A",item);
if((await Call("GET","A")).GetArrayLength()!=0)throw new Exception();
Console.WriteLine("EF Core CRUD and tenant checks passed");
class Store(DbContextOptions<Store> options):DbContext(options){ public DbSet<Order> Orders=>Set<Order>();}
class Order{public int Id{get;set;} public string Tenant{get;set;} public string Title{get;set;} public int Quantity{get;set;}}
