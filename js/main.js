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

applyConfig();
