function applyConfig() {
  const links = window.PARLORR || {};

  document.querySelectorAll("[data-social]").forEach((link) => {
    const network = link.getAttribute("data-social");
    const href = links[network];

    link.hidden = false;
    if (href) {
      link.setAttribute("href", href);
      return;
    }

    link.setAttribute("href", "#");
    link.addEventListener("click", (event) => {
      event.preventDefault();
    });
  });
}

function preserveLanguageOverride() {
  const lang = new URLSearchParams(window.location.search).get("lang");
  if (lang !== "ru" && lang !== "en") {
    return;
  }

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

applyConfig();
preserveLanguageOverride();
