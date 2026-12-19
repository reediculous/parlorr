const LANG_STORAGE_KEY = "parlorr-lang";

const translations = {
  en: {
    announce:
      "Album coming soon! Follow so you don't miss it and hear about concerts",
    gallery: "Gallery",
    credit: "Author and composer of the project — Sofya Filyanina",
    instagram: "Instagram",
    telegram: "Telegram",
    vk: "VK",
    youtube: "YouTube",
    galleryTitle: "parlorr — gallery",
    homeTitle: "parlorr",
    language: "Language",
  },
  ru: {
    announce:
      "Альбом скоро! Подпишись, чтобы не пропустить его и узнать о концертах",
    gallery: "Галерея",
    credit: "Автор и композитор проекта - Софья Филянина",
    instagram: "Instagram",
    telegram: "Telegram",
    vk: "VK",
    youtube: "YouTube",
    galleryTitle: "parlorr — галерея",
    homeTitle: "parlorr",
    language: "Язык",
  },
};

function detectLanguage() {
  const override = new URLSearchParams(window.location.search).get("lang");
  if (override === "ru" || override === "en") {
    return override;
  }

  const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
  if (saved === "ru" || saved === "en") {
    return saved;
  }

  const languages = navigator.languages?.length
    ? navigator.languages
    : [navigator.language || "en"];

  return languages[0].toLowerCase().startsWith("ru") ? "ru" : "en";
}

function applyLanguage(lang) {
  const copy = translations[lang] || translations.en;
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.getAttribute("data-i18n");
    if (copy[key]) {
      node.textContent = copy[key];
    }
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((node) => {
    const key = node.getAttribute("data-i18n-aria");
    if (copy[key]) {
      node.setAttribute("aria-label", copy[key]);
    }
  });

  const switcher = document.querySelector(".lang-switch");
  if (switcher) {
    switcher.setAttribute("aria-label", copy.language);
    switcher.querySelectorAll("[data-lang]").forEach((button) => {
      const isActive = button.getAttribute("data-lang") === lang;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
  }

  document.title = document.body.classList.contains("page-gallery")
    ? copy.galleryTitle
    : copy.homeTitle;

  syncLanguageLinks(lang);
}

function syncLanguageLinks(lang) {
  document.querySelectorAll("a[href]").forEach((link) => {
    const href = link.getAttribute("href");
    if (!href || href.startsWith("http") || href.startsWith("mailto:") || href === "#") {
      return;
    }

    const url = new URL(href, window.location.href);
    url.searchParams.set("lang", lang);
    link.setAttribute("href", url.pathname.split("/").pop() + url.search);
  });
}

function setLanguage(lang) {
  if (lang !== "ru" && lang !== "en") {
    return;
  }

  window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  applyLanguage(lang);

  const url = new URL(window.location.href);
  if (url.searchParams.has("lang")) {
    url.searchParams.set("lang", lang);
    window.history.replaceState({}, "", url);
  }
}

function initLanguageSwitch() {
  document.querySelectorAll(".lang-switch [data-lang]").forEach((button) => {
    button.addEventListener("click", () => {
      setLanguage(button.getAttribute("data-lang"));
    });
  });
}

const currentLanguage = detectLanguage();
applyLanguage(currentLanguage);
initLanguageSwitch();
