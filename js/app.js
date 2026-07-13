(function () {
  function onReady(callback) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", callback);
    } else {
      callback();
    }
  }

  function initIcons() {
    if (window.lucide) {
      try {
        window.lucide.createIcons();
      } catch (error) {
        console.warn("Icon initialization skipped", error);
      }
    }
  }

  function initToasts() {
    if (document.querySelector("[data-toast-region]")) return;
    const region = document.createElement("div");
    region.className = "toast-region";
    region.setAttribute("data-toast-region", "");
    region.setAttribute("aria-live", "polite");
    document.body.appendChild(region);
  }

  function showToast(message, type = "success") {
    initToasts();
    const region = document.querySelector("[data-toast-region]");
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.textContent = message;
    region.appendChild(toast);

    window.setTimeout(() => {
      toast.classList.add("is-leaving");
      window.setTimeout(() => toast.remove(), 220);
    }, 2600);
  }

  window.CampusUI = {
    toast: showToast,
    refreshIcons: initIcons,
    setProgressBars: initProgressBars,
    applyPreferences
  };

  function recoverInteractiveState() {
    document.body.classList.remove("fast-transitioning");
    document.querySelectorAll("[aria-busy='true']").forEach((element) => {
      element.setAttribute("aria-busy", "false");
    });

    document.querySelectorAll("[data-login-form] button[type='submit']").forEach((button) => {
      button.disabled = false;
      button.removeAttribute("aria-busy");
      if (button.dataset.defaultHtml) button.innerHTML = button.dataset.defaultHtml;
    });

    document.querySelectorAll("button[data-runtime-busy='true']").forEach((button) => {
      button.disabled = false;
      button.dataset.runtimeBusy = "false";
      button.removeAttribute("aria-busy");
      if (button.dataset.defaultHtml) button.innerHTML = button.dataset.defaultHtml;
    });

    if (window.UACJMotion?.state) {
      window.UACJMotion.state.isTransitioning = false;
    }

    applyPreferences();
    initIcons();
    document.dispatchEvent(new CustomEvent("uacj:runtime-recovered"));
  }

  window.CampusRuntime = {
    recoverInteractiveState
  };

  function initNavigation() {
    const navbar = document.querySelector("[data-nav]");
    const menuToggle = document.querySelector("[data-menu-toggle]");
    const sidebarToggle = document.querySelector("[data-sidebar-toggle]");
    const page = document.documentElement.dataset.page;
    const currentFile = window.location.pathname.split("/").pop() || "index.html";

    menuToggle?.setAttribute("aria-expanded", "false");
    sidebarToggle?.setAttribute("aria-expanded", "false");

    window.addEventListener("scroll", () => {
      if (navbar) navbar.classList.toggle("navbar-scrolled", window.scrollY > 24);
    });

    document.addEventListener("click", (event) => {
      if (event.target.closest("[data-menu-toggle]")) {
        document.body.classList.toggle("menu-open");
        const isOpen = document.body.classList.contains("menu-open");
        menuToggle?.setAttribute("aria-expanded", String(isOpen));
      }
    });

    if (sidebarToggle) {
      sidebarToggle.addEventListener("click", () => {
        document.body.classList.toggle("sidebar-open");
        sidebarToggle.setAttribute("aria-expanded", String(document.body.classList.contains("sidebar-open")));
      });
    }

    document.querySelectorAll("[data-nav-link]").forEach((link) => {
      if (link.dataset.navLink === page) {
        link.classList.add("is-active");
      }
    });

    document.querySelectorAll(".topnav a[href]").forEach((link) => {
      const targetFile = link.getAttribute("href")?.split("#")[0];
      if (targetFile && targetFile === currentFile) {
        link.classList.add("is-active");
        link.setAttribute("aria-current", "page");
      }
    });
  }

  function initFilters() {
    document.querySelectorAll("[data-filter]").forEach((button) => {
      button.addEventListener("click", () => {
        const group = button.closest("[data-filter-group]");
        if (!group) return;
        group.querySelectorAll("[data-filter]").forEach((item) => {
          item.classList.remove("is-active");
          item.setAttribute("aria-pressed", "false");
        });
        button.classList.add("is-active");
        button.setAttribute("aria-pressed", "true");

        const target = group.dataset.filterTarget;
        if (!target) return;
        const value = button.dataset.filter || "";
        document.querySelectorAll(`[data-filter-item="${target}"]`).forEach((item) => {
          item.classList.toggle("hidden", Boolean(value) && item.dataset.status !== value);
        });
      });
    });
  }

  function initSearch() {
    document.querySelectorAll("[data-search]").forEach((input) => {
      if (!input.getAttribute("aria-label")) {
        input.setAttribute("aria-label", input.getAttribute("placeholder") || "Buscar");
      }
      input.addEventListener("input", () => {
        const target = input.dataset.search;
        const query = input.value.toLowerCase();
        document.querySelectorAll(`[data-search-item="${target}"]`).forEach((item) => {
          item.classList.toggle("hidden", !item.textContent.toLowerCase().includes(query));
        });
      });
    });
  }

  function initProtectedLinks() {
    const protectedFiles = new Set([
      "dashboard-student.html",
      "subjects.html",
      "curriculum.html",
      "enrollment.html",
      "calendar.html",
      "notifications.html",
      "payments.html",
      "settings.html",
      "support.html",
      "profile.html"
    ]);
    const currentUrl = new URL(window.location.href);
    const currentFile = currentUrl.pathname.split("/").pop();

    if (protectedFiles.has(currentFile) && !window.CampusStore?.getCurrentUser?.()) {
      const returnTo = `${currentFile}${currentUrl.search}${currentUrl.hash}`;
      window.location.replace(`login.html?returnTo=${encodeURIComponent(returnTo)}`);
      return;
    }

    document.addEventListener("click", (event) => {
      const link = event.target.closest("a[href]");
      if (!link || event.defaultPrevented) return;
      const url = new URL(link.getAttribute("href"), window.location.href);
      const file = url.pathname.split("/").pop();
      if (!protectedFiles.has(file) || window.CampusStore?.getCurrentUser?.()) return;
      event.preventDefault();
      window.location.href = `login.html?returnTo=${encodeURIComponent(file + url.search + url.hash)}`;
    });
  }

  function initProjectCredit() {
    if (document.querySelector("[data-project-credit]")) return;
    if (document.documentElement.dataset.page === "home") return;

    const content = document.querySelector(".page-content");
    if (!content) return;
    const credit = document.createElement("p");
    credit.className = "project-credit";
    credit.dataset.projectCredit = "";
    credit.textContent = "Proyecto creado por Edson Martínez Salazar - ED Pro Services IT. WhatsApp: 657 2 76 68 13. Telegram: 656 8 27 89 63.";
    content.appendChild(credit);
  }

  function applyPreferences() {
    const preferences = window.CampusStore?.getPreferences?.() || {};
    document.body.classList.toggle("high-contrast", Boolean(preferences.highContrast));
    document.body.classList.toggle("motion-muted", preferences.animations === false || preferences.animationLevel === "minima");
    document.body.classList.toggle("motion-minimal", preferences.animationLevel === "minima");
    document.querySelectorAll("[data-particles]").forEach((canvas) => {
      canvas.hidden = preferences.animations === false || preferences.animationLevel === "minima";
    });
  }

  function initToggles() {
    document.querySelectorAll(".toggle").forEach((toggle) => {
      const setting = toggle.dataset.setting;
      const preferences = window.CampusStore?.getPreferences?.() || {};
      if (setting && Object.prototype.hasOwnProperty.call(preferences, setting)) {
        toggle.classList.toggle("is-on", Boolean(preferences[setting]));
      }
      toggle.setAttribute("aria-pressed", String(toggle.classList.contains("is-on")));

      toggle.addEventListener("click", () => {
        const nextValue = !toggle.classList.contains("is-on");
        toggle.classList.toggle("is-on", nextValue);
        toggle.setAttribute("aria-pressed", String(nextValue));
        if (setting) window.CampusStore?.updatePreference(setting, nextValue);
        applyPreferences();
        window.CampusUI?.toast(nextValue ? "Preferencia activada." : "Preferencia desactivada.");
      });
    });
  }

  function initAnimationLevels() {
    const preferences = window.CampusStore?.getPreferences?.() || {};
    document.querySelectorAll("[data-animation-level]").forEach((button) => {
      const isActive = (preferences.animationLevel || "normal") === button.dataset.animationLevel;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));

      button.addEventListener("click", () => {
        const nextLevel = button.dataset.animationLevel || "normal";
        window.CampusStore?.setAnimationLevel?.(nextLevel);
        document.querySelectorAll("[data-animation-level]").forEach((item) => {
          const active = item.dataset.animationLevel === nextLevel;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });
        applyPreferences();
        window.CampusUI?.toast(`Movimiento ${nextLevel}.`);
      });
    });
  }

  function initProgressBars() {
    document.querySelectorAll("[data-progress]").forEach((bar) => {
      const value = Number(bar.dataset.progress || 0);
      const target = `${Math.max(0, Math.min(value, 100))}%`;
      const isReady = window.UACJMetricsReady === true;

      if (!bar.dataset.progressPrepared) {
        bar.dataset.progressPrepared = "true";
        bar.dataset.progressTarget = target;
        bar.style.setProperty("--progress", "0%");
      }

      if (isReady) {
        window.setTimeout(() => {
          bar.style.setProperty("--progress", target);
        }, 280);
      }
    });
  }

  function releaseProgressBars() {
    document.querySelectorAll("[data-progress]").forEach((bar) => {
      const value = Number(bar.dataset.progress || 0);
      const target = bar.dataset.progressTarget || `${Math.max(0, Math.min(value, 100))}%`;
      window.setTimeout(() => {
        bar.style.setProperty("--progress", target);
      }, 320);
    });
  }

  function initResetPortal() {
    document.addEventListener("click", (event) => {
      const button = event.target.closest("[data-reset-portal]");
      if (!button) return;
      button.disabled = true;
      window.CampusStore?.reset();
      try {
        window.localStorage.setItem("uacj-smart-campus-view-mode", "desktop");
        document.documentElement.dataset.viewMode = "desktop";
      } catch (error) {
        document.documentElement.dataset.viewMode = "desktop";
      }
      window.CampusUI?.toast("Portal restaurado con los datos iniciales.");
      window.setTimeout(() => window.location.reload(), 700);
    });

    document.addEventListener("click", (event) => {
      const button = event.target.closest("[data-logout-session]");
      if (!button) return;
      window.CampusAPI?.logout?.();
      window.CampusUI?.toast("Sesión cerrada.");
      window.setTimeout(() => {
        window.location.href = "login.html";
      }, 500);
    });
  }

  function initGenericDialogActions() {
    document.addEventListener("click", (event) => {
      const closeButton = event.target.closest("[data-modal-close]");
      const confirmButton = event.target.closest("[data-modal-confirm]");
      const dialog = event.target.closest("dialog");

      if (closeButton && dialog) {
        dialog.close?.();
        dialog.removeAttribute("open");
        return;
      }

      if (confirmButton && dialog) {
        dialog.close?.("confirmed");
        dialog.removeAttribute("open");
        window.CampusUI?.toast("Acción confirmada.");
      }
    });
  }

  onReady(() => {
    initToasts();
    applyPreferences();
    recoverInteractiveState();
    initNavigation();
    initFilters();
    initSearch();
    initProtectedLinks();
    initToggles();
    initAnimationLevels();
    initProgressBars();
    initResetPortal();
    initGenericDialogActions();
    initProjectCredit();
    initIcons();
    document.addEventListener("uacj:page-ready-for-metrics", releaseProgressBars, { once: true });
    if (window.UACJMetricsReady) releaseProgressBars();
  });

  window.addEventListener("pageshow", () => {
    window.setTimeout(recoverInteractiveState, 0);
  });
})();
