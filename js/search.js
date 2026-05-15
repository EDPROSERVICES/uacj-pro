(function () {
  const pages = [
    { type: "Navegacion", title: "Inicio", detail: "Panel principal del alumno", url: "dashboard-student.html" },
    { type: "Navegacion", title: "Materias", detail: "Oferta, docentes, avance y tareas", url: "subjects.html" },
    { type: "Navegacion", title: "Mapa curricular", detail: "Ruta academica y avance", url: "curriculum.html" },
    { type: "Navegacion", title: "Inscripcion", detail: "Plan sugerido, cupos y confirmacion", url: "enrollment.html" },
    { type: "Navegacion", title: "Calendario", detail: "Fechas criticas y cierre de ajustes", url: "calendar.html" },
    { type: "Navegacion", title: "Avisos", detail: "Alertas academicas, pagos y cupos", url: "notifications.html" },
    { type: "Navegacion", title: "Pagos", detail: "Adeudos, recibos y liberaciones", url: "payments.html" },
    { type: "Navegacion", title: "Ajustes", detail: "Tema, movimiento y preferencias", url: "settings.html" },
    { type: "Soporte", title: "Soporte", detail: "FAQ y ayuda contextual", url: "support.html" }
  ];

  const actions = [
    { type: "Accion", title: "Optimizar horario", detail: "Revisar inscripcion con plan sugerido", url: "enrollment.html" },
    { type: "Accion", title: "Validar seleccion", detail: "Revisar choques, cupos y adeudos", url: "enrollment.html" },
    { type: "Accion", title: "Restaurar portal", detail: "Disponible en Ajustes", url: "settings.html" },
    { type: "Accion", title: "Pagar adeudo", detail: "Liberar bloqueo de inscripcion", url: "payments.html" }
  ];

  function normalize(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  }

  function createElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
  }

  function stateItems() {
    const data = window.CampusStore?.getData?.() || window.CampusData || {};
    const subjects = (data.subjects || []).map((subject) => ({
      type: "Materia",
      title: subject.name,
      detail: `${subject.code} | ${subject.teacher} | ${subject.schedule}`,
      url: "subjects.html"
    }));
    const tasks = (data.tasks || []).map((task) => ({
      type: "Tarea",
      title: task.title,
      detail: `${task.subject} | ${task.status} | ${task.due}`,
      url: "subjects.html#tareas"
    }));
    const payments = (data.payments || []).map((payment) => ({
      type: "Pago",
      title: payment.concept,
      detail: `${payment.status} | ${payment.amountLabel}`,
      url: "payments.html"
    }));
    const notifications = (data.notifications || []).map((note) => ({
      type: "Aviso",
      title: note.title,
      detail: `${note.type} | ${note.time}`,
      url: "notifications.html"
    }));
    return [...subjects, ...tasks, ...payments, ...notifications];
  }

  function buildIndex() {
    const domItems = [...document.querySelectorAll("[data-search-item]")].map((node) => ({
      type: "Contenido",
      title: node.querySelector("h2,h3,strong")?.textContent || node.textContent.trim().slice(0, 48),
      detail: node.textContent.trim().replace(/\s+/g, " ").slice(0, 120),
      url: window.location.pathname.split("/").pop() || "dashboard-student.html"
    }));
    return [...pages, ...actions, ...stateItems(), ...domItems];
  }

  function renderResults(results, list) {
    list.replaceChildren();
    if (!results.length) {
      list.appendChild(createElement("p", "search-empty", "Sin resultados. Prueba con materia, pago, aviso, tarea o soporte."));
      return;
    }

    results.slice(0, 8).forEach((item) => {
      const button = createElement("button", "search-result");
      button.type = "button";
      button.innerHTML = `<span class="chip">${item.type}</span><strong>${item.title}</strong><small>${item.detail}</small>`;
      button.addEventListener("click", () => {
        window.location.href = item.url;
      });
      list.appendChild(button);
    });
  }

  function ensureTrigger() {
    document.querySelectorAll(".dashboard-topbar").forEach((topbar) => {
      if (topbar.querySelector("[data-global-search-open]")) return;
      const button = createElement("button", "icon-button search-trigger");
      button.type = "button";
      button.dataset.globalSearchOpen = "";
      button.setAttribute("aria-label", "Mostrar busqueda global");
      button.innerHTML = '<i data-lucide="search"></i><span class="sr-only">Buscar</span>';
      const theme = topbar.querySelector("[data-theme-toggle]");
      topbar.insertBefore(button, theme || topbar.lastElementChild);
    });
  }

  function ensurePanel() {
    let panel = document.querySelector("[data-global-search]");
    if (panel) return panel;

    panel = createElement("section", "global-search", "");
    panel.dataset.globalSearch = "";
    panel.hidden = true;
    panel.innerHTML = `
      <div class="global-search-dialog" role="dialog" aria-modal="true" aria-label="Busqueda global">
        <header>
          <i data-lucide="search"></i>
          <input type="search" data-global-search-input placeholder="Buscar materias, tareas, pagos, avisos o soporte" aria-label="Buscar en UACJ Smart Campus">
          <button class="icon-button" type="button" data-global-search-close aria-label="Cerrar busqueda"><i data-lucide="x"></i></button>
        </header>
        <div class="global-search-results" data-global-search-results></div>
      </div>
    `;
    document.body.appendChild(panel);
    return panel;
  }

  function initSearch() {
    ensureTrigger();
    const panel = ensurePanel();
    const input = panel.querySelector("[data-global-search-input]");
    const results = panel.querySelector("[data-global-search-results]");

    function openSearch() {
      panel.hidden = false;
      document.body.classList.add("search-open");
      renderResults(buildIndex().slice(0, 6), results);
      window.setTimeout(() => input.focus(), 20);
      window.CampusUI?.refreshIcons?.();
    }

    function closeSearch() {
      panel.hidden = true;
      document.body.classList.remove("search-open");
    }

    document.addEventListener("click", (event) => {
      if (event.target.closest("[data-global-search-open]")) openSearch();
      if (event.target.closest("[data-global-search-close]") || event.target === panel) closeSearch();
    });

    document.addEventListener("keydown", (event) => {
      const key = event.key.toLowerCase();
      if ((event.ctrlKey || event.metaKey) && key === "k") {
        event.preventDefault();
        openSearch();
      }
      if (event.key === "Escape" && !panel.hidden) closeSearch();
    });

    input.addEventListener("input", () => {
      const query = normalize(input.value);
      const index = buildIndex();
      const filtered = query
        ? index.filter((item) => normalize(`${item.type} ${item.title} ${item.detail}`).includes(query))
        : index.slice(0, 6);
      renderResults(filtered, results);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSearch);
  } else {
    initSearch();
  }
})();
