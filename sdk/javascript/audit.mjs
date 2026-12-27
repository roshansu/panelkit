import { appendFile, mkdir } from "node:fs/promises";
import { resolve, dirname } from "node:path";
// Create one sink per file and reuse it for the lifetime of the host.
export function fileAudit(path) {
  const file = resolve(path);
  let pending = Promise.resolve();
  return (event) => {
    const line = JSON.stringify(event) + "\n";
    const next = pending.then(async () => {
      await mkdir(dirname(file), { recursive: true, mode: 0o700 });
      await appendFile(file, line, {
        encoding: "utf8",
        mode: 0o600,
        flush: true,
      });
    });
    pending = next.catch(() => {});
    return next;
  };
}
