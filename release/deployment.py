"""Build allowlisted deployment ZIPs with normalized metadata."""
from pathlib import Path
from zipfile import ZipInfo, ZipFile
docs = Path(__file__).resolve().parents[1] / "docs"
root = docs / "deploy"
for host, names in {
    "express":["package.json","package-lock.json","server.mjs","postgres.prisma","mysql.prisma","sqlserver.prisma","mongodb.prisma"],
    "spring":["pom.xml","src/main/resources/application.properties"]+["src/main/java/example/"+name+".java" for name in ["Application","Documents","Purchase"]],
    "aspnet":["Orders.csproj","Program.cs"]
}.items():
    files={name:root/host/name for name in names}
    for engine in ["postgres","mysql","sqlserver","mongodb"]:
        name="migrations/"+engine+"/001_orders."+("js" if engine=="mongodb" else "sql")
        files[name]=root/name
    for name in ["README.md","panelkit.service",".gitignore"]:
        files[name]=root/name
    with ZipFile(docs/(host+"-production.zip"),"w") as z:
        for name,path in files.items():
            entry=ZipInfo(name)
            entry.create_system=3
            entry.external_attr=0o100644 << 16
            z.writestr(entry,path.read_text(encoding="utf-8").encode())
