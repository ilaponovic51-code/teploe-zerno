(() => {
  const id = name => document.getElementById(name);
  const catalog = new Map(window.CAFE.menu.flatMap(item => cafeVariants(item).map(option => [itemId(item) + option.suffix, option])));
  const dialog = id("cart");
  const opener = id("cart-open");
  const closeButton = id("cart-close");
  const list = id("cart-items");
  const submit = id("cart-submit");
  const clear = id("cart-clear");
  const feedback = id("cart-message");
  const currency = new Intl.NumberFormat("ru-RU");
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const key = "teploe-zerno.cart.v1";
  const maxQuantity = 20;
  const maxDistinctItems = 40;
  let cart = loadCart();
  let pendingOrder;
  let receipt;
  let busy = false;
  let closing = false;
  let checkoutError = "";
  let previousFocus;
  const pickup = id("cart-pickup");
  const modePrompt = id("cart-mode");
  const editMode = id("cart-edit-mode");
  const cartBody = id("cart-body");
  const summary = id("cart-summary");
  let orderMode = "takeaway";
  let choosingMode = true;
  const trackKey = "teploe-zerno.order.v1";
  let lastOrder;
  try { lastOrder = localStorage.getItem(trackKey); } catch {}
  const account = window.CAFE_ACCOUNT;

  function itemId(item) { return item.category + ":" + item.name; }
  function money(value) { return currency.format(value) + " ₽"; }

  function loadCart() {
    try {
      const saved = JSON.parse(localStorage.getItem(key) || "[]");
      if (!Array.isArray(saved)) return new Map();
      return new Map(saved.filter(entry => Array.isArray(entry) && catalog.has(entry[0]) &&
        Number.isInteger(entry[1]) && entry[1] > 0 && entry[1] <= maxQuantity));
    } catch {
      return new Map();
    }
  }

  function saveCart() {
    try { localStorage.setItem(key, JSON.stringify([...cart])); } catch {}
  }

  function node(tag, className, text) {
    const result = document.createElement(tag);
    if (className) result.className = className;
    if (text !== undefined) result.textContent = text;
    return result;
  }

  function quantityButton(itemKey, name, amount, direction) {
    const button = node("button", "cart-quantity-button", direction > 0 ? "+" : "−");
    button.type = "button";
    button.dataset.key = itemKey;
    button.dataset.direction = direction;
    button.setAttribute("aria-label", (direction > 0 ? "Добавить " : "Убрать ") + name);
    button.disabled = busy || (direction > 0 && amount >= maxQuantity);
    return button;
  }

  function cartRow(itemKey, amount) {
    const item = catalog.get(itemKey);
    const row = node("li", "cart-row");
    const image = node(item.image ? "img" : "span", "cart-image");
    if (item.image) image.src = item.image;
    image.alt = "";
    image.width = 62;
    image.height = 62;
    const info = node("div", "cart-row-info");
    info.append(node("strong", "", item.name), node("span", "", money(item.price * amount)));
    const variant = [item.size, item.milk, item.shot && "Доп. эспрессо"].filter(Boolean).join(" · ");
    if (variant) info.insertBefore(node("small", "", variant), info.lastChild);
    const controls = node("div", "cart-quantity");
    controls.append(quantityButton(itemKey, item.name, amount, -1),
      node("span", "", amount), quantityButton(itemKey, item.name, amount, 1));
    row.append(image, info, controls);
    return row;
  }

  function draw() {
    let count = 0;
    let sum = 0;
    for (const [itemKey, amount] of cart) {
      count += amount;
      sum += catalog.get(itemKey).price * amount;
    }
    id("cart-count").textContent = count;
    opener.setAttribute("aria-label", count ? "Корзина, позиций: " + count : "Корзина пуста");
    id("cart-total").textContent = money(sum);
    document.querySelectorAll("[data-add-to-cart]").forEach(button => {
      const amount = cart.get(button.dataset.addToCart) || 0;
      button.textContent = amount ? "Добавить ещё · " + amount : "В корзину";
      button.disabled = busy || amount >= maxQuantity;
    });

    const showMode = choosingMode && !receipt;
    modePrompt.hidden = !showMode;
    cartBody.hidden = Boolean(showMode);
    editMode.hidden = Boolean(receipt);
    editMode.disabled = busy;
    editMode.textContent = (orderMode === "dine-in" ? "Здесь" : "С собой") + " · Изменить";
    id("cart-receipt").hidden = !receipt;
    summary.hidden = !count || Boolean(receipt || showMode);
    id("cart-pickup-field").hidden = orderMode === "dine-in";
    id("cart-empty").hidden = Boolean(count || receipt);
    clear.hidden = !count || Boolean(receipt);
    clear.disabled = busy;
    submit.disabled = busy || !count;
    pickup.disabled = busy;
    id("cart-last-order").hidden = !lastOrder || Boolean(receipt);
    submit.textContent = busy ? "Оформляем…" :
      orderMode === "dine-in" ? "Оформить заказ в зале" : "Оформить самовывоз";
    feedback.textContent = checkoutError;
    list.hidden = !count || Boolean(receipt);
    const focused = document.activeElement;
    const focusKey = focused?.dataset.key;
    const focusDirection = focused?.dataset.direction;
    if (dialog.open) {
      list.replaceChildren(...[...cart].map(([itemKey, amount]) => cartRow(itemKey, amount)));
      if (focusKey) {
        const button = [...list.querySelectorAll("button")].find(candidate =>
          candidate.dataset.key === focusKey && candidate.dataset.direction === focusDirection && !candidate.disabled);
        (button || (cart.size ? clear : closeButton)).focus({ preventScroll: true });
      }
    }
  }

  function change(itemKey, direction) {
    if (busy || !catalog.has(itemKey)) return;
    const amount = (cart.get(itemKey) || 0) + direction;
    if (amount > maxQuantity || (!cart.has(itemKey) && cart.size >= maxDistinctItems)) return;
    if (amount > 0) cart.set(itemKey, amount);
    else cart.delete(itemKey);
    pendingOrder = undefined;
    receipt = undefined;
    checkoutError = "";
    saveCart();
    draw();
    id("cart-announcement").textContent = catalog.get(itemKey).name + ". В корзине: " + Math.max(0, amount) + ".";
    return true;
  }

  function flyToCart(button, item) {
    if (reduceMotion.matches || !item.image || typeof button.animate !== "function") return;

    const cartIcon = opener.querySelector("svg") || opener;
    const target = cartIcon.getBoundingClientRect();
    const photo = button.closest(".card")?.querySelector("img")?.getBoundingClientRect();
    const start = photo && photo.top > target.bottom && photo.bottom <= innerHeight
      ? photo
      : button.getBoundingClientRect();
    const x = start.left + start.width / 2;
    const y = start.top + start.height / 2;
    const endX = target.left + target.width / 2;
    const endY = Math.max(12, target.top + target.height / 2);
    const midX = x + (endX - x) * .46;
    const midY = Math.max(36, y + (endY - y) * .59 - 26);

    const image = node("img", "cart-flight");
    image.src = item.image;
    image.alt = "";
    image.setAttribute("aria-hidden", "true");
    document.body.append(image);

    const at = (left, top, size, angle) =>
      "translate3d(" + (left - 32) + "px, " + (top - 32) + "px, 0) rotate(" + angle + "deg) scale(" + size + ")";
    const flight = image.animate([
      { transform: at(x, y, 1, -8), opacity: 1 },
      { transform: at(midX, midY, .79, 10), opacity: 1, offset: .48 },
      { transform: at(endX, endY, .14, 23), opacity: 0 }
    ], { duration: 640, easing: "cubic-bezier(.26,.65,.38,1)" });

    flight.finished.then(() => {
      image.remove();
      if (!reduceMotion.matches && target.bottom > 0) {
        cartIcon.animate([
          { transform: "scale(1)" },
          { transform: "scale(1.24)", offset: .42 },
          { transform: "scale(1)" }
        ], { duration: 240, easing: "ease-out" });
      }
    }, () => image.remove());
  }

  function openCart(askMode = true) {
    if (dialog.open || closing) return;
    previousFocus = document.activeElement;
    choosingMode = askMode && !busy && !receipt;
    draw();
    dialog.showModal();
    document.body.classList.add("cart-open");
    draw();
    (choosingMode ? id("cart-mode-title") : closeButton).focus({ preventScroll: true });
    account.refresh();
  }

  function chooseOrderMode(mode) {
    if (busy) return;
    if (orderMode !== mode) pendingOrder = undefined;
    orderMode = mode;
    choosingMode = false;
    draw();
    editMode.focus({ preventScroll: true });
    if (reduceMotion.matches || typeof cartBody.animate !== "function") return;
    for (const panel of [cartBody, summary]) {
      if (!panel.hidden) panel.animate(
        [{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "translateY(0)" }],
        { duration: 300, easing: "cubic-bezier(.2,.7,.25,1)" }
      );
    }
  }

  function closeCart() {
    if (closing || !dialog.open) return;
    closing = true;
    const done = () => {
      dialog.close();
      document.body.classList.remove("cart-open");
      dialog.classList.remove("cart-closing");
      closing = false;
      if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
    };
    if (reduceMotion.matches || typeof dialog.animate !== "function") {
      done();
      return;
    }
    dialog.classList.add("cart-closing");
    const slide = dialog.animate([{ transform: "translateX(0)" }, { transform: "translateX(103%)" }],
      { duration: 230, easing: "cubic-bezier(.4,0,1,1)", fill: "forwards" });
    slide.finished.then(() => {
      done();
      slide.cancel();
    }, done);
  }

  async function placeOrder() {
    if (busy || choosingMode || !cart.size) return;
    if (!pendingOrder) {
      pendingOrder = {
        id: crypto.randomUUID(), mode: orderMode,
        minutes: orderMode === "takeaway" ? Number(pickup.value) : undefined,
        items: [...cart].map(([id, quantity]) => ({ id, quantity }))
      };
    }
    busy = true;
    checkoutError = "";
    draw();
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(pendingOrder),
        signal: AbortSignal.timeout(12000)
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || typeof data.number !== "string") {
        throw new Error(data.error || "Заказ сейчас не удалось сохранить. Попробуй ещё раз.");
      }

      showReceipt(data);
      lastOrder = data.id;
      try { localStorage.setItem(trackKey, lastOrder); } catch {}
      cart.clear();
      saveCart();
      pendingOrder = undefined;


    } catch (error) {
      checkoutError = error.name === "TypeError" || error.name === "TimeoutError"
        ? "Связь с сайтом прервалась. Корзина сохранена, попробуй ещё раз."
        : error.message;
    } finally {
      busy = false;
      draw();
      if (dialog.open && receipt) id("cart-receipt-title").focus({ preventScroll: true });
    }
  }

  function showReceipt(data) {
    receipt = data;
    choosingMode = false;
    id("cart-order-number").textContent = "Демо-заказ № " + data.number;
    id("cart-order-total").textContent = money(data.total);
    id("cart-order-pickup").textContent = data.mode === "dine-in"
      ? "Заказ в кофейне"
      : "Самовывоз: " + account.pickup(data.pickupAt);
    const status = "Статус: " + account.status(data.status);
    if (id("cart-order-status").textContent !== status) id("cart-order-status").textContent = status;
    id("cart-order-track").href = "./#order=" + data.id;
  }

  async function track(orderId, silent = false) {
    if (!/^[\da-f-]{36}$/.test(orderId || "")) return;
    try {
      const response = await fetch("/api/orders/" + orderId, { signal: AbortSignal.timeout(8000) });
      if (!response.ok) throw new Error();
      const data = await response.json();
      if (silent && receipt?.id !== orderId) return;
      showReceipt(data);
      if (!silent) openCart(false);
      draw();
      if (data.status === "issued") account.refresh();
    } catch {
      if (!silent) {
        choosingMode = false;
        openCart(false);
        draw();
        id("cart-tracking-feedback").textContent = "Не удалось загрузить статус. Попробуй ещё раз.";
      }
    }
  }

  function field(group, name, label, values) {
    if (values.length < 2) return;
    const wrapper = node("label", "checkout-control", label);
    const select = node("select");
    select.name = name;
    for (const [value, text] of values) {
      const option = node("option", "", text);
      option.value = value;
      select.append(option);
    }
    wrapper.append(select);
    group.append(wrapper);
  }

  window.CAFE_CART = {
    options(item) {
      const variants = cafeVariants(item);
      if (variants.length < 2) return null;
      const group = node("div", "drink-options");
      const volumes = [...new Set(variants.map(variant => variant.size))];
      field(group, "size", "Объём", volumes.map((size, index) =>
        [size, size + (index ? " (+" + money(index * 50) + ")" : "")]));
      if (variants.some(variant => variant.milk)) {
        field(group, "milk", "Молоко", [["", "Классическое"], ["Овсяное молоко", "Овсяное (+40 ₽)"]]);
      }
      if (variants.some(variant => variant.shot)) {
        field(group, "shot", "Эспрессо", [["0", "По рецепту"], ["1", "Доп. шот (+50 ₽)"]]);
      }
      return group;
    },
    button(item, options) {
      const itemKey = itemId(item);
      const amount = cart.get(itemKey) || 0;
      const button = node("button", "card-order", amount ? "Добавить ещё · " + amount : "В корзину");
      button.type = "button";
      button.setAttribute("aria-label", "Добавить в корзину: " + item.name);
      button.dataset.addToCart = itemKey;
      button.disabled = busy || amount >= maxQuantity;
      button.addEventListener("click", () => {
        if (change(button.dataset.addToCart, 1)) flyToCart(button, item);
      });
      if (options) options.addEventListener("change", () => {
        const get = name => options.querySelector('[name="' + name + '"]')?.value;
        const variant = cafeVariants(item).find(candidate =>
          candidate.size === (get("size") || item.size) &&
          candidate.milk === (get("milk") || "") && candidate.shot === (get("shot") === "1"));
        if (!variant) return;
        button.dataset.addToCart = itemKey + variant.suffix;
        button.closest(".card").querySelector(".card-price").textContent = money(variant.price);
        const quantity = cart.get(button.dataset.addToCart) || 0;
        button.textContent = quantity ? "Добавить ещё · " + quantity : "В корзину";
        button.disabled = busy || quantity >= maxQuantity;
      });
      return button;
    }
  };

  opener.addEventListener("click", () => openCart());
  modePrompt.addEventListener("click", event => {
    const button = event.target.closest("button[data-order-mode]");
    if (button) chooseOrderMode(button.dataset.orderMode);
  });
  editMode.addEventListener("click", () => {
    if (busy) return;
    choosingMode = true;
    draw();
    id("cart-mode-title").focus({ preventScroll: true });
  });
  closeButton.addEventListener("click", closeCart);
  id("cart-back").addEventListener("click", closeCart);
  id("cart-new-order").addEventListener("click", () => {
    receipt = undefined;
    draw();
    closeCart();
  });
  dialog.addEventListener("cancel", event => {
    event.preventDefault();
    closeCart();
  });
  dialog.addEventListener("click", event => { if (event.target === dialog) closeCart(); });
  list.addEventListener("click", event => {
    const button = event.target.closest("button[data-direction]");
    if (button) change(button.dataset.key, Number(button.dataset.direction));
  });
  clear.addEventListener("click", () => {
    if (busy) return;
    cart.clear();
    pendingOrder = undefined;
    checkoutError = "";
    saveCart();
    draw();
    closeButton.focus();
  });
  submit.addEventListener("click", placeOrder);
  pickup.addEventListener("change", () => { if (!busy) pendingOrder = undefined; });
  id("cart-last-order").addEventListener("click", () => track(lastOrder));
  const welcome = id("welcome");
  function trackFromLink() {
    if (!welcome.open && location.hash.startsWith("#order=")) track(location.hash.slice(7));
  }
  window.addEventListener("hashchange", trackFromLink);
  welcome.addEventListener("close", trackFromLink);
  if (typeof welcome.showModal !== "function") trackFromLink();
  setInterval(() => {
    if (dialog.open && receipt && receipt.status !== "issued") track(receipt.id, true);
    if (dialog.open && id("account-summary").parentElement.open) account.refresh();
  }, 5000);
  draw();
})();
