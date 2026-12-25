using PanelKit;
System.Console.WriteLine(Panel.Make("postgres").Resources(
    Resource.Make("Customers").Form(Field.Make("Name").Required(),Field.Make("Email","email")),
    Resource.Make("Invoices").Form(
        Field.Make("Customer").BelongsTo("Customers").Step("Details"),
        Field.Make("Amount","number").Step("Details"),
        Field.Make("Status").Options("Draft","Paid").Step("Billing"),
        Field.Make("Notes","richtext").Optional().Step("Billing")
    ).Roles("admin","editor").Action("Mark paid","Status","Paid").Widget("Revenue","sum","Amount")
).Plugin(p=>p.Resources(Resource.Make("Tags").Form(Field.Make("Name")))).Json());
