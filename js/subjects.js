(function () {
  function renderSubjects() {
    const grid = document.querySelector("[data-subject-grid]");
    if (!grid) return;

    grid.innerHTML = window.CampusData.subjects.map((subject) => `
      <article class="subject-card reveal" data-search-item="subjects" data-filter-item="subjects" data-status="${subject.status}">
        <header>
          <div>
            <span class="chip">${subject.code}</span>
            <h3>${subject.name}</h3>
          </div>
          <span class="chip ${subject.progress > 80 ? "success" : "warning"}">${subject.status}</span>
        </header>
        <p>${subject.teacher}</p>
        <div class="progress-track"><span class="progress-fill" data-progress="${subject.progress}"></span></div>
        <div class="list-item">
          <span>${subject.schedule}</span>
          <strong>${subject.credits} créditos</strong>
        </div>
      </article>
    `).join("");
  }

  function renderTasks() {
    const container = document.querySelector("[data-task-list]");
    if (!container) return;
    const tasks = window.CampusAPI?.getTasks?.() || window.CampusData.tasks || [];
    if (!tasks.length) {
      container.innerHTML = `
        <article class="empty-state motion-empty-state">
          <i data-lucide="check-circle-2"></i>
          <h3>Todas las tareas están al día</h3>
          <p>No hay actividades pendientes para mostrar.</p>
        </article>
      `;
      window.CampusUI?.refreshIcons?.();
      return;
    }
    container.innerHTML = tasks.map((task) => {
      const done = task.status === "Terminada";
      const daysLeft = daysUntil(task.due);
      const state = taskState(task, daysLeft);
      const urgent = state === "overdue" || state === "upcoming";
      const progress = Math.max(8, Math.min(100, 100 - (daysLeft * 14)));
      const stateLabel = done ? "Completada" : state === "overdue" ? "Vencida" : state === "upcoming" ? "Próxima" : "En seguimiento";
      const remainingDaysLabel = daysLeft === 1 ? "1 día restante" : `${daysLeft} días restantes`;
      return `
        <article class="task-card reveal ${urgent ? "is-urgent" : ""} ${done ? "is-done" : ""} is-${state}" data-search-item="tasks">
          <div>
            <span class="chip ${done ? "success" : state === "overdue" ? "danger" : state === "upcoming" ? "warning" : ""}">${stateLabel}</span>
            <h3>${task.title}</h3>
            <p>${task.description}</p>
          </div>
          <dl>
            <div><dt>Materia</dt><dd>${task.subject}</dd></div>
            <div><dt>Fecha</dt><dd>${task.due}</dd></div>
            <div><dt>Prioridad</dt><dd>${task.priority}</dd></div>
          </dl>
          <div class="task-countdown" aria-label="Tiempo restante para ${task.title}">
            <span style="--task-progress:${progress}%"></span>
            <small>${done ? "Completada" : daysLeft <= 0 ? "Entrega inmediata" : remainingDaysLabel}</small>
          </div>
          <button class="task-toggle" type="button" data-task-toggle data-task-id="${task.id}" aria-pressed="${done ? "true" : "false"}">
            <i data-lucide="${done ? "check-circle-2" : "circle"}"></i>
            <span>${done ? "Reabrir" : "Marcar terminada"}</span>
          </button>
        </article>
      `;
    }).join("");
    window.CampusUI?.refreshIcons?.();
  }

  function taskState(task, daysLeft) {
    if (task.status === "Terminada") return "done";
    if (daysLeft < 0 || task.status === "No entregada") return "overdue";
    if (daysLeft <= 2 || task.priority === "Alta") return "upcoming";
    return "normal";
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
    const diff = due.getTime() - Date.now();
    return Math.max(0, Math.ceil(diff / 86400000));
  }

  function initTaskActions() {
    document.addEventListener("click", (event) => {
      const button = event.target.closest("[data-task-toggle]");
      if (!button) return;
      const active = button.getAttribute("aria-pressed") === "true";
      const result = window.CampusAPI?.updateTaskStatus?.(button.dataset.taskId, active ? "Pendiente" : "Terminada");
      if (result?.ok) {
        renderTasks();
        window.CampusUI?.toast(active ? "Tarea reabierta." : "Tarea marcada como terminada.");
      } else {
        window.CampusUI?.toast(result?.reason || "No fue posible actualizar la tarea.", "warning");
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderSubjects();
    renderTasks();
    initTaskActions();
  });
})();
