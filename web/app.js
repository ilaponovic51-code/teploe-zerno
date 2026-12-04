const cafe = window.CAFE;
const byId = id => document.getElementById(id);
const priceFormat = new Intl.NumberFormat("ru-RU");
const formatPrice = price => priceFormat.format(price) + " ₽";

function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content !== undefined) node.textContent = content;
  return node;
}

function setPhoto(image, photo) {
  image.src = photo.image;
  if (photo.focus) image.style.setProperty("--photo-focus", photo.focus);
}

function addControls(group, choices, onChange) {
  const buttons = choices.map(([value, label], index) => {
    const button = element("button", "", label);
    button.type = "button";
    button.setAttribute("aria-pressed", String(index === 0));
    button.addEventListener("click", () => {
      if (button.getAttribute("aria-pressed") === "true") return;
      buttons.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
      onChange(value);
    });
    return button;
  });
  group.replaceChildren(...buttons);
  if (choices.length) onChange(choices[0][0]);
}

function itemTitle(item) {
  const title = element("div", "card-title");
  title.append(element("h3", "", item.name), element("span", "card-price", formatPrice(item.price)));
  return title;
}

function menuCard(item) {
  const card = element("article", "card");
  if (item.image) {
    const photo = element("img");
    photo.alt = "";
    photo.width = 640;
    photo.height = 396;
    photo.loading = "lazy";
    setPhoto(photo, item);
    card.append(photo);
  }
  const content = element("div", "card-content");
  content.append(itemTitle(item), element("p", "card-desc", item.description));
  if (item.mood) content.append(element("p", "card-mood", item.mood));
  const footer = element("div", "card-footer");
  const options = window.CAFE_CART.options(item);
  if (options) content.append(options);
  else if (item.size) footer.append(element("span", "card-size", item.size));
  footer.append(window.CAFE_CART.button(item, options));
  content.append(footer);
  if (item.credit) {
    const source = element("a", "card-photo-source", item.credit.author);
    source.href = item.source;
    source.target = "_blank";
    source.rel = "noopener noreferrer";
    const license = element("a", "card-photo-source", item.credit.license);
    license.href = item.credit.licenseUrl;
    license.target = "_blank";
    license.rel = "noopener noreferrer";
    const note = element("small", "card-photo-credit");
    note.append("Фото: ", source, " · ", license, " · кадрировано");
    content.append(note);
  }
  card.append(content);
  return card;
}

function showMenu(category) {
  const items = cafe.menu.filter(item => item.category === category);
  byId("menu-items").replaceChildren(...items.map(menuCard));
  byId("menu-status").textContent = "Позиций в разделе: " + items.length;
}

function showRecommendations(taste) {
  const items = cafe.menu.filter(item => item.tastes?.includes(taste)).slice(0, 2);
  const cards = items.map(item => {
    const card = element("article");
    const actions = element("div", "recommendation-actions");
    if (item.size) actions.append(element("span", "card-size", item.size));
    actions.append(window.CAFE_CART.button(item));
    card.append(itemTitle(item), element("p", "card-desc", item.description), actions);
    const frame = element("div", "recommendation-frame");
    frame.append(card);
    return frame;
  });
  byId("recommendations").replaceChildren(
    ...cards.length ? cards : [element("article", "", "Сейчас для этого вкуса нет предложений в меню.")]
  );
}

document.title = cafe.name;
document.querySelector('meta[name="description"]').content = cafe.name + ". " + cafe.description;
document.querySelectorAll("[data-cafe-name]").forEach(node => { node.textContent = cafe.name; });

byId("hero-title").textContent = cafe.name;
const heroContact = byId("hero-contact");
const contactCard = byId("site-contact-title").parentElement.cloneNode(true);
contactCard.querySelector("h2").removeAttribute("id");
heroContact.append(contactCard);
heroContact.hidden = false;
const labels = {
  "location-label": cafe.locationLabel,
  "hero-description": cafe.description,
  "hero-hours": cafe.hours,
  "visit-hours": cafe.hours,
  "address": cafe.address,
  "location-note": cafe.locationNote,
  "seasonal-name": cafe.seasonal,
  "demo-notice": cafe.demoNotice
};
Object.entries(labels).forEach(([id, value]) => { byId(id).textContent = value; });

const heroImage = byId("hero-image");
heroImage.alt = cafe.hero.alt;
setPhoto(heroImage, cafe.hero);
const steam = document.querySelector(".steam");
steam.hidden = !cafe.hero.steamLeft || !cafe.hero.steamBottom;
if (!steam.hidden) {
  steam.style.setProperty("--steam-left", cafe.hero.steamLeft);
  steam.style.setProperty("--steam-bottom", cafe.hero.steamBottom);
}

