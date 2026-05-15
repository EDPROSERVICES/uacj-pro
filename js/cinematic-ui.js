(function () {
  function onReady(callback) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", callback);
    } else {
      callback();
    }
  }

  function applyMotionPreference() {
    const preferences = window.CampusStore?.getPreferences?.() || {};
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.body.classList.toggle("motion-minimal", reduced || preferences.animations === false);
  }

  function addCinematicClasses() {
    document.body.classList.add("cinematic-shell");
    document.querySelectorAll(".button, .preview-card, .feature-card, .stat-card, .content-panel, .chart-card, .subject-card").forEach((element) => {
      element.classList.add("cinematic-ribbon");
    });
  }

  function initStagger() {
    document.querySelectorAll(".feature-grid, .preview-grid, .kpi-grid, .impact-grid, .case-grid, .doc-grid").forEach((grid) => {
      Array.from(grid.children).forEach((child, index) => {
        child.style.setProperty("--stagger", `${index * 70}ms`);
      });
    });
  }

  function initKeyboardModalClose() {
    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      document.querySelector("[data-receipt-modal]")?.remove();
    });
  }

  onReady(() => {
    applyMotionPreference();
    addCinematicClasses();
    initStagger();
    initKeyboardModalClose();
  });
})();
