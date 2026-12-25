using PanelKit;

var config = Panel.Make("postgres").Resources(
    Resource.Make("Customers").Form(
        Field.Make("Name").Required(),
        Field.Make("Email", "email")
    ),
    Resource.Make("Invoices").Form(
        Field.Make("Customer").BelongsTo("Customers"),
        Field.Make("Amount", "number").Required(),
        Field.Make("Status").Options("Draft", "Paid")
    ).Action("Mark paid", "Status", "Paid")
     .Widget("Revenue", "sum", "Amount")
).Json();
System.IO.File.WriteAllText("panelkit.json", config);
