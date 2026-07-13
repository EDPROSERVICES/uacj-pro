(function () {
  const syncKey = "uacj-smart-campus-google-calendar-sync";

  function refreshIcons() {
    try {
      window.CampusUI?.refreshIcons?.();
      if (window.lucide) window.lucide.createIcons();
    } catch (error) {
      console.warn("Íconos de calendario omitidos", error);
    }
  }

  function setSyncState(state) {
    const status = document.querySelector("[data-calendar-sync-status]");
    const meter = document.querySelector("[data-calendar-sync-meter]");
    if (status) {
      status.textContent = state === "synced" ? "Sincronizado" : "Listo";
      status.classList.toggle("success", state === "synced");
      status.classList.toggle("warning", state !== "synced");
    }
    if (meter) meter.style.setProperty("--sync-progress", state === "synced" ? "100%" : "38%");
    try {
      window.localStorage.setItem(syncKey, state);
    } catch (error) {
      return;
    }
  }

  function exportCalendar() {
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//UACJ Smart Campus//Calendario Académico//ES",
      "BEGIN:VEVENT",
      "UID:uacj-inscripcion-2026@smart-campus",
      "DTSTAMP:20260514T060000Z",
      "DTSTART;VALUE=DATE:20260518",
      "SUMMARY:Ventana de selección de materias UACJ",
      "DESCRIPTION:Revisa cupos, adeudos, horarios y confirma tu inscripción.",
      "END:VEVENT",
      "BEGIN:VEVENT",
      "UID:uacj-cierre-ajustes-2026@smart-campus",
      "DTSTAMP:20260514T060000Z",
      "DTSTART;VALUE=DATE:20260521",
      "SUMMARY:Cierre de ajustes y confirmación final",
      "DESCRIPTION:Último día para confirmar la ruta académica.",
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "uacj-smart-campus-calendario.ics";
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 500);
    window.CampusUI?.toast?.("Calendario ICS generado.");
  }

  function createBurst(origin, label) {
    const rect = origin.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const overlay = document.createElement("div");
    overlay.className = "holiday-burst-overlay";
    overlay.setAttribute("aria-hidden", "true");

    for (let ring = 0; ring < 3; ring += 1) {
      const shock = document.createElement("em");
      shock.style.left = `${x}px`;
      shock.style.top = `${y}px`;
      shock.style.setProperty("--delay", `${ring * 90}ms`);
      overlay.appendChild(shock);
    }

    for (let index = 0; index < 58; index += 1) {
      const spark = document.createElement("span");
      const angle = (Math.PI * 2 * index) / 58;
      const distance = 78 + Math.random() * 230;
      spark.style.left = `${x}px`;
      spark.style.top = `${y}px`;
      spark.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
      spark.style.setProperty("--dy", `${Math.sin(angle) * distance}px`);
      spark.style.setProperty("--delay", `${Math.random() * 80}ms`);
      spark.style.setProperty("--size", `${3 + Math.random() * 7}px`);
      overlay.appendChild(spark);
    }

    const wave = document.createElement("strong");
    wave.textContent = label;
    wave.style.left = `${x}px`;
    wave.style.top = `${y}px`;
    overlay.appendChild(wave);
    document.body.appendChild(overlay);
    window.setTimeout(() => overlay.remove(), 980);
  }

  function initHolidays() {
    const detail = document.querySelector("[data-holiday-detail]");
    document.addEventListener("click", (event) => {
      const node = event.target.closest("[data-holiday-burst]");
      if (!node) return;
      const label = node.dataset.holiday || "día inhábil";
      node.classList.remove("is-bursting");
      void node.offsetWidth;
      node.classList.add("is-bursting");
      if (detail) detail.textContent = `${label}: pausa académica marcada. Revisa pagos, tareas y ajustes antes de esta fecha.`;
      createBurst(node, label);
      window.CampusUI?.toast?.(`${label}: día inhábil destacado.`);
    });
  }

  function initSyncActions() {
    try {
      setSyncState(window.localStorage.getItem(syncKey) === "synced" ? "synced" : "ready");
    } catch (error) {
      setSyncState("ready");
    }

    document.addEventListener("click", (event) => {
      if (event.target.closest("[data-google-sync]")) {
        setSyncState("synced");
        window.CampusUI?.toast?.("Google Calendar sincronizado en modo prototipo.");
      }

      if (event.target.closest("[data-calendar-export]")) {
        exportCalendar();
      }
    });
  }

  function initCalendarPage() {
    initSyncActions();
    initHolidays();
    refreshIcons();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCalendarPage);
  } else {
    initCalendarPage();
  }
})();
