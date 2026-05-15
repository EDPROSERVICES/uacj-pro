(function () {
  function refreshIcons() {
    try {
      if (window.lucide) window.lucide.createIcons();
    } catch (error) {
      console.warn("Iconos de dashboard omitidos", error);
    }
  }

  function renderKpis(selector, metrics) {
    const container = document.querySelector(selector);
    if (!container) return;
    container.innerHTML = metrics.map((metric) => `
      <article class="stat-card reveal">
        <header>
          <small>${metric.label}</small>
          <span class="chip success">${metric.trend}</span>
        </header>
        <div class="stat-value">
          <strong data-counter="${metric.value}" data-suffix="${metric.suffix}">0${metric.suffix}</strong>
        </div>
        <div class="progress-track"><span class="progress-fill" data-progress="${Math.min(Number(metric.value) || 75, 100)}"></span></div>
      </article>
    `).join("");
  }

  function renderSubjectList() {
    const container = document.querySelector("[data-dashboard-subjects]");
    if (!container) return;
    container.innerHTML = window.CampusData.subjects.slice(0, 4).map((subject) => `
      <article class="list-item">
        <div>
          <strong>${subject.name}</strong>
          <p>${subject.code} | ${subject.schedule}</p>
        </div>
        <span class="chip">${subject.progress}%</span>
      </article>
    `).join("");
  }

  function renderNotifications() {
    const container = document.querySelector("[data-dashboard-notifications]");
    if (!container) return;
    container.innerHTML = window.CampusAPI.getNotifications().slice(0, 4).map((note) => `
      <article class="notification-item ${note.unread ? "unread" : ""}">
        <div>
          <span class="chip ${note.unread ? "success" : ""}">${note.type}</span>
          <strong>${note.title}</strong>
          <p>${note.time}</p>
        </div>
        <i data-lucide="${note.unread ? "radio" : "check-circle"}"></i>
      </article>
    `).join("");
    refreshIcons();
  }

  function initLiveMetrics() {
    const live = document.querySelector("[data-live-enrollment]");
    if (!live) return;
    window.setInterval(() => {
      const value = window.CampusAPI.getLiveMetric(86);
      live.textContent = `${value}%`;
    }, 3200);
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderKpis("[data-student-kpis]", window.CampusData.metrics);
    renderKpis("[data-admin-kpis]", window.CampusData.adminMetrics);
    renderSubjectList();
    renderNotifications();
    initLiveMetrics();
  });
})();
