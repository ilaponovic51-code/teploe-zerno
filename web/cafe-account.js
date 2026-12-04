(() => {
  const id = name => document.getElementById(name);
  const form = id("account-form");
  const feedback = id("account-feedback");
  const labels = { new: "Принят", preparing: "Готовится", ready: "Готов к выдаче", issued: "Выдан" };
  const time = new Intl.DateTimeFormat("ru-RU", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Moscow" });
  async function refresh() {
    try {
      const response = await fetch("/api/account");
      if (!response.ok) return;
      const { phone, points } = await response.json();
      id("account-guest").hidden = Boolean(phone);
      id("account-member").hidden = !phone;
      id("account-summary").textContent = phone ? "Бонусные баллы · " + points : "Вход по телефону и бонусы";
      id("account-balance").textContent = phone ? phone + " · Баланс: " + points + " баллов" : "";
    } catch {}
  }

  async function changeAccount(path, data) {
    feedback.textContent = "";
    try {
      const response = await fetch("/api/account/" + path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      if (!response.ok) throw new Error((await response.json()).error);
      form.reset();
      await refresh();
    } catch (error) {
      feedback.textContent = error.message || "Не удалось связаться с сайтом.";
    }
  }

  form.addEventListener("submit", async event => {
    event.preventDefault();
    const fields = new FormData(form);
    const button = form.querySelector("button");
    button.disabled = true;
    try {
      await changeAccount("login", { phone: fields.get("phone").replace(/[\s()-]/g, ""), code: fields.get("code").trim() });
    } finally { button.disabled = false; }
  });
  id("account-logout").addEventListener("click", () => changeAccount("logout", {}));

  window.CAFE_ACCOUNT = {
    refresh,
    status: value => labels[value] ?? value,
    pickup: value => value ? time.format(new Date(value)) + " (МСК)" : "По готовности"
  };
})();