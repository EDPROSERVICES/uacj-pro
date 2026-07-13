(function () {
  const viewStorageKey = "uacj-smart-campus-view-mode";
  let listenersReady = false;

  function isMobileView() {
    return document.documentElement.dataset.viewMode === "mobile";
  }

  function setViewMode(mode) {
    const nextMode = mode === "mobile" ? "mobile" : "desktop";
    document.documentElement.dataset.viewMode = nextMode;
    if (nextMode === "mobile") {
      document.body?.classList.remove("sidebar-open");
      document.querySelector("[data-sidebar-toggle]")?.setAttribute("aria-expanded", "false");
    }
    try {
      window.localStorage.setItem(viewStorageKey, nextMode);
    } catch (error) {
      return;
    }
  }

  function applySavedViewMode() {
    let saved = "desktop";
    try {
      saved = window.localStorage.getItem(viewStorageKey) || "desktop";
    } catch (error) {
      saved = "desktop";
    }
    setViewMode(saved === "mobile" ? "mobile" : "desktop");
  }

  function themeLabel() {
    return document.documentElement.dataset.theme === "light" ? "Modo oscuro" : "Modo claro";
  }

  function viewLabel() {
    return isMobileView() ? "Vista escritorio" : "Vista celular";
  }

  function navigationLabel() {
    return document.body?.classList.contains("sidebar-open") ? "Ocultar menú" : "Menú del alumno";
  }

  function hasSession() {
    return Boolean(window.CampusStore?.getCurrentUser?.());
  }

  function buildMenu(host) {
    if (host.querySelector("[data-quick-menu]")) return;
    host.classList.add("has-quick-menu");

    const hasSidebar = Boolean(document.querySelector(".sidebar"));
    const shell = document.createElement("div");
    shell.className = "quick-menu";
    shell.dataset.quickMenu = "";
    shell.innerHTML = `
      <button class="icon-button quick-menu-toggle" type="button" data-quick-menu-toggle aria-label="Mostrar opciones" aria-expanded="false">
        <i data-lucide="menu"></i>
      </button>
      <div class="quick-menu-panel" data-quick-menu-panel hidden>
        <button type="button" data-global-search-open><i data-lucide="search"></i><span>Buscar</span></button>
        <a href="login.html" data-quick-login><i data-lucide="log-in"></i><span>Iniciar sesión</span></a>
        <button type="button" data-quick-logout hidden><i data-lucide="log-out"></i><span>Cerrar sesión</span></button>
        <button type="button" data-quick-theme><i data-lucide="sun-moon"></i><span>${themeLabel()}</span></button>
        <button type="button" data-view-mode-toggle><i data-lucide="smartphone"></i><span>${viewLabel()}</span></button>
        ${hasSidebar ? `<button class="quick-mobile-nav" type="button" data-mobile-nav-toggle><i data-lucide="panel-left-open"></i><span>${navigationLabel()}</span></button>` : ""}
      </div>
    `;

    host.appendChild(shell);
  }

  function refreshLabels() {
    document.querySelectorAll("[data-quick-theme] span").forEach((label) => {
      label.textContent = themeLabel();
    });
    document.querySelectorAll("[data-view-mode-toggle] span").forEach((label) => {
      label.textContent = viewLabel();
    });
    document.querySelectorAll("[data-mobile-nav-toggle] span").forEach((label) => {
      label.textContent = navigationLabel();
    });
    document.querySelectorAll("[data-quick-login]").forEach((link) => {
      const activeSession = hasSession();
      link.hidden = false;
      link.setAttribute("href", activeSession ? "dashboard-student.html" : "login.html");
      const label = link.querySelector("span");
      if (label) label.textContent = activeSession ? "Panel del alumno" : "Iniciar sesión";
    });
    document.querySelectorAll("[data-quick-logout]").forEach((button) => {
      button.hidden = !hasSession();
    });
  }

  function closeMenus() {
    document.querySelectorAll("[data-quick-menu-panel]").forEach((panel) => {
      panel.hidden = true;
    });
    document.querySelectorAll("[data-quick-menu-toggle]").forEach((button) => {
      button.setAttribute("aria-expanded", "false");
    });
  }

  function initQuickMenu() {
    applySavedViewMode();
    document.querySelectorAll(".topbar, .dashboard-topbar").forEach(buildMenu);
    refreshLabels();
    window.CampusUI?.refreshIcons?.();

    if (listenersReady) return;
    listenersReady = true;

    document.addEventListener("click", (event) => {
      const toggle = event.target.closest("[data-quick-menu-toggle]");
      if (toggle) {
        const panel = toggle.closest("[data-quick-menu]")?.querySelector("[data-quick-menu-panel]");
        const willOpen = Boolean(panel?.hidden);
        closeMenus();
        if (panel) {
          panel.hidden = !willOpen;
          toggle.setAttribute("aria-expanded", String(willOpen));
        }
        return;
      }

      if (event.target.closest("[data-quick-theme]")) {
        document.querySelector("[data-theme-toggle]")?.click();
        window.setTimeout(refreshLabels, 40);
        closeMenus();
        return;
      }

      if (event.target.closest("[data-view-mode-toggle]")) {
        setViewMode(isMobileView() ? "desktop" : "mobile");
        refreshLabels();
        window.CampusUI?.toast?.(isMobileView() ? "Vista celular activada." : "Vista escritorio activada.");
        closeMenus();
        return;
      }

      if (event.target.closest("[data-quick-logout]")) {
        window.CampusAPI?.logout?.();
        refreshLabels();
        window.CampusUI?.toast?.("Sesión cerrada.");
        closeMenus();
        window.setTimeout(() => {
          window.location.href = "login.html";
        }, 420);
        return;
      }

      if (event.target.closest("[data-mobile-nav-toggle]")) {
        document.body.classList.toggle("sidebar-open");
        const isOpen = document.body.classList.contains("sidebar-open");
        document.querySelector("[data-sidebar-toggle]")?.setAttribute("aria-expanded", String(isOpen));
        refreshLabels();
        window.CampusUI?.toast?.(isOpen ? "Menú del alumno abierto." : "Menú del alumno oculto.");
        closeMenus();
        return;
      }

      if (event.target.closest("[data-global-search-open]")) {
        closeMenus();
        return;
      }

      if (isMobileView() && document.body.classList.contains("sidebar-open") && !event.target.closest(".sidebar, [data-quick-menu]")) {
        document.body.classList.remove("sidebar-open");
        document.querySelector("[data-sidebar-toggle]")?.setAttribute("aria-expanded", "false");
        refreshLabels();
        return;
      }

      if (!event.target.closest("[data-quick-menu]")) closeMenus();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenus();
    });

    document.addEventListener("uacj:theme-change", refreshLabels);
    document.addEventListener("uacj:runtime-recovered", () => {
      applySavedViewMode();
      document.querySelectorAll(".topbar, .dashboard-topbar").forEach(buildMenu);
      refreshLabels();
      window.CampusUI?.refreshIcons?.();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initQuickMenu);
  } else {
    initQuickMenu();
  }
})();
