const productionDomain = "promoebeauty.com.br";
const pixelId = "3241684002887005";
const preferenceKey = "promoebeauty-marketing";
const panel = document.querySelector("#cookies");
const settings = document.querySelector("[data-cookie-open]");

if (location.hostname === productionDomain || location.hostname === "www." + productionDomain) {
  setupCookies();
}

function setupCookies() {
  let preference;
  try {
    preference = localStorage.getItem(preferenceKey);
  } catch {
    // The site still works when browser storage is blocked.
  }

  settings.hidden = false;

  if (preference === "yes") {
    startPixel();
  } else if (preference !== "no") {
    setPanelOpen(true);
  }

  settings.addEventListener("click", () => {
    setPanelOpen(panel.hidden);
    if (!panel.hidden) panel.querySelector("button").focus();
  });

  panel.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    setPanelOpen(false);
    settings.focus({ preventScroll: true });
  });

  for (const button of panel.querySelectorAll("[data-cookie-choice]")) {
    button.addEventListener("click", () => {
      const previousPreference = preference;
      preference = button.dataset.cookieChoice;

      try {
        localStorage.setItem(preferenceKey, preference);
      } catch {
        // Use the choice for the current page if it cannot be saved.
      }

      setPanelOpen(false);
      settings.focus({ preventScroll: true });

      if (preference === "yes") {
        startPixel();
      } else if (previousPreference === "yes") {
        window.fbq?.("consent", "revoke");
        clearPixelCookies();
      }
    });
  }

  for (const link of document.querySelectorAll("[data-group-link]")) {
    link.addEventListener("click", () => {
      if (preference === "yes") window.fbq?.("track", "Lead");
    });
  }
}

function setPanelOpen(open) {
  panel.hidden = !open;
  settings.setAttribute("aria-expanded", String(open));
}

function startPixel() {
  if (window.fbq) {
    window.fbq("consent", "grant");
    return;
  }

  const queue = (...args) => {
    if (queue.callMethod) queue.callMethod(...args);
    else queue.queue.push(args);
  };
  queue.push = queue;
  queue.loaded = true;
  queue.version = "2.0";
  queue.queue = [];
  window.fbq = window._fbq = queue;

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.append(script);
  queue("consent", "grant");
  queue("init", pixelId);
  queue("track", "PageView");
}

function clearPixelCookies() {
  for (const name of ["_fbp", "_fbc"]) {
    document.cookie = name + "=; Max-Age=0; Path=/";
    document.cookie = name + "=; Max-Age=0; Path=/; Domain=" + productionDomain;
  }
}
