package example;

import dev.panelkit.*;
import jakarta.persistence.EntityManager;
import java.util.*;
import java.security.SecureRandom;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.transaction.PlatformTransactionManager;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.provisioning.InMemoryUserDetailsManager;
import org.springframework.security.web.SecurityFilterChain;

@SpringBootApplication
public class Application {
    public static void main(String[] args) {
        SpringApplication.run(Application.class, args);
    }

    @Bean
    InMemoryUserDetailsManager accounts() {
        var users = new InMemoryUserDetailsManager();
        var random = new SecureRandom();
        var encoder = new BCryptPasswordEncoder();
        for (String role : List.of("viewer", "editor", "admin")) {
            byte[] bytes = new byte[24];
            random.nextBytes(bytes);
            String password = HexFormat.of().formatHex(bytes);
            users.createUser(User.withUsername(role).roles(role)
                .password("{bcrypt}" + encoder.encode(password)).build());
            System.out.println("LOCAL LOGIN " + role + " " + password);
        }
        return users;
    }

    @Bean
    SecurityFilterChain security(HttpSecurity http) throws Exception {
        return http.authorizeHttpRequests(rules -> rules.anyRequest().authenticated())
            .httpBasic(Customizer.withDefaults()).build();
    }

    @Bean
    PanelController orders(EntityManager em, PlatformTransactionManager tx) throws Exception {
        var panel = Panel.make("h2").resources(
            Panel.Resource.make("Orders").form(
                Panel.Field.make("title").required(),
                Panel.Field.make("status").options("Draft", "Paid")
            )
        );
        var crud = new HibernateCrud(panel, em, tx, Map.of(
            "Orders", new HibernateCrud.Binding(Purchase.class, "id", null)
        ), null);
        crud.audit(new AuditFile(java.nio.file.Path.of("audit.jsonl")));
        var host = new PanelController(panel, "https://127.0.0.1:8444", crud).connected();
        var transaction = new org.springframework.transaction.support.TransactionTemplate(tx);
        host.install("Orders", new PanelController.Action("Orders", "reset", "Reset to draft", false,
            (request, id) -> transaction.executeWithoutResult(status -> {
                long key;
                try {
                    key = Long.parseLong(id);
                    if (key <= 0) throw new NumberFormatException();
                } catch (NumberFormatException invalid) {
                    throw new org.springframework.web.server.ResponseStatusException(
                        org.springframework.http.HttpStatus.BAD_REQUEST);
                }
                var purchase = em.find(Purchase.class, key);
                if (purchase == null) throw new org.springframework.web.server.ResponseStatusException(
                    org.springframework.http.HttpStatus.NOT_FOUND);
                purchase.setStatus("Draft");
            })));
        return host;
    }
}
