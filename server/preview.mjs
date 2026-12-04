import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { DatabaseSync } from "node:sqlite";
import { Readable } from "node:stream";
import { resolve, sep, extname } from "node:path";
import worker from "../dist/server/index.js";

const root = resolve("dist/client");
const db = new DatabaseSync(".local-orders.sqlite");
db.exec((await readFile("drizzle/0000_cafe_orders.sql", "utf8")).replace("CREATE TABLE", "CREATE TABLE IF NOT EXISTS"));
if (!db.prepare("PRAGMA table_info(cafe_orders)").all().some(column => column.name === "pickup_at")) {
  const migration = await readFile("drizzle/0001_pickup_rewards.sql", "utf8");
  db.exec("BEGIN;\n" + migration + "\nCOMMIT;");
}
if (!db.prepare("PRAGMA table_info(cafe_orders)").all().some(column => column.name === "order_mode")) {
  const migration = await readFile("drizzle/0002_order_mode.sql", "utf8");
  db.exec("BEGIN;\n" + migration + "\nCOMMIT;");
}
const types = {
  ".png": "image/png",
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8", ".jpg": "image/jpeg", ".mp4": "video/mp4"
};
const env = {
  CAFE_STAFF_KEY: process.env.CAFE_STAFF_KEY,
  CAFE_OWNER_KEY: process.env.CAFE_OWNER_KEY,
  DB: {
    prepare(sql) {
      const statement = db.prepare(sql);
      return {
        bind(...args) {
          return { run: () => statement.run(...args), first: () => statement.get(...args), all: () => ({ results: statement.all(...args) }) };
        }
      };
    }
  },
  ASSETS: {
    async fetch(request) {
      const pathname = decodeURIComponent(new URL(request.url).pathname);
      const file = resolve(root, "." + (pathname === "/" ? "/index.html" : pathname));
      if (!file.startsWith(root + sep)) return new Response(null, { status: 404 });
      try {
        return new Response(await readFile(file), {
          headers: { "Content-Type": types[extname(file)] || "application/octet-stream" }
        });
      } catch { return new Response(null, { status: 404 }); }
    }
  }
};
const port = Number(process.env.CAFE_PORT || 8851);
createServer(async (incoming, outgoing) => {
  const options = { method: incoming.method, headers: incoming.headers };
  if (incoming.method !== "GET" && incoming.method !== "HEAD") {
    options.body = Readable.toWeb(incoming);
    options.duplex = "half";
  }
  try {
    const response = await worker.fetch(new Request("http://127.0.0.1:" + port + incoming.url, options), env);
    outgoing.writeHead(response.status, [...response.headers].flat());
    if (response.body) Readable.fromWeb(response.body).pipe(outgoing);
    else outgoing.end();
  } catch {
    outgoing.writeHead(500).end();
  }
}).listen(port, "127.0.0.1", () => process.stdout.write("http://127.0.0.1:" + port + "/\n"));
