package dev.panelkit;

import java.util.*;
import java.util.function.Consumer;
import java.util.stream.Collectors;

public final class Panel {
    private final Map<String,Object> config = new LinkedHashMap<>();
    private final Map<String,Object> models = new LinkedHashMap<>();
    private final List<Object> resources = new ArrayList<>();
    private Panel(String db) {
        config.put("database", db);
        config.put("resources", resources);
        config.put("models", models);
    }
    public static Panel make(String database){return new Panel(database);}
    public Panel theme(Map<String,Object> theme){config.put("theme",theme);return this;}
    public Panel plugin(Consumer<Panel> plugin){plugin.accept(this);return this;}
    public Panel resources(Resource... items){
        for(Resource r:items){
            if(models.putIfAbsent(r.name,r.model)!=null) throw new IllegalArgumentException("Duplicate resource");
            resources.add(Map.of("name",r.name,"fields",r.fields.keySet()));
        }
        return this;
    }
    public static final class Field {
        private final String name;
        private final Map<String,Object> spec=new LinkedHashMap<>();
        private Field(String name,String type){this.name=name;spec.put("type",type);}
        public static Field make(String name){return make(name,"text");}
        public static Field make(String name,String type){return new Field(name,type);}
        public Field step(String name){spec.put("step",name);return this;}
        public Field required(){spec.put("optional",false);return this;}
        public Field optional(){spec.put("optional",true);return this;}
        public Field options(String... options){spec.put("type","select");spec.put("options",List.of(options));return this;}
        public Field belongsTo(String name){spec.put("type","select");spec.put("reference",name);return this;}
    }
    public static final class Resource {
        private final String name;
        private final Map<String,Object> model=new LinkedHashMap<>(),fields=new LinkedHashMap<>();
        private final List<Object> actions=new ArrayList<>(),widgets=new ArrayList<>();
        private Resource(String name){this.name=name;model.put("form",fields);model.put("actions",actions);model.put("widgets",widgets);}
        public static Resource make(String name){return new Resource(name);}
        public Resource form(Field... items){
            for(Field f:items) if(fields.putIfAbsent(f.name,f.spec)!=null) throw new IllegalArgumentException("Duplicate field");
            return this;
        }
        public Resource roles(String... roles){model.put("roles",List.of(roles));return this;}
        public Resource existing(String key,boolean writable){model.put("key",key);model.put("writable",writable);return this;}
        public Resource action(String label,String field,String value){actions.add(Map.of("label",label,"field",field,"value",value));return this;}
        public Resource widget(String label,String op,String field){widgets.add(Map.of("label",label,"field",field,"op",op));return this;}
    }
    private static String encode(Object obj){
        if(obj instanceof Map<?,?> map) return map.entrySet().stream().map(e->encode(e.getKey())+":"+encode(e.getValue())).collect(Collectors.joining(",","{","}"));
        if(obj instanceof Collection<?> list) return list.stream().map(Panel::encode).collect(Collectors.joining(",","[","]"));
        if(obj instanceof Boolean || obj instanceof Integer || obj instanceof Long)return obj.toString();
        if(!(obj instanceof String s))throw new IllegalArgumentException("Unsupported JSON value");
        StringBuilder out=new StringBuilder().append((char)34);
        for(char c:s.toCharArray()){
            if(c<32||c==34||c==92||Character.isSurrogate(c))out.append(String.format("\\u%04x",(int)c));
            else out.append(c);
        }
        return out.append((char)34).toString();
    }
    public String json(){return encode(config);}
}
