"""Package the explicit source allowlist. Never include credentials or databases."""
import json
from pathlib import Path
from zipfile import ZipFile, ZipInfo

docs = Path(__file__).resolve().parents[1] / "docs"
sources = {}
for app, files in {
    "express": ["server.mjs","prisma/schema.prisma","prepare.mjs","package.json"],
    "spring": ["src/main/java/example/Application.java","src/main/java/example/Purchase.java",
               "src/main/resources/application.properties","pom.xml"],
    "aspnet": ["Program.cs","Orders.csproj"]
}.items():
    sources[app] = {}
    with ZipFile(docs/(app+"-crud.zip"),"w") as archive:
        for name in files+["README.md",".gitignore"]:
            content=(docs/"crud"/app/name).read_text(encoding="utf-8")
            if name in files:
                sources[app][name]=content.strip()
            entry=ZipInfo(name)
            entry.create_system=3
            entry.external_attr=0o100644 << 16
            archive.writestr(entry,content.encode())
    # Keep the runnable connected app separate from the classic CRUD sample.
    root = docs.parent / "examples" / "connected" / app
    with ZipFile(docs/(app+"-connected.zip"),"w") as archive:
        for name in files+[".gitignore"]+(["package-lock.json"] if app=="express" else []):
            entry=ZipInfo(name)
            entry.create_system=3
            entry.external_attr=0o100644 << 16
            archive.writestr(entry,(root/name).read_text(encoding="utf-8").encode())
(docs/"crud-sources.js").write_bytes(("const crudSources = "+json.dumps(sources,indent=2)+";\n").encode())
