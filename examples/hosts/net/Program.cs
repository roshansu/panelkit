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
var host=new PanelHost(Panel.Make("postgres").Resources(Resource.Make("Orders").Form(Field.Make("Status"))),
 origin,(ctx,resource,body)=>Task.FromResult<object>(new[]{new{id="1",values=new[]{state}}}));
host.Install("Billing",new BackendAction("Orders","pay","Mark paid",(ctx,id)=>{
    if(id!="1"||!ctx.User.IsInRole("admin"))throw new Exception();
    state="Paid";return Task.CompletedTask;
}));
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
        var reply=await client.PostAsJsonAsync(url,new{id="1"});
        Check((int)reply.StatusCode==(role=="admin"?204:403));
    }
    Check((await client.GetStringAsync("/admin/api/Orders")).Contains("Paid"));
    var write=new{revision=0,payload="{\"events\":[]}"};
    Check((await client.PostAsJsonAsync("/admin/inbox",write)).StatusCode==HttpStatusCode.NoContent);
    Check((await client.PostAsJsonAsync("/admin/inbox",new{revision=1,write.payload})).StatusCode==HttpStatusCode.NoContent);
    Check((await client.PostAsJsonAsync("/admin/inbox",new{revision=1,write.payload})).StatusCode==HttpStatusCode.Conflict);
    Check((await client.GetStringAsync("/admin/inbox")).Contains("\"revision\":2"));
    host.Remove("Billing");
    Check((await client.PostAsJsonAsync(url,new{id="1"})).StatusCode==HttpStatusCode.Forbidden);
    Console.WriteLine("Kestrel HTTPS passed");
} finally {await app.StopAsync();}

