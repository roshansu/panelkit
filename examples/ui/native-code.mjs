const node = (kind, props = {}, ...children) => ({ kind, props, children });
export function tree(name, p) {
  const { theme, accent, radius, ...props } = p;
  const rows = [
    { id: 301, name: "Alpine jacket", status: "Active", price: 148 },
    { id: 302, name: "Field notebook", status: "Draft", price: 18 },
    { id: 303, name: "Canvas tote", status: "Active", price: 42 },
    { id: 304, name: "Trail mug", status: "Draft", price: 24 },
    { id: 305, name: "Day pack", status: "Active", price: 89 },
  ];
  const fields = [
    { id: "name", label: "Product", type: "text", required: true },
    { id: "size", label: "Size", type: "select", options: ["S", "M", "L"] },
  ];
  const menu = [
    { id: "Overview", label: "Overview" },
    { id: "Orders", label: "Orders" },
  ];
  const form = (child) => node("Form", {}, child);
  const stat = (title, value, section) =>
    node("StatCard", {
      title,
      value,
      ...(section ? { section } : {}),
      ...(p.showTrend ? { trend: "+12%" } : {}),
    });
  function example() {
    switch (name) {
      case "RelationshipManager":
        return node(name,{...props,rows,columns:["name","status","price"],title:"Order items"});
      case "Table":
        return node(name, {
          rows,
          columns: ["name", "status", "price"],
          stacked: p.stacked,
          pageSize: p.pageSize,
          searchable: p.searchable,
          sortable: p.sortable,
          ...(p.filters
            ? {
                filters: [
                  {
                    key: "status",
                    label: "All statuses",
                    options: ["Active", "Draft"],
                  },
                ],
              }
            : {}),
          ...(p.bulkActions ? { bulkActions: ["Select"] } : {}),
        });
      case "Pagination":
        return node(name, { ...props, items: rows.map((r) => r.name) });
      case "VirtualList":
        return node(name, { ...props, count: 10000, prefix: "Shipment #" });
      case "Avatar":
        return node(name, {
          ...props,
          palette: [
            { Indigo: "#5745bd", Rose: "#bd3965", Forest: "#08765a" }[
              p.palette
            ],
          ],
        });
      case "Dashboard":
        return node(
          name,
          { columns: p.columns },
          stat("Revenue", "$8,420"),
          stat("Orders", "240"),
          stat("Customers", "112"),
        );
      case "Card":
        return node(
          name,
          { heading: p.heading, padding: p.padding },
          node("Badge", { value: "Active" }),
          ...(p.showAction
            ? [
                node("Button", {
                  label: "Save collection",
                  primary: true,
                  counter: true,
                }),
              ]
            : []),
        );
      case "StatCard":
        return node(name, {
          title: p.title,
          value: p.value,
          ...(p.sparkline ? { data: [5, 7, 6, 10, 8, 11, 9, 15] } : {}),
          ...(p.trend ? { trend: "+18%" } : {}),
        });
      case "Chart":
        return node(name, {
          title: p.title,
          type: p.type,
          currency: p.currency,
          data: [180, 320, 260, 390, 360, 540, 625],
          labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
          ...(p.compare ? { prior: [120, 190, 255, 211, 180, 305, 412] } : {}),
        });
      case "DonutChart":
        return node(name, {
          label: p.label,
          title: p.title,
          data: [
            { name: "Delivered", n: 84, color: accent },
            { name: "Shipped", n: 27, color: "#27b38a" },
            { name: "Pending", n: 12, color: "#f3ab43" },
          ].slice(0, p.includePending ? 3 : 2),
        });
      case "Spark":
        return node(name, {
          width: p.width,
          data: {
            Growing: [1, 4, 2, 6, 4, 9],
            Steady: [5, 6, 5, 6, 5, 6],
            Falling: [9, 8, 5, 6, 3, 2],
          }[p.pattern],
        });
      case "Form":
        return node(
          name,
          { heading: p.heading, submitLabel: p.submitLabel },
          node("TextInput", {
            label: "Product",
            name: "product",
            required: p.required,
            initial: "Trail mug",
          }),
        );
      case "TextInput":
      case "TextArea":
      case "RichTextEditor":
      case "FileUpload":
        return form(node(name, { ...props, name: "entry" }));
      case "Select":
        return form(
          node(name, {
            ...props,
            name: "visibility",
            options: ["Active", "Draft", "Archived"],
          }),
        );
      case "Repeater":
        return node(name, { ...props, items: ["Small", "Medium"], min: 1 });
      case "FormBuilder":
        return node(name, {
          preview: p.preview,
          fields,
          types: [
            "text",
            "number",
            "select",
            ...(p.includeDate ? ["date"] : []),
          ],
        });
      case "SchemaFields":
        return node(
          "Form",
          { submitLabel: p.button },
          node(name, { fields: fields.slice(0, p.includeSize ? 2 : 1) }),
        );
      case "AdminPanel":
        return node(
          name,
          {
            brand: p.brand,
            density: p.compact ? "Compact" : "Comfortable",
            ...(p.navigation ? { navigation: menu } : {}),
          },
          stat("Revenue", "$8,420", "Overview"),
          stat("Orders", "240", "Orders"),
        );
      case "Sidebar":
        return node(name, {
          brand: p.brand,
          items: [
            menu[0],
            {
              id: "Products",
              label: "Products",
              ...(p.showBadge ? { badge: 12 } : {}),
            },
            menu[1],
          ],
        });
      case "Navbar":
        return node(
          name,
          { title: p.title },
          node("Button", { label: p.action, counter: true }),
        );
      case "Breadcrumbs":
        return node(name, {
          items: [p.parent, p.current],
          separator: p.separator,
        });
      case "Tabs":
        return node(name, {
          items: [
            {
              id: "details",
              label: p.firstTab,
              content: "Glazed stoneware mug",
            },
            { id: "stock", label: p.secondTab, content: "42 units available" },
            {
              id: "shipping",
              label: "Shipping",
              content: "Dispatch in 2 days",
            },
          ].slice(0, p.thirdTab ? 3 : 2),
        });
      case "Button":
        return node(name, { ...props, counter: true });
      case "Modal":
      case "Drawer":
        return node(name, { ...props, text: "2 items · $48.00" });
      case "Confirmation":
        return node(name, {
          ...props,
          trigger: "Archive product",
          text: "Archive the sample record?",
        });
      case "Calendar":
        return node(name, {
          locale: p.locale,
          initial: "2028-02-18",
          events: p.showEvents ? [{ date: "2028-02-29", title: "Sale" }] : [],
        });
      case "Kanban":
        return node(name, {
          columns: [
            { id: "a", label: p.firstColumn },
            ...(p.inProgress ? [{ id: "b", label: "In progress" }] : []),
            { id: "c", label: p.lastColumn },
          ],
          items: [
            { id: 1, title: "Pack order #301", column: "a" },
            { id: 2, title: "Print label", column: "c" },
          ],
        });
      case "MediaManager":
        return node(name, {
          ...props,
          items: [
            {
              id: "first",
              name: "Sample artwork",
              src:
                "data:image/svg+xml," +
                encodeURIComponent(
                  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 120"><rect width="240" height="120" fill="#dae9ff"/><circle cx="175" cy="40" r="26" fill="#ffad59"/><path d="M0 100L78 22 160 104 220 62 240 80V120H0" fill="#4149ac"/></svg>',
                ),
            },
          ],
        });
      case "StoreBrand":
        return node("Navbar", { title: p.brand, caption: p.caption });
      case "ProductImage":
        return node("MediaManager", {
          items: [
            {
              id: "product",
              name: p.alt,
              src:
                "data:image/svg+xml," +
                encodeURIComponent(
                  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 140"><rect width="180" height="140" rx="16" fill="#edf2ff"/><path d="M55 37h60v52a21 21 0 0 1-21 21H76a21 21 0 0 1-21-21z" fill="#5b66d6"/></svg>',
                ),
            },
          ],
        });
      case "Money":
        return node("StatCard", {
          title: "Revenue",
          value: new Intl.NumberFormat(p.locale, {
            style: "currency",
            currency: p.currency,
            notation: p.compact ? "compact" : "standard",
            maximumFractionDigits: 2,
          }).format(p.value),
        });
      case "StatusBadge":
        return node("Badge", { value: p.value });
      case "PeriodSelector":
        return node("Select", {
          label: p.label,
          options: ["7", "14", "30"],
          initial: String(p.value),
        });
      case "SelectionToolbar":
        return node("Table", {
          rows,
          columns: ["name", "status", "price"],
          bulkActions: ["Export selected", "Archive"].slice(
            0,
            p.showArchive === false ? 1 : 2,
          ),
        });
      case "CsvExportButton":
        return node("Button", {
          label: p.label,
          event: "export-csv",
          value: { filename: p.filename, rows: p.rowCount },
        });
      case "CommandPalette":
        return node("Modal", {
          title: p.title,
          trigger: "Open quick search",
          text: "Orders · Products · Customers",
        });
      case "SignInPanel":
        return node(
          "Form",
          { heading: p.title, submitLabel: "Sign in" },
          node("TextInput", { name: "username", label: "Username" }),
          node("TextInput", {
            name: "password",
            label: "Password",
            type: "password",
          }),
        );
      case "AdminLoginPage":
        return node(
          "AdminPanel",
          { brand: p.brand },
          node(
            "Form",
            { heading: p.title, submitLabel: "Sign in" },
            node("TextInput", { name: "username", label: "Email or username" }),
            node("TextInput", {
              name: "password",
              label: "Password",
              type: "password",
            }),
          ),
        );
      case "useResource":
        return node(name, { ...props, data: { name: "Trail mug", price: 24 } });
      default:
        return node(name, props);
    }
  }
  const root = example();
  root.props = { theme, accent, radius, ...root.props };
  return [root];
}
export const dependency =
  "<dependency>\n  <groupId>io.github.roshansu</groupId>\n  <artifactId>panelkit-spring</artifactId>\n  <version>1.9.0</version>\n</dependency>";
