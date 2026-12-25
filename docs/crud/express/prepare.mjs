import { closeSync, openSync } from "node:fs";
// SQLite needs a file before schema introspection on some Windows installations.
closeSync(openSync("prisma/orders.db", "a"));
