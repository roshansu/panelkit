using System;
using System.Collections.Generic;
using System.Text.Json;
namespace PanelKit;

public sealed class Field {
    internal string Name { get; }
    internal Dictionary<string,object> Spec = new();
    private Field(string name,string type){Name=name; Spec["type"]=type;}
    public static Field Make(string name,string type="text")=>new(name,type);
    public Field Step(string step){Spec["step"]=step;return this;}
    public Field Required(){Spec["optional"]=false;return this;}
    public Field Optional(){Spec["optional"]=true;return this;}
    public Field Options(params string[] values){Spec["type"]="select";Spec["options"]=values;return this;}
    public Field BelongsTo(string name){Spec["type"]="select";Spec["reference"]=name;return this;}
}
public sealed class Resource {
    internal string Name { get; }
    internal Dictionary<string,object> Model=new(),Fields=new();
    private List<object> actions=new(),widgets=new();
    private Resource(string name){
        Name=name; Model["form"]=Fields;Model["actions"]=actions;Model["widgets"]=widgets;
    }
    public static Resource Make(string name)=>new(name);
    public Resource Form(params Field[] items){foreach(var f in items)Fields.Add(f.Name,f.Spec);return this;}
    public Resource Roles(params string[] roles){Model["roles"]=roles;return this;}
    public Resource Existing(string key,bool writable=false){Model["key"]=key;Model["writable"]=writable;return this;}
    public Resource Action(string label,string field,string value){actions.Add(new {label,field,value});return this;}
    public Resource Widget(string label,string op,string field){widgets.Add(new {label,op,field});return this;}
}
public sealed class Panel {
    private Dictionary<string,object> models=new(),config=new();
    private List<object> resources=new();
    private Panel(string database){config["database"]=database;config["models"]=models;config["resources"]=resources;}
    public static Panel Make(string database)=>new(database);
    public Panel Theme(object theme){config["theme"]=theme;return this;}
    public Panel Plugin(Action<Panel> fn){fn(this);return this;}
    public Panel Resources(params Resource[] items){
        foreach(var r in items){models.Add(r.Name,r.Model);resources.Add(new {name=r.Name,fields=r.Fields.Keys});}
        return this;
    }
    public string Json()=>JsonSerializer.Serialize(config,new JsonSerializerOptions{WriteIndented=true});
}
