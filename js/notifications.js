(function () {
  let activeType = "all";

  function refreshIcons() {
    try {
      if (window.lucide) window.lucide.createIcons();
    } catch (error) {
      console.warn("Íconos de avisos omitidos", error);
    }
  }

  function getTypes(notes) {
    return ["all", ...new Set(notes.map((note) => note.type))];
  }

  function priorityWeight(note) {
    if (note.unread && /pago|adeudo|bloque/i.test(note.title)) return 1;
    if (note.unread) return 2;
    if (/cupo|inscripci[oó]n/i.test(note.type + " " + note.title)) return 3;
    return 4;
  }

  function sortedNotes(notes) {
    return [...notes].sort((a, b) => priorityWeight(a) - priorityWeight(b));
  }

  function daysUntil(dateText) {
    const months = {
      enero: 0, febrero: 1, marzo: 2, abril: 3, mayo: 4, junio: 5,
      julio: 6, agosto: 7, septiembre: 8, octubre: 9, noviembre: 10, diciembre: 11
    };
    const match = String(dateText || "").toLowerCase().match(/(\d{1,2})\s+([a-záéíóúñ]+)\s+(\d{4})/);
    if (!match) return 7;
    const month = months[match[2].normalize("NFD").replace(/[\u0300-\u036f]/g, "")] ?? 0;
    const due = new Date(Number(match[3]), month, Number(match[1]), 23, 59, 59);
    return Math.ceil((due.getTime() - Date.now()) / 86400000);
  }

  function taskState(task) {
    if (task.status === "Terminada") return "done";
    const days = daysUntil(task.due);
    if (days < 0 || task.status === "No entregada") return "overdue";
    if (days <= 2 || task.priority === "Alta") return "upcoming";
    return "normal";
  }

  function renderFilters(notes) {
    const filters = document.querySelector("[data-notification-filters]");
    if (!filters) return;

    filters.innerHTML = getTypes(notes).map((type) => `
      <button
        type="button"
        data-notification-filter="${type}"
        class="${activeType === type ? "is-active" : ""}"
        aria-pressed="${activeType === type ? "true" : "false"}">
        ${type === "all" ? "Todos" : type}
      </button>
    `).join("");
  }

  function renderNotifications() {
    const list = document.querySelector("[data-notifications-list]");
    if (!list) return;

    const allNotes = sortedNotes(window.CampusStore?.getNotifications() || window.CampusData.notifications);
    const notes = activeType === "all" ? allNotes : allNotes.filter((note) => note.type === activeType);
    renderFilters(allNotes);

    if (!notes.length) {
      list.innerHTML = `
        <article class="empty-state motion-empty-state">
          <i data-lucide="inbox"></i>
          <h3>Sin avisos pendientes</h3>
          <p>La bandeja no tiene mensajes para este filtro.</p>
        </article>
      `;
      refreshIcons();
      return;
    }

    list.innerHTML = notes.map((note, index) => `
      <article class="notification-item ${note.unread ? "unread" : ""}" data-search-item="notifications" style="--notice-order:${index}">
        <div>
          <span class="chip ${note.unread ? "success" : ""}">${note.type}</span>
          <h3>${note.title}</h3>
          <p>${note.time}</p>
        </div>
        <button class="icon-button" type="button" data-read-action data-note-id="${note.id}" aria-label="${note.unread ? "Marcar aviso leído" : "Aviso leído"}">
          <i data-lucide="${note.unread ? "bell-ring" : "check"}"></i>
        </button>
      </article>
    `).join("");
    refreshIcons();
  }

  function showReadRecap(notes) {
    document.querySelector("[data-read-recap]")?.remove();
    const recent = sortedNotes(notes).slice(0, 3);
    const recap = document.createElement("div");
    recap.className = "read-recap-toast";
    recap.dataset.readRecap = "";
    recap.setAttribute("role", "status");
    recap.setAttribute("aria-live", "polite");
    recap.innerHTML = `
      <button class="icon-button read-recap-close" type="button" data-read-recap-close aria-label="Cerrar resumen de avisos">
        <i data-lucide="x"></i>
      </button>
      <div class="read-recap-core" aria-hidden="true"><span></span><span></span><span></span></div>
      <span class="eyebrow">Avisos leídos</span>
      <h2>3 avisos procesados</h2>
      <div class="read-recap-list">
        ${recent.map((note, index) => `
          <article style="animation-delay:${index * 120}ms">
            <span class="chip ${note.unread ? "warning" : "success"}">${note.type}</span>
            <strong>${note.title}</strong>
            <small>${note.time}</small>
          </article>
        `).join("")}
      </div>
    `;
    document.body.appendChild(recap);
    refreshIcons();
    recap._closeTimer = window.setTimeout(() => {
      recap.classList.add("is-leaving");
      window.setTimeout(() => recap.remove(), 280);
    }, window.UACJMotionPresets?.confirmations?.notifications || 6000);
  }

  function renderNotificationTasks() {
    const container = document.querySelector("[data-notification-task-list]");
    if (!container) return;
    const tasks = window.CampusAPI?.getTasks?.() || [];
    if (!tasks.length) {
      container.innerHTML = `
        <article class="empty-state motion-empty-state">
          <i data-lucide="check-circle-2"></i>
          <h3>Todas las tareas están al día</h3>
          <p>No hay acciones académicas pendientes en este momento.</p>
        </article>
      `;
      refreshIcons();
      return;
    }
    container.innerHTML = tasks.slice(0, 4).map((task) => {
      const done = task.status === "Terminada";
      const state = taskState(task);
      const urgent = state === "overdue" || state === "upcoming";
      const stateLabel = done ? "Terminada" : state === "overdue" ? "Vencida" : state === "upcoming" ? "Próxima" : task.priority;
      return `
        <article class="notification-task ${done ? "is-done" : ""} ${urgent ? "is-urgent" : ""} is-${state}">
          <div>
            <span class="chip ${done ? "success" : state === "overdue" ? "danger" : state === "upcoming" ? "warning" : ""}">${stateLabel}</span>
            <h3>${task.title}</h3>
            <p>${task.subject} | ${task.due}</p>
          </div>
          <button class="task-toggle" type="button" data-notification-task-toggle data-task-id="${task.id}" aria-pressed="${done ? "true" : "false"}">
            <i data-lucide="${done ? "check-circle-2" : "circle"}"></i>
            <span>${done ? "Reabrir" : "Terminar"}</span>
          </button>
        </article>
      `;
    }).join("");
    refreshIcons();
  }

  function initNotificationActions() {
    document.addEventListener("click", (event) => {
      const filter = event.target.closest("[data-notification-filter]");
      if (filter) {
        activeType = filter.dataset.notificationFilter || "all";
        renderNotifications();
        return;
      }

      const readButton = event.target.closest("[data-read-action]");
      if (readButton) {
        const before = window.CampusStore?.getNotifications() || [];
        window.CampusStore?.markNotificationRead(readButton.dataset.noteId);
        renderNotifications();
        showReadRecap(before);
        window.CampusUI?.toast("Aviso marcado como leído.");
        window.CampusUI?.refreshIcons();
      }

      const recapClose = event.target.closest("[data-read-recap-close]");
      if (recapClose) {
        const recap = recapClose.closest("[data-read-recap]");
        if (recap?._closeTimer) window.clearTimeout(recap._closeTimer);
        recap?.classList.add("is-leaving");
        window.setTimeout(() => recap?.remove(), 220);
        return;
      }

      if (event.target.closest("[data-mark-all-read]")) {
        const before = window.CampusStore?.getNotifications() || [];
        window.CampusStore?.markAllNotificationsRead();
        renderNotifications();
        showReadRecap(before);
        window.CampusUI?.toast("Todos los avisos quedaron marcados como leídos.");
        window.CampusUI?.refreshIcons();
        return;
      }

      const taskToggle = event.target.closest("[data-notification-task-toggle]");
      if (taskToggle) {
        const active = taskToggle.getAttribute("aria-pressed") === "true";
        const result = window.CampusAPI?.updateTaskStatus?.(taskToggle.dataset.taskId, active ? "Pendiente" : "Terminada");
        if (result?.ok) {
          renderNotificationTasks();
          window.CampusUI?.toast(active ? "Tarea reabierta." : "Tarea marcada como terminada.");
        } else {
          window.CampusUI?.toast(result?.reason || "No fue posible actualizar la tarea.", "warning");
        }
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderNotifications();
    renderNotificationTasks();
    initNotificationActions();
  });
})();
