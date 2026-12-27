"""Run on a freshly built, isolated starter directory. No credentials are saved."""
import sys, subprocess, ssl, base64, json, time, re, threading, http.client
from pathlib import Path

connected = "--connected" in sys.argv
framework = Path.cwd().name
port, command = {
    "express": (8443, ["node", "server.mjs"]),
    "spring": (8444, ["java", "-Xmx192m", "-jar", "target/orders-1.0.0.jar"]),
    "aspnet": (8445, ["dotnet", "bin/Debug/net8.0/Orders.dll"])
}[framework]
origin = f"https://127.0.0.1:{port}"
context = ssl.create_default_context(cafile="cert.pem")
api = "/admin/api/Orders"
tokens = {}
accounts = {}

def call(role, method="GET", body=None, path=api, expected=200, source=origin):
    headers = {"Origin":source, "X-PanelKit":"1","Content-Type":"application/json"}
    if role:
        data = (role+":"+accounts.get(role,"invalid")).encode()
        headers["Authorization"] = "Basic "+base64.b64encode(data).decode()
    headers.update(tokens.get(role, {}))
    conn = http.client.HTTPSConnection("127.0.0.1",port,context=context,timeout=10)
    try:
        conn.request(method,path,json.dumps(body) if body is not None else None,headers)
        response = conn.getresponse()
        content = response.read().decode()
        if response.status != expected:
            raise AssertionError((framework,role,method,path,response.status,expected))
        if path=="/admin/" and response.status==200:
            if connected:
                config=json.loads(base64.b64decode(re.search(r'data-ui="([A-Za-z0-9+/=]+)"',content)[1]))
                assert bool(config["models"]["Orders"]["actions"]) == (role=="admin")
            else: config=json.loads(base64.b64decode(re.search(r"atob\('([A-Za-z0-9+/=]+)'",content)[1]))
            assert config["role"]==role and config["resources"][0]["name"]=="Orders"
            if framework=="spring":
                csrf=config["csrf"]
                tokens[role]={csrf["header"]:csrf["value"],"Cookie":response.getheader("Set-Cookie").split(";")[0]}
        elif method=="GET" and expected==200:
            return json.loads(content)
    finally:
        conn.close()

def start():
    global server
    tokens.clear()
    accounts.clear()
    server=subprocess.Popen(command,stdout=subprocess.PIPE,stderr=subprocess.STDOUT,text=True,errors="replace")
    def logs(process):
        for line in process.stdout:
            if "LOCAL LOGIN " in line:
                _,_,user,pwd=line.strip().split()
                accounts[user]=pwd
            elif any(word in line for word in ["ERROR","Exception","Error:","Caused by:"]):
                print(line.strip()[:180])
    threading.Thread(target=logs,args=(server,),daemon=True).start()
    for _ in range(300):
        if server.poll() is not None: raise RuntimeError("startup failed")
        if len(accounts)==3:
            try:
                call(None,expected=401)
                return
            except ConnectionRefusedError:
                pass
        time.sleep(.4)
    raise RuntimeError("server not ready")

def stop():
    if server.poll() is None:
        server.terminate()
        server.wait(timeout=20)

try:
    start()
    call("unknown",expected=401)
    for role in ["viewer","editor","admin"]:
        call(role,path="/admin/")
    draft={"values":["Office chairs","Draft"]}
    assert call("viewer")==[], "Use an empty disposable database"
    call("viewer","POST",draft,expected=403)
    call("admin","POST",draft,expected=403,source="https://other.invalid")
    call("editor","POST",{"values":["","Draft"]},expected=400)
    call("editor","POST",draft,expected=204)
    row,=call("viewer")
    assert row["values"]==draft["values"]
    change={"id":row["id"],"values":["Office chairs","Paid"]}
    call("viewer","PUT",change,expected=403)
    call("editor","PUT",change,expected=204)
    assert call("viewer")[0]["values"]==change["values"]
    for role in ["viewer","editor"]:
        call(role,"DELETE",{"id":row["id"]},expected=403)
    if connected:
        from urllib.parse import urlencode
        f="Title" if framework=="aspnet" else "title"
        status="Status" if framework=="aspnet" else "status"
        def getquery(params,expected=200):
            return call("viewer",path=api+"?"+urlencode(params),expected=expected)
        assert getquery({"searchField":f,"search":"chairs"})[0]["id"]==row["id"]
        if framework!="express": assert getquery({"searchField":f,"search":"%"})==[]
        assert getquery({"filterField":status,"filterValue":"Paid"})[0]["id"]==row["id"]
        assert getquery({"filterField":status,"filterValue":"Draft"})==[]
        assert getquery({"sort":f,"direction":"desc"})[0]["id"]==row["id"]
        for title in ["AAA chair","ZZZ chair"]:
            call("editor","POST",{"values":[title,"Paid"]},expected=204)
        assert getquery({"sort":f,"direction":"asc","limit":"1"})[0]["values"][0]=="AAA chair"
        assert getquery({"sort":f,"direction":"desc","limit":"1"})[0]["values"][0]=="ZZZ chair"
        assert getquery({"sort":f,"direction":"asc","limit":"1","offset":"1"})[0]["id"]==row["id"]
        for extra in call("admin"):
            if extra["id"]!=row["id"]:
                call("admin","DELETE",{"id":extra["id"]},expected=204)
        for invalid in [{"sort":"secret"},{"direction":"bad"},{"searchField":f},{"filterField":"secret","filterValue":"x"}]:
            getquery(invalid,400)
    stop()
    start()
    call("admin",path="/admin/")
    persisted,=call("admin")
    assert persisted["values"]==change["values"]
    if connected:
        path=api+"/actions/Orders_reset"
        for role in ["viewer","editor"]:
            call(role,path="/admin/")
            call(role,"POST",{"id":row["id"]},path,403)
        call("admin","POST",{"id":"invalid"},path,400)
        call("admin","POST",{"id":"2147483647"},path,404)
        call("admin","POST",{"id":row["id"]},path,204)
        assert call("admin",path=api+"?limit=1&offset=0")[0]["values"]==draft["values"]
        assert call("admin",path=api+"?limit=1&offset=1")==[]
    call("admin","DELETE",{"id":row["id"]},expected=204)
    assert call("admin")==[]
    if connected:
        events=[json.loads(line) for line in Path("audit.jsonl").read_text().splitlines()]
        assert {"POST","PUT","DELETE"} <= {event["method"] for event in events}
        assert all("values" not in event and event["resource"]=="Orders" for event in events)
        subprocess.run(["node",str(Path(__file__).resolve().parent/"ui"/"connected-test.mjs"),origin],
                       input=json.dumps(accounts),text=True,check=True)
    print(framework,"passed authentication, CRUD, validation, permissions and restart checks")
finally:
    stop()
