using Microsoft.AspNetCore.Authentication;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;
using PanelKit;
using System.Net;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Security.Cryptography.X509Certificates;
using System.Text;
using System.Text.Encodings.Web;

var builder = WebApplication.CreateBuilder(args);
using var pem = X509Certificate2.CreateFromPemFile("cert.pem", "key.pem");
using var tls = new X509Certificate2(pem.Export(X509ContentType.Pfx), (string?)null,
    X509KeyStorageFlags.DefaultKeySet);
builder.WebHost.ConfigureKestrel(k =>
    k.Listen(IPAddress.Loopback, 8445, endpoint => endpoint.UseHttps(tls)));
builder.Services.AddDbContext<OrdersDb>(o => o.UseSqlite("Data Source=orders.db"));
var accounts = new Dictionary<string, byte[]>();
foreach (var role in new[] { "viewer", "editor", "admin" }) {
    string password = Convert.ToHexString(RandomNumberGenerator.GetBytes(24));
    accounts.Add(role, Encoding.UTF8.GetBytes(password));
    Console.WriteLine($"LOCAL LOGIN {role} {password}");
}
builder.Services.AddSingleton(accounts);
builder.Services.AddAuthentication("Basic")
    .AddScheme<AuthenticationSchemeOptions, LocalLogin>("Basic", _ => {});
builder.Services.AddAuthorization(o => o.AddPolicy("staff",
    p => p.RequireAuthenticatedUser().RequireRole("viewer", "editor", "admin")));

var app = builder.Build();
using (var scope = app.Services.CreateScope())
    scope.ServiceProvider.GetRequiredService<OrdersDb>().Database.EnsureCreated();
app.UseAuthentication();
app.UseAuthorization();
var panel = Panel.Make("sqlite").Resources(
    Resource.Make("Orders").Form(
        Field.Make("Title").Required(),
        Field.Make("Status").Options("Draft", "Paid")
    )
);
var crud = new EntityCrud<OrdersDb>(panel).Map<Order>("Orders");
var audit = new AuditFile("audit.jsonl");
crud.Audit(audit.Write);
var host = new PanelHost(panel, "https://127.0.0.1:8445", crud.Handle).Connected();
host.Install("Orders", new BackendAction("Orders", "reset", "Reset to draft", async (ctx, id) => {
    var db = ctx.RequestServices.GetRequiredService<OrdersDb>();
    if (!int.TryParse(id, out var key) || key <= 0) throw new BadHttpRequestException("Invalid order", 400);
    var order = await db.Orders.FindAsync(key);
    if (order == null) throw new BadHttpRequestException("Missing order", 404);
    order.Status = "Draft";
    await db.SaveChangesAsync(ctx.RequestAborted);
}));
app.MapPanelKit(host, "staff");
app.Run();

public class OrdersDb(DbContextOptions<OrdersDb> options) : DbContext(options) {
    public DbSet<Order> Orders => Set<Order>();
}
public class Order {
    public int Id { get; set; }
    public string Title { get; set; } = "";
    public string Status { get; set; } = "";
}

public sealed class LocalLogin(IOptionsMonitor<AuthenticationSchemeOptions> options,
    ILoggerFactory logger, UrlEncoder encoder, Dictionary<string, byte[]> accounts)
    : AuthenticationHandler<AuthenticationSchemeOptions>(options, logger, encoder) {
    protected override Task<AuthenticateResult> HandleAuthenticateAsync() {
        var auth = Request.Headers.Authorization.ToString();
        if (!auth.StartsWith("Basic ", StringComparison.OrdinalIgnoreCase))
            return Task.FromResult(AuthenticateResult.NoResult());
        try {
            var parts = Encoding.UTF8.GetString(Convert.FromBase64String(auth[6..])).Split(':', 2);
            if (parts.Length == 2 && accounts.TryGetValue(parts[0], out var stored)
                && CryptographicOperations.FixedTimeEquals(stored, Encoding.UTF8.GetBytes(parts[1]))) {
                var claims = new[] { new Claim(ClaimTypes.Name, parts[0]), new Claim(ClaimTypes.Role, parts[0]) };
                var user = new ClaimsPrincipal(new ClaimsIdentity(claims, Scheme.Name));
                return Task.FromResult(AuthenticateResult.Success(new AuthenticationTicket(user, Scheme.Name)));
            }
        } catch (FormatException) {}
        return Task.FromResult(AuthenticateResult.Fail("Invalid login"));
    }
    protected override Task HandleChallengeAsync(AuthenticationProperties properties) {
        Response.Headers.WWWAuthenticate = "Basic realm=\"Local orders\"";
        return base.HandleChallengeAsync(properties);
    }
}
