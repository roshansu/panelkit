package example;

import jakarta.persistence.*;

@Entity
@Table(name="orders")
public class Purchase {
    @Id @GeneratedValue(strategy=GenerationType.UUID)
    private String id;
    private String title;
    private String status;

    public String getId() { return id; }
    public String getTitle() { return title; }
    public void setTitle(String value) { title = value; }
    public String getStatus() { return status; }
    public void setStatus(String value) { status = value; }
}