export const pom = `<project xmlns="http://maven.apache.org/POM/4.0.0">
  <modelVersion>4.0.0</modelVersion>
  <parent><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-parent</artifactId><version>3.5.16</version><relativePath/></parent>
  <groupId>demo</groupId><artifactId>playground</artifactId><version>1.0</version>
  <properties><java.version>17</java.version></properties>
  <dependencies>${dependency}</dependencies>
  <build><plugins><plugin><groupId>org.springframework.boot</groupId><artifactId>spring-boot-maven-plugin</artifactId></plugin></plugins></build>
</project>`;
export const project = `<Project Sdk="Microsoft.NET.Sdk.Web">
  <PropertyGroup><TargetFramework>net8.0</TargetFramework><ImplicitUsings>enable</ImplicitUsings></PropertyGroup>
  <ItemGroup><PackageReference Include="PanelKit" Version="1.9.0" /></ItemGroup>
</Project>`;
export const javaFile = "src/main/java/demo/Demo.java";
export function nativeSource(lang, nodes) {
  const java = lang === "java";
  const literal = (value, pad) => {
    if (Array.isArray(value))
      return (
        (java ? "List.of(" : "new object[] {") +
        value.map((v) => literal(v, pad + "  ")).join(",\n" + pad + "  ") +
        (java ? ")" : "}")
      );
    if (value && typeof value === "object") {
      const fields = Object.entries(value).map(
        ([k, v]) =>
          (java ? JSON.stringify(k) + ", " : k + " = ") +
          literal(v, pad + "  "),
      );
      return (
        (java ? "Map.of(" : "new { ") + fields.join(", ") + (java ? ")" : " }")
      );
    }
    return JSON.stringify(value);
  };
  function component({ kind, props, children }, pad) {
    const name =
      (java ? kind[0].toLowerCase() : kind[0].toUpperCase()) + kind.slice(1);
    return (
      "Ui." +
      name +
      "()" +
      Object.entries(props)
        .map(
          ([k, v]) =>
            "\n" +
            pad +
            "  ." +
            (java ? "set" : "Set") +
            "(" +
            JSON.stringify(k) +
            ", " +
            literal(v, pad + "  ") +
            ")",
        )
        .join("") +
      (children.length
        ? "\n" +
          pad +
          "  ." +
          (java ? "add" : "Add") +
          "(\n" +
          children
            .map((n) => pad + "    " + component(n, pad + "    "))
            .join(",\n") +
          ")"
        : "")
    );
  }
  const body = component(nodes[0], "        ");
  return java
    ? `package demo;

import dev.panelkit.Ui;
import java.util.List;
import java.util.Map;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.jdbc.DataSourceAutoConfiguration;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@SpringBootApplication(exclude = DataSourceAutoConfiguration.class)
@RestController
public class Demo {
  public static void main(String[] args) {
    SpringApplication.run(Demo.class, args);
  }

  @GetMapping("/")
  public ResponseEntity<String> index() {
    return Ui.page(
        ${body});
  }
}
`
    : `using PanelKit;

var app = WebApplication.CreateBuilder(args).Build();

app.MapGet("/", () =>
    Ui.Page(
        ${body}));

app.Run();
`;
}