byId("directions").href = cafe.mapUrl;
byId("directions").hidden = !cafe.mapUrl;
if (cafe.phone) {
  const phone = byId("phone");
  phone.textContent = cafe.phone;
  phone.href = "tel:" + cafe.phone.replace(/[^+0-9]/g, "");
  phone.hidden = false;
}

addControls(byId("filters"), cafe.categories, showMenu);
addControls(byId("preferences"), cafe.tastes, showRecommendations);



const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
let pendingArrival;
let arrivalAnimation;

function animateArrival(heading) {
  pendingArrival?.disconnect();
  if (!heading || reduceMotion.matches) return;

  const observer = new IntersectionObserver(entries => {
    if (!entries[0].isIntersecting) return;
    observer.disconnect();
    arrivalAnimation?.cancel();
    arrivalAnimation = heading.animate(
      [{ opacity: 0.58, transform: "translateY(9px)" }, { opacity: 1, transform: "translateY(0)" }],
      { duration: 440, easing: "cubic-bezier(.2,.7,.25,1)" }
    );
  }, { rootMargin: "0px 0px -16% 0px", threshold: 0.2 });
  observer.observe(heading);
  pendingArrival = observer;
}

document.addEventListener("click", event => {
  if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const anchor = event.target.closest("a[href^='#']");
  if (!anchor) return;
  const id = anchor.getAttribute("href").slice(1);
  const heading = id === "top" ? byId("hero-title") : byId(id)?.querySelector("h2");
  animateArrival(heading);
});

function showWelcome() {

  const dialog = byId("welcome");
  if (typeof dialog.showModal !== "function") return;

  byId("welcome-name").textContent = "в «" + cafe.name + "»";
  const video = byId("welcome-video");
  let leaving = false;

  function finish() {
    if (leaving) return;
    leaving = true;
    video.pause();
    const close = () => {
      dialog.close();
      document.body.classList.remove("welcome-open");
      dialog.classList.remove("is-leaving");
      if (location.hash && !location.hash.startsWith("#order=")) {
        history.replaceState(history.state, "", location.pathname + location.search);
      }
      window.scrollTo({ top: 0, behavior: "instant" });
      if (!byId("cart").open) byId("main").focus({ preventScroll: true });
      animateArrival(byId("hero-title"));
    };
    if (reduceMotion.matches) {
      close();
      return;
    }
    dialog.classList.add("is-leaving");
    const fade = dialog.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 460, easing: "cubic-bezier(.35,0,.3,1)", fill: "forwards" });
    fade.finished.then(() => {
      fade.cancel();
      close();
    }, close);
  }

  const playback = byId("welcome-playback");
  function playVideo() {
    if (!video.hasAttribute("src")) video.src = video.dataset.src;
    video.play().catch(() => {
      playback.hidden = false;
      playback.textContent = "Воспроизвести видео";
    });
  }
  video.addEventListener("play", () => {
    playback.hidden = false;
    playback.textContent = "Пауза";
  });
  video.addEventListener("pause", () => {
    playback.textContent = video.ended ? "Повторить видео" : "Продолжить видео";
  });
  video.addEventListener("ended", () => {
    playback.textContent = "Повторить видео";
  });
  playback.addEventListener("click", event => {
    event.stopPropagation();
    if (video.paused) {
      if (video.ended) video.currentTime = 0;
      playVideo();
    } else {
      video.pause();
    }
  });

  dialog.addEventListener("click", finish);
  dialog.addEventListener("cancel", event => {
    event.preventDefault();
    finish();
  });

  function open() {
    if (dialog.open) return;
    leaving = false;
    if (video.readyState) video.currentTime = 0;
    window.scrollTo({ top: 0, behavior: "instant" });
    dialog.showModal();
    document.body.classList.add("welcome-open");
    if (reduceMotion.matches) {
      playback.hidden = false;
      playback.textContent = "Воспроизвести видео";
    } else {
      playVideo();
    }
  }

  window.addEventListener("pageshow", event => { if (event.persisted) open(); });
  open();
}

showWelcome();

function enableDesktopScrollBlur() {
  const handheld = navigator.userAgentData?.mobile || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  if (handheld) return;
  const desktop = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
  let clearFrame;

  function stop() {
    cancelAnimationFrame(clearFrame);
    document.body.classList.remove("desktop-scrolling");
  }

  window.addEventListener("scroll", () => {
    if (!desktop.matches) return;
    document.body.classList.add("desktop-scrolling");
    cancelAnimationFrame(clearFrame);
    // Keep the layer for the moving frame, then clear it if no new scroll arrives.
    clearFrame = requestAnimationFrame(() => { clearFrame = requestAnimationFrame(stop); });
  }, { passive: true });

  document.addEventListener("scrollend", stop);
  desktop.addEventListener("change", stop);
  window.addEventListener("pagehide", stop);
}

enableDesktopScrollBlur();
