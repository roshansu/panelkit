"""Run on a freshly built, isolated starter directory. No credentials are saved."""
import os, subprocess, ssl, base64, json, time, re, threading, http.client
from pathlib import Path

if os.environ.get("GITHUB_ACTIONS")!="true" or Path.cwd().parent!=Path(os.environ["RUNNER_TEMP"]):
    raise RuntimeError("Only run with disposable CI fixtures")
framework = Path.cwd().name
port, command = {
    "express": (8443, ["node", "server.mjs"]),
    "spring": (8444, ["java", "-Xmx192m", "-jar", "target/orders-1.0.0.jar"]),
    "aspnet": (8445, ["dotnet", "bin/Debug/net8.0/Orders.dll"])
}[framework]
port=8443
origin = f"https://127.0.0.1:{port}"
keys=Path(os.environ["KEY_DIR"])
api = "/admin/api/Orders"
tokens = {}


def call(role, method="GET", body=None, path=api, expected=200, source=origin):
    headers = {"Origin":source, "X-PanelKit":"1","Content-Type":"application/json"}
    context=ssl.create_default_context(cafile=keys/"clients.pem")
    if role:
        context.load_cert_chain(keys/(role+".pem"),keys/(role+".key"))
    headers.update(tokens.get(role, {}))
    conn = http.client.HTTPSConnection("127.0.0.1",port,context=context,timeout=10)
    try:
        conn.request(method,path,json.dumps(body) if body is not None else None,headers)
        response = conn.getresponse()
        content = response.read().decode()
        if response.status != expected:
            raise AssertionError((framework,role,method,path,response.status,expected))
        if path=="/admin/" and response.status==200:
            config=json.loads(base64.b64decode(re.search(r"atob\('([A-Za-z0-9+/=]+)'",content)[1]))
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

    server=subprocess.Popen(command,stdout=subprocess.PIPE,stderr=subprocess.STDOUT,text=True,errors="replace")
    def logs(process):
        for line in process.stdout:
            if any(word in line for word in ["ERROR","Exception","Error:","Caused by:"]):
                print(line.strip()[:180])
    threading.Thread(target=logs,args=(server,),daemon=True).start()
    for _ in range(300):
        if server.poll() is not None: raise RuntimeError("startup failed")
        try:
            call("viewer")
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
    try:
        call(None)
        raise AssertionError("Missing client certificate accepted")
    except (ssl.SSLError, ConnectionResetError, http.client.RemoteDisconnected):
        pass
    call("unknown",expected=401 if framework=="express" else 403)
    for role in ["viewer","editor","admin"]:
        call(role,path="/admin/")
    draft={"values":["Office chairs","Draft"]}
    assert call("viewer")==[], "Use an empty disposable database"
    call("viewer","POST",draft,expected=403)
    call("admin","POST",draft,expected=403,source="https://other.invalid")
    call("editor","POST",{"values":["","Draft"]},expected=400)
    call("editor","POST",{"values":["Invalid","Unknown"]},expected=400)
    call("editor","POST",{"values":["x"*161,"Draft"]},expected=400)
    call("editor","POST",draft,expected=204)
    row,=call("viewer")
    assert row["values"]==draft["values"]
    change={"id":row["id"],"values":["Office chairs","Paid"]}
    call("viewer","PUT",change,expected=403)
    call("editor","PUT",change,expected=204)
    assert call("viewer")[0]["values"]==change["values"]
    for role in ["viewer","editor"]:
        call(role,"DELETE",{"id":row["id"]},expected=403)
    stop()
    grants=json.loads((keys/"roles.json").read_text())
    (keys/"roles.json").write_text(json.dumps({k:v for k,v in grants.items() if v!="editor"}))
    start()
    call("editor",expected=401 if framework=="express" else 403)
    call("admin",path="/admin/")
    persisted,=call("admin")
    assert persisted["values"]==change["values"]
    call("admin","DELETE",{"id":row["id"]},expected=204)
    assert call("admin")==[]
    print(framework,"passed authentication, CRUD, validation, permissions and restart checks")
finally:
    stop()
