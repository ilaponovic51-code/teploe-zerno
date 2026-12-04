const catalog = new Map(/* BUILD_CATALOG */ []);
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const statusNext = new Map([["new", "preparing"], ["preparing", "ready"], ["ready", "issued"]]);
const invalid = "Проверь данные и попробуй ещё раз.";
const demoPhone = /^\+700000000\d{2}$/;

function json(data, status = 200, headers = {}) {
  return Response.json(data, { status, headers: { "Cache-Control": "no-store", ...headers } });
}
function bad(error = invalid, status = 400) { return json({ error }, status); }
function query(env, sql, ...args) { return env.DB.prepare(sql).bind(...args); }
function now() { return new Date().toISOString(); }

async function parseBody(request) {
  if (!request.headers.get("Content-Type")?.startsWith("application/json") || !request.body) return null;
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let bytes = 0;
  let text = "";
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    bytes += value.byteLength;
    if (bytes > 16000) { await reader.cancel(); return null; }
    text += decoder.decode(value, { stream: true });
  }
  text += decoder.decode();
  try {
    const data = JSON.parse(text);
    return data && typeof data === "object" && !Array.isArray(data) ? data : null;
  } catch { return null; }
}

function sessionHandle(request) {
  return request.headers.get("Cookie")?.match(/(?:^|;\s*)cafe_session=([^;]+)/)?.[1];
}
async function accountPhone(request, env) {
  const handle = sessionHandle(request);
  if (!handle || !uuid.test(handle)) return null;
  const row = await query(env, "SELECT phone FROM cafe_sessions WHERE handle = ? AND expires_at > ?", handle, now()).first();
  return row?.phone ?? null;
}
function sessionCookie(request, handle, age) {
  const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
  return { "Set-Cookie": "cafe_session=" + handle + "; Path=/; HttpOnly; SameSite=Lax; Max-Age=" + age + secure };
}

async function account(request, env, pathname) {
  if (pathname === "/api/account" && request.method === "GET") {
    const phone = await accountPhone(request, env);
    if (!phone) return json({ phone: null, points: 0 });
    const row = await query(env, "SELECT COALESCE(SUM(CAST(total_rub / 10 AS INTEGER)), 0) AS points FROM cafe_orders WHERE phone = ? AND status = 'issued'", phone).first();
    return json({ phone, points: row.points });
  }
  if (request.method !== "POST") return bad(invalid, 405);
  if (pathname === "/api/account/logout") {
    const handle = sessionHandle(request);
    if (handle && uuid.test(handle)) await query(env, "DELETE FROM cafe_sessions WHERE handle = ?", handle).run();
    return json({ ok: true }, 200, sessionCookie(request, "", 0));
  }
  if (pathname !== "/api/account/login") return bad(invalid, 404);
  const data = await parseBody(request);
  if (!demoPhone.test(data?.phone ?? "") || data.code !== "246810") return bad("Укажи тестовый номер и код из подсказки.");
  const handle = crypto.randomUUID();
  const age = 30 * 24 * 60 * 60;
  const expires = new Date(Date.now() + age * 1000).toISOString();
  await query(env, "DELETE FROM cafe_sessions WHERE expires_at <= ?", now()).run();
  await query(env, "INSERT INTO cafe_sessions VALUES (?, ?, ?)", handle, data.phone, expires).run();
  return json({ ok: true }, 200, sessionCookie(request, handle, age));
}

function orderSummary(order) {
  return {
    id: order.id, number: order.id.slice(0, 12).replace("-", "").toUpperCase(),
    total: order.total_rub, createdAt: order.created_at, pickupAt: order.pickup_at, mode: order.order_mode,
    status: order.status
  };
}

async function createOrder(request, env) {
  const data = await parseBody(request);
  const mode = data?.mode ?? "takeaway";
  const minutes = data?.minutes ?? 15;
  if (!data || typeof data.id !== "string" || !uuid.test(data.id) || !Array.isArray(data.items)
    || !data.items.length || data.items.length > 40 || !["takeaway", "dine-in"].includes(mode)
    || (mode === "takeaway" && ![0, 15, 30, 45, 60].includes(minutes))) return bad();

  const seen = new Set();
  const items = [];
  for (const line of data.items) {
    const product = typeof line?.id === "string" && catalog.get(line.id);
    if (!product || seen.has(line.id) || !Number.isInteger(line.quantity)
      || line.quantity < 1 || line.quantity > 20) return bad();
    seen.add(line.id);
    items.push({ id: line.id, name: product.name, variant: product.variant, price: product.price, quantity: line.quantity });
  }
  items.sort((a, b) => a.id.localeCompare(b.id, "ru"));
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const pickup = mode === "dine-in" || minutes === 0 ? null : new Date(Date.now() + minutes * 60_000).toISOString();
  const phone = await accountPhone(request, env);
  await query(env, "INSERT INTO cafe_orders (id, contents, total_rub, created_at, pickup_at, phone, order_mode) VALUES (?, ?, ?, ?, ?, ?, ?) ON CONFLICT(id) DO NOTHING",
    data.id, JSON.stringify(items), total, now(), pickup, phone, mode).run();
  const saved = await query(env, "SELECT * FROM cafe_orders WHERE id = ?", data.id).first();
  const quantities = list => JSON.stringify(list.map(({ id, quantity }) => [id, quantity]));
  if (saved.phone !== phone || saved.order_mode !== mode || quantities(JSON.parse(saved.contents)) !== quantities(items)) {
    return bad("Обнови корзину и оформи заказ заново.", 409);
  }
  return json(orderSummary(saved));
}

