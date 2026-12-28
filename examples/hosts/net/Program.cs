// Local-only test of endpoint routing, authentication policies and callback removal.
using PanelKit;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using System.Security.Claims;
using System.Security.Cryptography.X509Certificates;
using System.Net;
using System.Net.Http.Json;
using System.Net.Sockets;

var builder=WebApplication.CreateBuilder(args);
builder.Logging.ClearProviders();
builder.Services.AddAuthentication("Test").AddCookie("Test",options=>{
    options.Cookie.SecurePolicy=CookieSecurePolicy.Always;
    options.Events.OnRedirectToLogin=context=>{context.Response.StatusCode=401;return Task.CompletedTask;};
});
builder.Services.AddAuthorization(options=>options.AddPolicy("Staff",p=>p.RequireAuthenticatedUser()));
using var cert=X509Certificate2.CreateFromPemFile(Environment.GetEnvironmentVariable("TEST_CERT"),Environment.GetEnvironmentVariable("TEST_KEY"));
using var certificate=new X509Certificate2(cert.Export(X509ContentType.Pfx));
using var listener=new TcpListener(IPAddress.Loopback,0);
listener.Start();int port=((IPEndPoint)listener.LocalEndpoint).Port;listener.Stop();
builder.WebHost.ConfigureKestrel(k=>k.Listen(IPAddress.Loopback,port,listen=>listen.UseHttps(certificate)));
var app=builder.Build();
app.UseAuthentication();app.UseAuthorization();
string origin="https://127.0.0.1:"+port, state="Draft";
string secret=Guid.NewGuid().ToString();
app.MapPost("/fixture/{role}",async (HttpContext c,string role)=>{
    if(c.Request.Headers["X-Fixture"]!=secret){c.Response.StatusCode=403;return;}
    await c.SignInAsync("Test",new ClaimsPrincipal(new ClaimsIdentity(new[]{new Claim(ClaimTypes.Name,"sam"),new Claim(ClaimTypes.Role,role)},"Test")));
});
var panel=Panel.Make("postgres").Resources(Resource.Make("Orders").Form(Field.Make("Status").Views(new Dictionary<string,bool>{{"list",true},{"detail",true},{"create",true},{"edit",true},{"filter",true}}).Access(new Dictionary<string,IReadOnlyCollection<string>>{
        ["read"]=new[]{"admin","editor","viewer"},["update"]=new[]{"admin"}
    }))
    .Roles("admin","editor","viewer").Permissions(new Dictionary<string,IReadOnlyCollection<string>>{
        ["read"]=new[]{"admin","editor","viewer"},["create"]=new[]{"admin","editor"},
        ["update"]=new[]{"admin","editor"},["delete"]=new[]{"admin"}
    }));
var auditEvents=new List<AuditEvent>();
var actionTrace=new List<string>();
int validationErrors=0;
int transactionCalls=0;
int resourceRuns=0;
var host=new PanelHost(panel,
 origin,(ctx,resource,body)=>Task.FromResult<object>(new[]{new{id="1",values=new[]{state}}}));
host.FieldAccess((ctx,resource,field,operation,id,values)=>Task.FromResult(
    !(field=="Status"&&operation=="read"&&ctx.User.IsInRole("viewer"))&&
    !(field=="Status"&&operation=="update"&&id=="2")&&operation!="filter"));
host.Audit((eventData,_)=>{auditEvents.Add(eventData);return Task.CompletedTask;});
host.Install("Billing",new BackendAction("Orders","pay","Mark paid",(ctx,id)=>{
    actionTrace.Add("run");
    if(id!="1"||!ctx.User.IsInRole("admin"))throw new Exception();
    state="Paid";return Task.CompletedTask;
}, Before:(ctx,id)=>{actionTrace.Add("before");return Task.CompletedTask;},
   After:(ctx,id)=>{actionTrace.Add("after");return Task.CompletedTask;},
   Authorize:(ctx,id)=>Task.FromResult(id=="1"),
   Transaction:async (ctx,ids,execute)=>{await execute();transactionCalls++;}),
   new BackendAction("Orders","fail","Validate",(ctx,id)=>Task.FromException(new BadHttpRequestException("invalid order details",400)),
     OnError:(ctx,id,error)=>{validationErrors++;return Task.CompletedTask;}),
   new BackendAction("Orders","reindex","Reindex catalogue",(ctx,id)=>{if(id!=null)throw new Exception("resource action received an ID");resourceRuns++;return Task.CompletedTask;},Scope:"resource"));
