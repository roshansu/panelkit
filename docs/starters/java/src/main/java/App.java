import dev.panelkit.Panel;
import dev.panelkit.Panel.*;
import java.nio.file.*;

public class App {
    public static void main(String[] args) throws Exception {
        String config = Panel.make("postgres").resources(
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
        Files.writeString(Path.of("panelkit.json"), config);
    }
}
