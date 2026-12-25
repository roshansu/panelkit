package example;

import com.fasterxml.jackson.databind.JsonNode;
import com.mongodb.client.*;
import dev.panelkit.PanelController;
import jakarta.servlet.http.HttpServletRequest;
import java.util.*;
import org.bson.Document;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import static com.mongodb.client.model.Filters.eq;

final class Documents implements PanelController.Data {
    private final MongoCollection<Document> orders;
    Documents(MongoClient client) {
        var db=client.getDatabase("panelkit");
        if (db.getCollection("panelkit_migrations").find(eq("_id",1)).first()==null)
            throw new IllegalStateException("Run migration 001");
        orders=db.getCollection("orders");
    }
    private int number(String v,int fallback,int min,int max){
        if(v==null) return fallback;
        try {
            int n=Integer.parseInt(v);
            if(n>=min && n<=max) return n;
        } catch(NumberFormatException ignored) {}
        throw new ResponseStatusException(HttpStatus.BAD_REQUEST);
    }
    public Object handle(HttpServletRequest req,String resource,JsonNode body) {
        if(!resource.equals("Orders")) throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        String method=req.getMethod();
        if(method.equals("GET")) {
            var rows=new ArrayList<Object>();
            for(var row:orders.find().sort(new Document("_id",1))
                .skip(number(req.getParameter("offset"),0,0,Integer.MAX_VALUE))
                .limit(number(req.getParameter("limit"),0,1,100)))
                rows.add(Map.of("id",row.getString("_id"),"values",List.of(row.getString("title"),row.getString("status"))));
            return rows;
        }
        String id=method.equals("POST")?UUID.randomUUID().toString():body.path("id").asText("");
        if (id.isBlank()) throw new ResponseStatusException(HttpStatus.BAD_REQUEST);
        boolean found;
        if(method.equals("DELETE")) found=orders.deleteOne(eq("_id",id)).getDeletedCount()==1;
        else {
            var v=body.path("values");
            var row=new Document("_id",id).append("title",v.get(0).asText()).append("status",v.get(1).asText());
            if(method.equals("POST")) {orders.insertOne(row);found=true;}
            else if(method.equals("PUT")) found=orders.replaceOne(eq("_id",id),row).getMatchedCount()==1;
            else throw new ResponseStatusException(HttpStatus.METHOD_NOT_ALLOWED);
        }
        if(!found) throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        return null;
    }
}