const string sqlite="Data Source=panelkit_inbox;Mode=Memory;Cache=Shared;Pooling=False";
using var anchor=new Microsoft.Data.Sqlite.SqliteConnection(sqlite);
anchor.Open();
using(var command=anchor.CreateCommand()){
    command.CommandText="CREATE TABLE _panelkit_inbox(owner_id VARCHAR(64) PRIMARY KEY,revision BIGINT NOT NULL,payload TEXT NOT NULL)";
    command.ExecuteNonQuery();
}
host.Inbox(()=>new Microsoft.Data.Sqlite.SqliteConnection(sqlite));
app.MapPanelKit(host,"Staff");
await app.StartAsync();
try {
    using var client=new HttpClient(new HttpClientHandler{AllowAutoRedirect=false,ServerCertificateCustomValidationCallback=(_,c,_,_)=>c?.Thumbprint==certificate.Thumbprint}){BaseAddress=new Uri(origin)};
    void Check(bool ok){if(!ok)throw new Exception("PanelKit assertion failed");}
    Check((await client.GetAsync("/admin/")).StatusCode==HttpStatusCode.Unauthorized);
    client.DefaultRequestHeaders.Add("X-Fixture",secret);
    client.DefaultRequestHeaders.Add("X-PanelKit","1");
    client.DefaultRequestHeaders.Add("Origin",origin);
    const string url="/admin/api/Orders/actions/Billing_pay";
    foreach(var role in new[]{"viewer","editor","admin"}){
        (await client.PostAsync("/fixture/"+role,null)).EnsureSuccessStatusCode();
        Check((await client.GetStringAsync("/admin/")).Contains("X-PanelKit"));
        var canWrite=role!="viewer";
        var read=await client.GetAsync("/admin/api/Orders");
        Check(read.StatusCode==HttpStatusCode.OK);
        if(role=="viewer")Check((await read.Content.ReadAsStringAsync()).Contains("\"values\":[\"\"]"));
        Check((await client.PostAsJsonAsync("/admin/api/Orders",new{id="1",values=new[]{"Draft"}})).StatusCode==(canWrite?HttpStatusCode.NoContent:HttpStatusCode.Forbidden));
        Check((await client.PutAsJsonAsync("/admin/api/Orders",new{id="1",values=new[]{"Paid"}})).StatusCode==(role=="admin"?HttpStatusCode.NoContent:HttpStatusCode.Forbidden));
        using var remove=new HttpRequestMessage(HttpMethod.Delete,"/admin/api/Orders"){Content=JsonContent.Create(new{id="1"})};
        Check((await client.SendAsync(remove)).StatusCode==(role=="admin"?HttpStatusCode.NoContent:HttpStatusCode.Forbidden));
        var reply=await client.PostAsJsonAsync(url,new{id="1"});
        Check((int)reply.StatusCode==(role=="admin"?204:403));
    }
    foreach(var query in new[]{"filterField=Status&filterValue=x","searchField=Status&search=x","sort=Status","search=x"})
        Check((await client.GetAsync("/admin/api/Orders?"+query)).StatusCode==HttpStatusCode.Forbidden);
    Check((await client.GetAsync("/admin/api/Orders?filter.Status=Draft")).StatusCode==HttpStatusCode.Forbidden);
    Check((await client.PostAsJsonAsync("/admin/api/Orders",new{id="1",values=Array.Empty<string>()})).StatusCode==HttpStatusCode.BadRequest);
    Check((await client.PutAsJsonAsync("/admin/api/Orders",new{id="2",values=new[]{"Denied"}})).StatusCode==HttpStatusCode.Forbidden);
    Check((await client.PostAsJsonAsync(url,new{id="2"})).StatusCode==HttpStatusCode.Forbidden);
    Check((await client.PostAsJsonAsync(url+"/bulk",new{ids=new[]{"1"}})).StatusCode==HttpStatusCode.NoContent);
    Check(transactionCalls==1);
    Check((await client.PostAsJsonAsync(url+"/bulk",new{ids=new[]{"1","2"}})).StatusCode==HttpStatusCode.Forbidden);
    Check((await client.PostAsJsonAsync("/admin/api/Orders/actions/Billing_reindex/resource",new{payload=new{source="test"}})).StatusCode==HttpStatusCode.NoContent);
    Check(resourceRuns==1);
    Check((await client.PostAsJsonAsync("/admin/api/Orders/actions/Billing_fail/bulk",new{ids=new[]{"1"}})).StatusCode==HttpStatusCode.NotImplemented);
    var failed=await client.PostAsJsonAsync("/admin/api/Orders/actions/Billing_fail",new{id="1"});
    var failedBody=await failed.Content.ReadAsStringAsync();
    Check(failed.StatusCode==HttpStatusCode.BadRequest&&!failedBody.Contains("invalid order details")&&validationErrors==1);
    Check((await client.GetStringAsync("/admin/api/Orders")).Contains("Paid"));
    Check(actionTrace.SequenceEqual(new[]{"before","run","after","before","run","after"}));
    var write=new{revision=0,payload="{\"events\":[]}"};
    Check((await client.PostAsJsonAsync("/admin/inbox",write)).StatusCode==HttpStatusCode.NoContent);
    Check((await client.PostAsJsonAsync("/admin/inbox",new{revision=1,write.payload})).StatusCode==HttpStatusCode.NoContent);
    Check((await client.PostAsJsonAsync("/admin/inbox",new{revision=1,write.payload})).StatusCode==HttpStatusCode.Conflict);
    Check((await client.GetStringAsync("/admin/inbox")).Contains("\"revision\":2"));
    host.Remove("Billing");
    Check((await client.PostAsJsonAsync(url,new{id="1"})).StatusCode==HttpStatusCode.Forbidden);
    Check((await client.PostAsJsonAsync("/admin/api/Orders/actions/Billing_reindex/resource",new{payload=new{}})).StatusCode==HttpStatusCode.Forbidden);
    Check(auditEvents.Count==3&&auditEvents.All(e=>e.Operation=="action"&&e.Actor=="sam"));
    Console.WriteLine("Kestrel HTTPS passed");
} finally {await app.StopAsync();}

