using System;
using System.Collections.Generic;
using System.Linq;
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
    public Field Views(IReadOnlyDictionary<string,bool> views){
        var allowed=new HashSet<string>(new[]{"list","detail","create","edit","filter"},StringComparer.Ordinal);
        if(views==null||views.Keys.Any(key=>!allowed.Contains(key)))throw new ArgumentException("Invalid field views");
        Spec["views"]=new Dictionary<string,bool>(views,StringComparer.Ordinal);return this;
    }
    public Field Access(IReadOnlyDictionary<string,IReadOnlyCollection<string>> access){
        var operations=new HashSet<string>(new[]{"read","create","update","filter"},StringComparer.Ordinal);
        var roles=new HashSet<string>(new[]{"admin","editor","viewer"},StringComparer.Ordinal);
        if(access==null||access.Any(pair=>!operations.Contains(pair.Key)||pair.Value==null||pair.Value.Count==0||pair.Value.Any(role=>!roles.Contains(role))))throw new ArgumentException("Invalid field access roles");
        Spec["access"]=access.ToDictionary(pair=>pair.Key,pair=>pair.Value.Distinct(StringComparer.Ordinal).ToArray(),StringComparer.Ordinal);return this;
    }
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
    public Resource Permissions(IReadOnlyDictionary<string,IReadOnlyCollection<string>> permissions){
        var operations=new HashSet<string>(new[]{"read","create","update","delete"},StringComparer.Ordinal);
        var validRoles=new HashSet<string>(new[]{"admin","editor","viewer"},StringComparer.Ordinal);
        var result=new Dictionary<string,string[]>(StringComparer.Ordinal);
        foreach(var (operation,roles) in permissions){
            if(!operations.Contains(operation)||roles==null||roles.Count==0||roles.Any(role=>!validRoles.Contains(role)))
                throw new ArgumentException($"Invalid permission roles for {operation}");
            result.Add(operation,roles.Distinct(StringComparer.Ordinal).ToArray());
        }
        Model["permissions"]=result;return this;
    }
    public Resource Existing(string key,bool writable=false){Model["key"]=key;Model["writable"]=writable;return this;}
    public Resource Action(string label,string field,string value){actions.Add(new {label,field,value});return this;}
    public Resource Widget(string label,string op,string field){widgets.Add(new {label,op,field});return this;}
}
public sealed class Panel {
    private Dictionary<string,object> models=new(),config=new();
    private List<object> resources=new();
    private Panel(string database){config["contractVersion"]=1;config["database"]=database;config["models"]=models;config["resources"]=resources;}
    public static Panel Make(string database)=>new(database);
    public Panel Theme(object theme){config["theme"]=theme;return this;}
    public Panel Plugin(Action<Panel> fn){fn(this);return this;}
    public Panel Resources(params Resource[] items){
        foreach(var r in items){models.Add(r.Name,r.Model);resources.Add(new {name=r.Name,fields=r.Fields.Keys});}
        return this;
    }
    public string Json()=>JsonSerializer.Serialize(config,new JsonSerializerOptions{WriteIndented=true});
}
