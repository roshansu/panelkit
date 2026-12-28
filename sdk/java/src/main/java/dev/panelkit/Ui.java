package dev.panelkit;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.*;

/** Server-defined UI rendered with the bundled PanelKit browser runtime.
 * Use application-controlled property names and protect the host endpoint.
 */
public final class Ui {
    private Ui() {}
    private static final ObjectMapper JSON = new ObjectMapper().findAndRegisterModules();
    static final String TEMPLATE = load();

    private static String load() {
        try (var resource = Ui.class.getResourceAsStream("ui/panelkit-ui.html")) {
            return new String(Objects.requireNonNull(resource).readAllBytes(), StandardCharsets.UTF_8);
        } catch (IOException ex) { throw new IllegalStateException(ex); }
    }

    public static final class Component {
        public final String kind;
        public final Map<String,Object> props = new LinkedHashMap<>();
        public final List<Component> children = new ArrayList<>();
        private Component(String kind) { this.kind = kind; }
        public Component set(String key, Object value) {
            props.put(Objects.requireNonNull(key), value);
            return this;
        }
        public Component add(Component... nodes) {
            children.addAll(List.of(nodes));
            return this;
        }
    }

    public static ResponseEntity<String> page(Component... nodes) {
        if (nodes.length == 0) throw new IllegalArgumentException("Provide at least one component");
        try {
            var payload = Base64.getEncoder().encodeToString(JSON.writeValueAsBytes(nodes));
            return ResponseEntity.ok().contentType(MediaType.TEXT_HTML)
                .header("Cache-Control","no-store").header("X-Frame-Options","SAMEORIGIN")
                .body(TEMPLATE.replace("__PK_NODES__",payload));
        } catch (JsonProcessingException ex) { throw new IllegalArgumentException("Invalid UI data",ex); }
    }
    public static Component relationshipManager() { return new Component("RelationshipManager"); }
    public static Component table() { return new Component("Table"); }
    public static Component pagination() { return new Component("Pagination"); }
    public static Component virtualList() { return new Component("VirtualList"); }
    public static Component avatar() { return new Component("Avatar"); }
    public static Component badge() { return new Component("Badge"); }
    public static Component dashboard() { return new Component("Dashboard"); }
    public static Component card() { return new Component("Card"); }
    public static Component widget() { return new Component("Widget"); }
    public static Component statCard() { return new Component("StatCard"); }
    public static Component chart() { return new Component("Chart"); }
    public static Component donutChart() { return new Component("DonutChart"); }
    public static Component spark() { return new Component("Spark"); }
    public static Component form() { return new Component("Form"); }
    public static Component textInput() { return new Component("TextInput"); }
    public static Component textArea() { return new Component("TextArea"); }
    public static Component select() { return new Component("Select"); }
    public static Component fileUpload() { return new Component("FileUpload"); }
    public static Component repeater() { return new Component("Repeater"); }
    public static Component richTextEditor() { return new Component("RichTextEditor"); }
    public static Component formBuilder() { return new Component("FormBuilder"); }
    public static Component schemaFields() { return new Component("SchemaFields"); }
    public static Component adminPanel() { return new Component("AdminPanel"); }
    public static Component sidebar() { return new Component("Sidebar"); }
    public static Component navbar() { return new Component("Navbar"); }
    public static Component breadcrumbs() { return new Component("Breadcrumbs"); }
    public static Component tabs() { return new Component("Tabs"); }
    public static Component button() { return new Component("Button"); }
    public static Component icon() { return new Component("Icon"); }
    public static Component alert() { return new Component("Alert"); }
    public static Component notification() { return new Component("Notification"); }
    public static Component modal() { return new Component("Modal"); }
    public static Component drawer() { return new Component("Drawer"); }
    public static Component confirmation() { return new Component("Confirmation"); }
    public static Component calendar() { return new Component("Calendar"); }
    public static Component kanban() { return new Component("Kanban"); }
    public static Component mediaManager() { return new Component("MediaManager"); }
    public static Component usePanel() { return new Component("usePanel"); }
    public static Component useResource() { return new Component("useResource"); }
}
