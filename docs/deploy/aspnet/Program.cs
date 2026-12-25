using Microsoft.AspNetCore.Server.Kestrel.Https;
using Microsoft.EntityFrameworkCore;
using MongoDB.EntityFrameworkCore.Extensions;
using PanelKit;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Security.Cryptography.X509Certificates;
using System.Text.Json;

string Required(string name) => Environment.GetEnvironmentVariable(name) ?? throw new InvalidOperationException(name);
string Secret(string file) => Path.Combine(Required("KEY_DIR"), file);
var roles = JsonSerializer.Deserialize<Dictionary<string,string>>(File.ReadAllText(Secret("roles.json")))!;
using var issuer = new X509Certificate2(Secret("clients.pem"));
using var pem = X509Certificate2.CreateFromPemFile(Secret("server.pem"), Secret("server.key"));
using var certificate = new X509Certificate2(pem.Export(X509ContentType.Pfx));
var builder = WebApplication.CreateBuilder(args);
builder.WebHost.ConfigureKestrel(k => k.ListenAnyIP(8443, endpoint => endpoint.UseHttps(o => {
    o.ServerCertificate = certificate;
    o.ClientCertificateMode = ClientCertificateMode.RequireCertificate;
    o.ClientCertificateValidation = (leaf, _, _) => {
        using var chain = new X509Chain();
        chain.ChainPolicy.TrustMode = X509ChainTrustMode.CustomRootTrust;
        chain.ChainPolicy.CustomTrustStore.Add(issuer);
        chain.ChainPolicy.ApplicationPolicy.Add(new Oid("1.3.6.1.5.5.7.3.2"));
        // This offline private CA uses the explicit fingerprint list for revocation.
        chain.ChainPolicy.RevocationMode = X509RevocationMode.NoCheck;
        chain.ChainPolicy.DisableCertificateDownloads = true;
        return chain.Build(leaf);
    };
})));
var engine = Required("ENGINE");
var url = Required("DATABASE_URL");
builder.Services.AddDbContext<Store>(o => {
    switch (engine) {
        case "postgres": o.UseNpgsql(url); break;
        case "mysql": o.UseMySql(url, new MySqlServerVersion(new Version(8,4,0))); break;
        case "sqlserver": o.UseSqlServer(url); break;
        case "mongodb": o.UseMongoDB(url,"panelkit"); break;
        default: throw new InvalidOperationException("ENGINE");
    }
});
builder.Services.AddAuthorization(o => o.AddPolicy("staff",
    p => p.RequireAuthenticatedUser().RequireRole("viewer","editor","admin")));
var app = builder.Build();
using (var scope = app.Services.CreateScope())
{
    var db=scope.ServiceProvider.GetRequiredService<Store>();
    if (!(await db.panelkit_migrations.AsNoTracking().Where(m=>m.Id==1).Take(1).ToListAsync()).Any())
        throw new InvalidOperationException("Missing Orders migration 001");
    await db.orders.AsNoTracking().Take(1).ToListAsync();
}
app.Use(async (ctx,next) => {
    var cert = await ctx.Connection.GetClientCertificateAsync();
    var id = cert?.GetCertHashString(HashAlgorithmName.SHA256).ToLowerInvariant();
    if (id == null || cert!.NotAfter.ToUniversalTime() <= DateTime.UtcNow ||
        !roles.TryGetValue(id,out var role) || role is not ("viewer" or "editor" or "admin")) {
        ctx.Response.StatusCode = 403; return;
    }
    ctx.User = new ClaimsPrincipal(new ClaimsIdentity(new[] {
        new Claim(ClaimTypes.Name,id), new Claim(ClaimTypes.Role,role)
    }, "ClientCertificate"));
    await next();
});
app.UseAuthorization();
var panel = Panel.Make(engine).Resources(Resource.Make("Orders").Form(
    Field.Make("title").Required(), Field.Make("status").Options("Draft","Paid")));
var crud = new EntityCrud<Store>(panel).Map<Order>("Orders");
app.MapPanelKit(new PanelHost(panel, Required("ORIGIN"), (ctx,resource,body) => {
    if (ctx.Request.Method is "POST" or "PUT" &&
        (body is not JsonElement input || !input.TryGetProperty("values",out var values) ||
        values.ValueKind!=JsonValueKind.Array || values.GetArrayLength()!=2 ||
        values[0].ValueKind!=JsonValueKind.String || values[0].GetString()!.Length>160))
        throw new BadHttpRequestException("Invalid title");
    return crud.Handle(ctx,resource,body);
}), "staff");
app.Run();

public class Store(DbContextOptions<Store> options):DbContext(options) {
    public DbSet<Migration> panelkit_migrations => Set<Migration>();
    public DbSet<Order> orders => Set<Order>();
    protected override void OnModelCreating(ModelBuilder builder) {
        if(Database.IsRelational()) {
            builder.Entity<Order>().ToTable("orders");
            builder.Entity<Migration>().ToTable("panelkit_migrations").Property(m=>m.Id).HasColumnName("version_no");
        } else {
            builder.Entity<Order>().ToCollection("orders");
            builder.Entity<Migration>().ToCollection("panelkit_migrations");
        }
    }
}
public class Order {
    [System.ComponentModel.DataAnnotations.Key]
    public string id {get;set;} = Guid.NewGuid().ToString();
    public string title {get;set;} = "";
    public string status {get;set;} = "";
}

public class Migration { public int Id {get;set;} }
