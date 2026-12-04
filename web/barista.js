const login = document.getElementById("staff-login");
const logout = document.getElementById("staff-logout");
const feedback = document.getElementById("staff-feedback");
const orders = document.getElementById("staff-orders");
const workflow = {
  new: ["Принят", "Начать готовить"],
  preparing: ["Готовится", "Заказ готов"],
  ready: ["Готов к выдаче", "Выдать заказ"]
};
const time = new Intl.DateTimeFormat("ru-RU", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Moscow" });
let key = "";
let lastOrders = "";
let busy = false;

function el(tag, value) {
  const node = document.createElement(tag);
  node.textContent = value;
  return node;
}

async function request(path = "", body) {
  const headers = { Authorization: "Bearer " + key };
  const options = { headers, signal: AbortSignal.timeout(10000) };
  if (body) {
    headers["Content-Type"] = "application/json";
    options.method = "POST";
    options.body = JSON.stringify(body);
  }
  const response = await fetch("/api/staff/orders" + path, options);
  const data = await response.json();
  if (!response.ok) throw new Error(data.error);
  return data;
}

function orderCard(order) {
  const card = el("article", "");
  card.className = "staff-order";
  const [status, action] = workflow[order.status];
  const pickupLabel = order.pickupAt
    ? "Самовывоз в " + time.format(new Date(order.pickupAt)) + " (МСК)"
    : "Самовывоз по готовности";
  const modeLabel = order.mode === "dine-in" ? "Заказ в зале" : pickupLabel;
  card.append(el("h2", "Заказ № " + order.number), el("p", status + " · " + modeLabel));
  const list = el("ul", "");
  for (const item of order.items) {
    list.append(el("li", item.quantity + " × " + item.name + (item.variant ? " · " + item.variant : "")));
  }
  const button = el("button", action);
  button.className = "button button-dark";
  button.type = "button";
  button.addEventListener("click", async () => {
    if (busy) return;
    button.disabled = true;
    busy = true;
    try { await request("/" + order.id, { status: order.status }); }
    catch (error) { feedback.textContent = error.message; }
    finally { busy = false; button.disabled = false; }
    await refresh();
  });
  card.append(list, el("p", "Итого " + order.total + " ₽"), button);
  return card;
}

async function refresh() {
  if (!key || busy) return;
  const requestedKey = key;
  busy = true;
  try {
    const data = await request();
    if (requestedKey !== key) return;
    const serialized = JSON.stringify(data);
    if (lastOrders !== serialized) {
      orders.replaceChildren(...(data.length ? data.map(orderCard) : [el("p", "Активных заказов пока нет.")]));
      lastOrders = serialized;
    }
    login.hidden = true;
    logout.hidden = false;
    feedback.textContent = "";
  } catch (error) {
    if (requestedKey === key) feedback.textContent = error.message || "Связь с сайтом прервалась.";
  } finally { busy = false; }
}

login.addEventListener("submit", async event => {
  event.preventDefault();
  key = new FormData(login).get("key").trim();
  login.reset();
  await refresh();
  if (!login.hidden) key = "";
});
logout.addEventListener("click", () => {
  key = "";
  lastOrders = "";
  orders.replaceChildren();
  feedback.textContent = "";
  login.hidden = false;
  logout.hidden = true;
  login.querySelector("input").focus();
});
setInterval(refresh, 6000);