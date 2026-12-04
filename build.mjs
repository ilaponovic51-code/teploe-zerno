import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import vm from "node:vm";

const context = { window: {} };
vm.runInNewContext(await readFile("web/cafe-data.js", "utf8"), context);
vm.runInNewContext(await readFile("web/order-options.js", "utf8"), context);
const menu = context.window.CAFE.menu.flatMap(item => context.cafeVariants(item).map(option => [
  item.category + ":" + item.name + option.suffix, {
    name: item.name, price: option.price,
    variant: [option.size, option.milk, option.shot && "Доп. эспрессо"].filter(Boolean).join(" · ")
  }
]));
if (new Set(menu.map(([id]) => id)).size !== menu.length) throw new Error("Duplicate menu IDs");
const worker = await readFile("server/orders.mjs", "utf8");
await mkdir("dist/server", { recursive: true });
await Promise.all(["owner.html", "owner.css", "owner.js"].map(file =>
  rm("dist/client/" + file, { force: true })
));
await cp("web", "dist/client", { recursive: true });
await writeFile("dist/server/index.js", worker.replace("/* BUILD_CATALOG */ []", JSON.stringify(menu)));
await writeFile("dist/server/wrangler.json", JSON.stringify({
  main: "index.js",
  assets: { directory: "../client", binding: "ASSETS", run_worker_first: ["/api/*"] }
}));
