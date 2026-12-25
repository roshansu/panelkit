package example;

import com.fasterxml.jackson.databind.*;
import com.mongodb.client.*;
import dev.panelkit.*;
import jakarta.persistence.EntityManager;
import java.nio.file.*;
import java.util.*;
import java.security.*;
import org.springframework.boot.*;
import org.springframework.boot.autoconfigure.*;
import org.springframework.boot.autoconfigure.jdbc.DataSourceAutoConfiguration;
import org.springframework.boot.autoconfigure.mongo.MongoAutoConfiguration;
import org.springframework.boot.autoconfigure.security.servlet.UserDetailsServiceAutoConfiguration;
import org.springframework.context.annotation.*;
import org.springframework.transaction.PlatformTransactionManager;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.core.userdetails.*;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.context.NullSecurityContextRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

@SpringBootApplication(exclude={MongoAutoConfiguration.class,UserDetailsServiceAutoConfiguration.class})
public class Application {
    public static void main(String[] args) {
        String engine=Objects.requireNonNull(System.getenv("ENGINE"));
        if (!Set.of("postgres","mysql","sqlserver","mongodb").contains(engine))
            throw new IllegalArgumentException("Unknown ENGINE");
        if (engine.equals("mongodb")) {
            System.setProperty("spring.autoconfigure.exclude",DataSourceAutoConfiguration.class.getName());
            System.setProperty("spring.profiles.active","mongo");
        }
        SpringApplication.run(Application.class,args);
    }

    @Bean
    SecurityFilterChain security(HttpSecurity http) throws Exception {
        var roles=new ObjectMapper().readTree(Files.readString(Path.of(System.getenv("KEY_DIR"),"roles.json")));
        UserDetailsService users=id -> {
            String role=roles.path(id).asText();
            if (!Set.of("admin","editor","viewer").contains(role))
                throw new UsernameNotFoundException("Unlisted identity");
            return User.withUsername(id).password("{noop}unused").roles(role).build();
        };
        return http.securityContext(c -> c.securityContextRepository(new NullSecurityContextRepository()))
            .authorizeHttpRequests(r -> r.anyRequest().authenticated())
            .x509(x -> x.x509PrincipalExtractor(cert -> {
                try {
                    cert.checkValidity();
                    return HexFormat.of().formatHex(MessageDigest.getInstance("SHA-256").digest(cert.getEncoded()));
                } catch (GeneralSecurityException e) { throw new BadCertificate(); }
            }).userDetailsService(users)).build();
    }
    static class BadCertificate extends org.springframework.security.authentication.BadCredentialsException {
        BadCertificate(){super("Invalid certificate");}
    }

    @Bean
    Panel panel() {
        return Panel.make(System.getenv("ENGINE")).resources(Panel.Resource.make("Orders").form(
            Panel.Field.make("title").required(),Panel.Field.make("status").options("Draft","Paid")));
    }

    @Bean @Profile("!mongo")
    PanelController.Data relational(Panel panel, EntityManager em, PlatformTransactionManager tx) throws Exception {
        if (em.createNativeQuery("SELECT version_no FROM panelkit_migrations WHERE version_no=1")
            .getResultList().size()!=1) throw new IllegalStateException("Missing Orders migration 001");
        em.createQuery("from Purchase",Purchase.class).setMaxResults(1).getResultList();
        return new HibernateCrud(panel,em,tx,Map.of(
            "Orders",new HibernateCrud.Binding(Purchase.class,"id",null)),null);
    }

    @Bean(destroyMethod="close") @Profile("mongo")
    MongoClient client() {return MongoClients.create(System.getenv("DATABASE_URL"));}

    @Bean @Profile("mongo")
    PanelController.Data documents(MongoClient client) {return new Documents(client);}

    @Bean
    PanelController orders(Panel panel,PanelController.Data crud) throws Exception {
        return new PanelController(panel,System.getenv("ORIGIN"),(request,resource,body) -> {
            if (Set.of("POST","PUT").contains(request.getMethod())) {
                var fields=body.path("values");
                if (!fields.isArray() || fields.size()!=2 || !fields.get(0).isTextual() ||
                    fields.get(0).asText().isBlank() || fields.get(0).asText().length()>160 ||
                    !Set.of("Draft","Paid").contains(fields.get(1).asText()))
                    throw new ResponseStatusException(HttpStatus.BAD_REQUEST);
            }
            return crud.handle(request,resource,body);
        });
    }
}
