import { fileURLToPath } from "node:url";
import { catalog } from "./catalog.mjs";
import { nativeSource, tree, pom, project, javaFile } from "./native-code.mjs";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
export function sample(c) {
  const options = Object.fromEntries(
    Object.entries(c.controls).map(([k, v]) => [
      k,
      Array.isArray(v) ? v[0] : v,
    ]),
  );
  return tree(c.name, {
    theme: "light",
    accent: "#635bff",
    radius: 15,
    ...options,
  });
}
function save(path, data) {
  const file = resolve(process.argv[2], path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, data);
}
if (
  process.argv[2] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  const j = catalog.map((c) => nativeSource("java", sample(c)));
  const cs = catalog.map((c) => nativeSource("dotnet", sample(c)));
  // Collect all unmodified builder expressions in one host per language.
  const controllers = j.map((source, i) =>
    source
      .slice(source.indexOf("  @GetMapping"), source.lastIndexOf("}"))
      .replace('"/"', '"/' + catalog[i].name + '"')
      .replace(" index()", " render" + i + "()"),
  );
  const routes = cs.map((source, i) =>
    source
      .slice(source.indexOf("app.MapGet"), source.indexOf("app.Run"))
      .replace('"/"', '"/' + catalog[i].name + '"'),
  );
  save("java/pom.xml", pom.replace("1.9.0","2.0.0"));
  save(
    "java/" + javaFile,
    j[0].split("  @GetMapping")[0] + controllers.join("\n") + "}\n",
  );
  save("dotnet/Playground.csproj", project.replace("1.9.0","2.0.0"));
  save(
    "dotnet/Program.cs",
    cs[0].split("app.MapGet")[0] + routes.join("\n") + "app.Run();",
  );
}
