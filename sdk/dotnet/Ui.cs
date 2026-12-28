using System;
using System.Collections.Generic;
using System.IO;
using System.Threading.Tasks;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using Microsoft.AspNetCore.Http;

namespace PanelKit;

/// <summary>Server-defined UI with a self-contained browser runtime.</summary>
public static class Ui
{
    internal static readonly string Template = Load();
    private static string Load()
    {
        using var reader = new StreamReader(typeof(Ui).Assembly.GetManifestResourceStream("PanelKit.UI.html"));
        return reader.ReadToEnd();
    }

    public sealed class Component
    {
        internal Component(string kind) { Kind = kind; }
        [JsonPropertyName("kind")] public string Kind { get; }
        [JsonPropertyName("props")] public Dictionary<string, object> Props { get; } = new();
        [JsonPropertyName("children")] public List<Component> Children { get; } = new();
        public Component Set(string key, object value) { Props[key] = value; return this; }
        public Component Add(params Component[] children) { Children.AddRange(children); return this; }
    }

    private sealed class PageResult(string content) : IResult
    {
        public Task ExecuteAsync(HttpContext context)
        {
            context.Response.Headers.CacheControl = "no-store";
            context.Response.Headers["X-Frame-Options"] = "SAMEORIGIN";
            return Results.Content(content, "text/html", Encoding.UTF8).ExecuteAsync(context);
        }
    }
    public static IResult Page(params Component[] nodes)
    {
        if (nodes.Length == 0) throw new ArgumentException("Provide at least one component");
        var payload = Convert.ToBase64String(JsonSerializer.SerializeToUtf8Bytes(nodes));
        return new PageResult(Template.Replace("__PK_NODES__",payload));
    }
    public static Component RelationshipManager() => new("RelationshipManager");
    public static Component Table() => new("Table");
    public static Component Pagination() => new("Pagination");
    public static Component VirtualList() => new("VirtualList");
    public static Component Avatar() => new("Avatar");
    public static Component Badge() => new("Badge");
    public static Component Dashboard() => new("Dashboard");
    public static Component Card() => new("Card");
    public static Component Widget() => new("Widget");
    public static Component StatCard() => new("StatCard");
    public static Component Chart() => new("Chart");
    public static Component DonutChart() => new("DonutChart");
    public static Component Spark() => new("Spark");
    public static Component Form() => new("Form");
    public static Component TextInput() => new("TextInput");
    public static Component TextArea() => new("TextArea");
    public static Component Select() => new("Select");
    public static Component FileUpload() => new("FileUpload");
    public static Component Repeater() => new("Repeater");
    public static Component RichTextEditor() => new("RichTextEditor");
    public static Component FormBuilder() => new("FormBuilder");
    public static Component SchemaFields() => new("SchemaFields");
    public static Component AdminPanel() => new("AdminPanel");
    public static Component Sidebar() => new("Sidebar");
    public static Component Navbar() => new("Navbar");
    public static Component Breadcrumbs() => new("Breadcrumbs");
    public static Component Tabs() => new("Tabs");
    public static Component Button() => new("Button");
    public static Component Icon() => new("Icon");
    public static Component Alert() => new("Alert");
    public static Component Notification() => new("Notification");
    public static Component Modal() => new("Modal");
    public static Component Drawer() => new("Drawer");
    public static Component Confirmation() => new("Confirmation");
    public static Component Calendar() => new("Calendar");
    public static Component Kanban() => new("Kanban");
    public static Component MediaManager() => new("MediaManager");
    public static Component UsePanel() => new("usePanel");
    public static Component UseResource() => new("useResource");
}
