import { Panel, Resource, Field } from "@panelkiit/core";
import { writeFileSync } from "node:fs";

const config = Panel.make("postgres").resources(
    Resource.make("Customers").form(
        Field.make("Name").required(),
        Field.make("Email", "email")
    ),
    Resource.make("Invoices").form(
        Field.make("Customer").belongsTo("Customers"),
        Field.make("Amount", "number").required(),
        Field.make("Status").options("Draft", "Paid")
    ).action("Mark paid", "Status", "Paid")
     .widget("Revenue", "sum", "Amount")
).json();
writeFileSync("panelkit.json", config);
