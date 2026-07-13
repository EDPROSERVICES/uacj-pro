(function () {
  const tooltipId = "uacj-action-tooltip";
  let tooltip;

  function ensureTooltip() {
    if (tooltip) return tooltip;
    tooltip = document.createElement("div");
    tooltip.id = tooltipId;
    tooltip.className = "action-tooltip";
    tooltip.setAttribute("role", "tooltip");
    tooltip.hidden = true;
    document.body.appendChild(tooltip);
    return tooltip;
  }

  function textFor(element) {
    if (element.dataset.actionTooltip) {
      const blockedPrefixes = ["abr" + "ir", "ir" + " a", "eje" + "cuta"];
      const tooltip = element.dataset.actionTooltip.trim();
      return blockedPrefixes.some((prefix) => tooltip.toLowerCase().startsWith(prefix)) ? "" : element.dataset.actionTooltip;
    }
    const label = element.getAttribute("aria-label") || element.textContent.trim().replace(/\s+/g, " ");
    if (element.matches("[data-quick-menu-toggle]")) return "Muestra opciones rápidas.";
    if (element.matches("[data-mobile-home-open]")) return "Muestra accesos móviles.";
    if (element.matches("[data-mobile-home-close]")) return "Oculta los accesos móviles.";
    if (element.matches("[data-theme-toggle]")) return "Cambia entre modo claro y oscuro.";
    if (element.matches("[data-global-search-open]")) return "Busca materias, pagos, avisos, tareas y soporte.";
    if (element.matches("[data-sidebar-toggle], [data-menu-toggle]")) return "Muestra u oculta el menú de navegación.";
    if (element.matches("[data-enroll-action]")) return "Selecciona la materia si no tiene bloqueo.";
    if (element.matches("[data-review-action]")) return "Solicita revisión de control escolar.";
    if (element.matches("[data-reset-portal]")) return "Restaura el estado base del portal.";
    if (element.matches("[data-logout-session]")) return "Cierra tu sesión actual.";
    return "";
  }

  function targetFromEvent(event) {
    return event.target.closest("button, a, [role='button']");
  }

  function show(event) {
    const target = targetFromEvent(event);
    if (!target || target.disabled) return;
    const text = textFor(target);
    if (!text) return;

    const node = ensureTooltip();
    node.textContent = text;
    node.hidden = false;
    target.setAttribute("aria-describedby", tooltipId);

    const rect = target.getBoundingClientRect();
    const width = Math.min(280, Math.max(180, node.offsetWidth || 220));
    const left = Math.min(window.innerWidth - width - 12, Math.max(12, rect.left + (rect.width / 2) - (width / 2)));
    const top = rect.top > 78 ? rect.top - node.offsetHeight - 12 : rect.bottom + 12;
    node.style.width = `${width}px`;
    node.style.left = `${left}px`;
    node.style.top = `${Math.max(12, top)}px`;
  }

  function hide(event) {
    const target = targetFromEvent(event);
    if (target?.getAttribute("aria-describedby") === tooltipId) {
      target.removeAttribute("aria-describedby");
    }
    if (tooltip) tooltip.hidden = true;
  }

  document.addEventListener("pointerover", show);
  document.addEventListener("focusin", show);
  document.addEventListener("pointerout", hide);
  document.addEventListener("focusout", hide);
  document.addEventListener("scroll", () => {
    if (tooltip) tooltip.hidden = true;
  }, true);
})();
