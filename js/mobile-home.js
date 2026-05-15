(function () {
  function initMobileHome() {
    const openButton = document.querySelector("[data-mobile-home-open]");
    const panel = document.querySelector("[data-mobile-home-panel]");
    const closeButton = document.querySelector("[data-mobile-home-close]");
    if (!openButton || !panel) return;

    function openPanel() {
      panel.hidden = false;
      document.body.classList.add("mobile-home-open");
      openButton.setAttribute("aria-expanded", "true");
      window.setTimeout(() => panel.querySelector("a,button")?.focus(), 20);
    }

    function closePanel() {
      panel.hidden = true;
      document.body.classList.remove("mobile-home-open");
      openButton.setAttribute("aria-expanded", "false");
      openButton.focus();
    }

    openButton.setAttribute("aria-expanded", "false");
    openButton.addEventListener("click", openPanel);
    closeButton?.addEventListener("click", closePanel);

    panel.addEventListener("click", (event) => {
      if (event.target === panel) closePanel();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !panel.hidden) closePanel();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initMobileHome);
  } else {
    initMobileHome();
  }
})();