async function ownerOrders(request, env) {
  if (!env.CAFE_DEVICE_KEY || request.headers.get("X-Cafe-Device-Key") !== env.CAFE_DEVICE_KEY) {
    return bad("Открой кабинет на компьютере владельца.", 403);
  }
  if (!env.CAFE_OWNER_KEY || request.headers.get("Authorization") !== "Bearer " + env.CAFE_OWNER_KEY) {
    return bad("Проверь код владельца.", 401);
  }
  if (request.method !== "GET") return bad(invalid, 405);

  const params = new URL(request.url).searchParams;
  const before = params.get("before");
  const olderId = params.get("id");
  const hasCursor = before !== null || olderId !== null;
  if (hasCursor && (!before || !Number.isFinite(Date.parse(before)) || !olderId || !uuid.test(olderId))) {
    return bad("Не удалось открыть следующую страницу.");
  }
  const filter = hasCursor ? " WHERE (created_at, id) < (?, ?)" : "";
  const args = hasCursor ? [before, olderId] : [];
  const { results } = await query(env,
    "SELECT id, contents, total_rub, created_at, pickup_at, order_mode, status FROM cafe_orders" +
    filter + " ORDER BY created_at DESC, id DESC LIMIT 26", ...args).all();
  const page = results.slice(0, 25);
  const last = page.at(-1);
  return json({
    orders: page.map(order => ({ ...orderSummary(order), items: JSON.parse(order.contents) })),
    next: results.length > page.length ? { before: last.created_at, id: last.id } : null
  });
}

async function staff(request, env, pathname) {
  if (!env.CAFE_STAFF_KEY || request.headers.get("Authorization") !== "Bearer " + env.CAFE_STAFF_KEY) {
    return bad("Проверь код доступа бариста.", 401);
  }
  if (pathname === "/api/staff/orders" && request.method === "GET") {
    const { results } = await query(env,
      "SELECT * FROM cafe_orders WHERE status <> 'issued' ORDER BY COALESCE(pickup_at, created_at) LIMIT 100").all();
    return json(results.map(order => ({ ...orderSummary(order), items: JSON.parse(order.contents) })));
  }
  const id = pathname.slice("/api/staff/orders/".length);
  if (!pathname.startsWith("/api/staff/orders/") || !uuid.test(id) || request.method !== "POST") return bad(invalid, 404);
  const data = await parseBody(request);
  const next = statusNext.get(data?.status);
  if (!next) return bad();
  await query(env, "UPDATE cafe_orders SET status = ? WHERE id = ? AND status = ?", next, id, data.status).run();
  const order = await query(env, "SELECT * FROM cafe_orders WHERE id = ?", id).first();
  if (!order) return bad("Заказ не найден.", 404);
  return json(orderSummary(order));
}

export default {
  async fetch(request, env) {
    const { pathname, origin } = new URL(request.url);
    if (!pathname.startsWith("/api/")) return env.ASSETS.fetch(request);
    const suppliedOrigin = request.headers.get("Origin");
    if (request.method !== "GET" && suppliedOrigin && suppliedOrigin !== origin) return bad(invalid, 403);
    try {
      if (pathname === "/api/account" || pathname.startsWith("/api/account/")) return await account(request, env, pathname);
      if (pathname === "/api/owner/orders") return await ownerOrders(request, env);
      if (pathname.startsWith("/api/staff/")) return await staff(request, env, pathname);
      if (pathname === "/api/orders" && request.method === "POST") return await createOrder(request, env);
      const id = pathname.slice("/api/orders/".length);
      if (pathname.startsWith("/api/orders/") && uuid.test(id) && request.method === "GET") {
        const order = await query(env, "SELECT id, total_rub, pickup_at, created_at, status, order_mode FROM cafe_orders WHERE id = ?", id).first();
        return order ? json(orderSummary(order)) : bad("Заказ не найден.", 404);
      }
      return bad(invalid, 404);
    } catch (error) {
      console.error("Cafe request failed", error.message);
      return bad("Сервис временно недоступен. Попробуй ещё раз.", 503);
    }
  }
};