"""Build the static guides and run the released SDKs without touching the sources."""
from pathlib import Path
import json, shutil, subprocess, tempfile, zipfile, sys
site = Path(__file__).resolve().parents[1] / "docs"
examples = {}
def run(cwd, command):
    exe, *args = command.split()
    subprocess.run([shutil.which(exe) or exe, *args], cwd=cwd, check=True)

with tempfile.TemporaryDirectory() as tmp:
    for lang, files, commands in [
        ("javascript", ["app.mjs", "package.json"], ["npm install --ignore-scripts --no-audit --no-fund","node app.mjs"]),
        ("java", ["src/main/java/App.java","pom.xml"], ["mvn -q compile exec:java"]),
        ("dotnet", ["Program.cs","Invoices.csproj"], ["dotnet run --project Invoices.csproj"])
    ]:
        starter = site / "starters" / lang
        examples[lang] = {f:(starter/f).read_text(encoding="utf-8").strip() for f in files}
        with zipfile.ZipFile(site / (lang+".zip"),"w") as z:
            for f in files:
                entry = zipfile.ZipInfo(f)
                entry.create_system = 3
                entry.external_attr = 0o100644 << 16
                z.writestr(entry, (starter/f).read_text(encoding="utf-8").encode("utf-8"))
        if len(sys.argv)>1 and sys.argv[1]=="--package-only":
            continue
        project = Path(tmp) / lang
        shutil.copytree(starter,project)
        for cmd in commands:
            run(project,cmd)
        result = json.loads((project/"panelkit.json").read_text(encoding="utf-8-sig"))
        if lang=="javascript":
            baseline=result
            run(project,"panelkit preview")
            preview = next(project.glob("panelkit-*.html")).read_text(encoding="utf-8")
            switch = "live=['http:','https:'].includes(location.protocol)"
            if preview.count(switch) != 1:
                raise ValueError("Check preview mode before deploying the demo")
            preview = preview.replace(switch,"live=false")
            # Use invoice statuses and valid customer IDs in the sample records.
            preview = preview.replace("status:['Active','Pending','Active','Inactive','Active'][i%5]", "status:['Draft','Paid'][i%2],customer:String(i)")
            (site/"demo.html").write_bytes((preview.rstrip()+"\n").encode())
        if result!=baseline:
            raise ValueError(lang+" config differs from JS")
(site/"samples.js").write_text("const samples = "+json.dumps(examples,indent=2)+";\n",encoding="utf-8")
