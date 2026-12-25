import { Panel, Resource, Field } from "../sdk/javascript/index.mjs";
console.log(
  Panel.make("postgres")
    .resources(
      Resource.make("Customers").form(
        Field.make("Name").required(),
        Field.make("Email", "email"),
      ),
      Resource.make("Invoices")
        .form(
          Field.make("Customer").belongsTo("Customers").step("Details"),
          Field.make("Amount", "number").step("Details"),
          Field.make("Status").options("Draft", "Paid").step("Billing"),
          Field.make("Notes", "richtext").optional().step("Billing"),
        )
        .roles("admin", "editor")
        .action("Mark paid", "Status", "Paid")
        .widget("Revenue", "sum", "Amount"),
    )
    .plugin((p) => p.resources(Resource.make("Tags").form(Field.make("Name"))))
    .json(),
);
