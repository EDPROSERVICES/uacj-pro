(function () {
  const storageKey = "uacj-smart-campus-theme";
  const root = document.documentElement;
  const saved = window.CampusStore?.getTheme?.() || localStorage.getItem(storageKey);
  const preferred = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  const initialTheme = saved || preferred;

  root.setAttribute("data-theme", initialTheme);

  function updateButtons(theme) {
    document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
      const icon = button.querySelector("[data-lucide]");
      if (icon) {
        icon.setAttribute("data-lucide", theme === "dark" ? "sun" : "moon");
      }
      const label = button.querySelector("span");
      if (label) {
        label.textContent = theme === "dark" ? "Claro" : "Oscuro";
      }
      button.setAttribute("aria-pressed", String(theme === "dark"));
      button.setAttribute("aria-label", theme === "dark" ? "Cambiar a tema claro" : "Cambiar a tema oscuro");
    });
    try {
      if (window.lucide) {
        window.lucide.createIcons();
      }
    } catch (error) {
      console.warn("Iconos omitidos durante el cambio de tema", error);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    updateButtons(root.getAttribute("data-theme"));

    document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
      button.addEventListener("click", () => {
        const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", nextTheme);
        window.CampusStore?.setTheme?.(nextTheme);
        localStorage.setItem(storageKey, nextTheme);
        updateButtons(nextTheme);
        document.dispatchEvent(new CustomEvent("uacj:theme-change", { detail: { theme: nextTheme } }));
      });
    });
  });
})();
