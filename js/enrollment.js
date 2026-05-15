(function () {
  function refreshIcons() {
    try {
      if (window.lucide) window.lucide.createIcons();
    } catch (error) {
      console.warn("Iconos de inscripcion omitidos", error);
    }
  }

  function actionLabel(item) {
    if (item.status === "selected") return "Inscrita";
    if (item.status === "review") return "Revision enviada";
    return item.hold === "Libre" ? "Inscribir" : "Solicitar revision";
  }

  function actionIcon(item) {
    if (item.status === "selected") return "check";
    if (item.status === "review") return "clock";
    return item.hold === "Libre" ? "plus" : "send";
  }

  function actionClass(item) {
    if (item.status === "selected") return "button-ghost";
    if (item.hold === "Libre") return "button-primary";
    return "button-ghost";
  }

  function conflictClass(item) {
    if (item.status === "selected") return "success";
    if (item.conflict && item.conflict.startsWith("Choque")) return "danger";
    if (item.hold !== "Libre") return "warning";
    return "success";
  }

  function showScheduleShock(item, conflict) {
    document.querySelector("[data-schedule-shock]")?.remove();
    const overlay = document.createElement("div");
    overlay.className = "schedule-shock-overlay";
    overlay.dataset.scheduleShock = "";
    overlay.setAttribute("role", "status");
    overlay.setAttribute("aria-live", "polite");
    overlay.innerHTML = `
      <div class="shock-rings" aria-hidden="true"><span></span><span></span><span></span></div>
      <strong>Choque de horario detectado</strong>
      <p>${item?.subject || "Materia seleccionada"} requiere ajuste con ${conflict?.subject || "otra materia activa"}.</p>
    `;
    document.body.appendChild(overlay);
    window.setTimeout(() => {
      overlay.classList.add("is-leaving");
      window.setTimeout(() => overlay.remove(), 260);
    }, 1900);
  }

  function renderEnrollment() {
    const body = document.querySelector("[data-enrollment-table]");
    if (!body) return;

    const enrollment = window.CampusStore?.getEnrollment() || window.CampusData.enrollment;

    body.innerHTML = enrollment.map((item) => `
      <tr data-search-item="enrollment" class="${item.status === "selected" ? "is-selected" : item.status === "review" ? "needs-review" : ""}">
        <td><strong>${item.nrc}</strong></td>
        <td>${item.subject}</td>
        <td><span class="chip">${item.mode}</span></td>
        <td><span class="chip ${conflictClass(item)}">${item.conflict}</span><small class="mini-label">${item.scheduleLabel || ""}</small></td>
        <td><span class="chip ${item.availabilityClass || "warning"}">${item.availability || "Requiere revision"}</span></td>
        <td>
          <div class="progress-track"><span class="progress-fill" data-progress="${item.match}"></span></div>
          <small class="mini-label">${item.recommendation}</small>
        </td>
        <td>
          <button
            class="button ${actionClass(item)}"
            type="button"
            data-enroll-action
            data-nrc="${item.nrc}"
            data-hold="${item.hold}"
            data-subject="${item.subject}"
            ${item.status === "selected" ? "disabled" : ""}>
            <i data-lucide="${actionIcon(item)}"></i> ${actionLabel(item)}
          </button>
        </td>
      </tr>
    `).join("");
    refreshIcons();
    window.CampusUI?.setProgressBars?.();
    renderWizard();
  }

  function getSelectedNrcs() {
    return (window.CampusStore?.getEnrollment() || [])
      .filter((item) => item.status === "selected")
      .map((item) => item.nrc);
  }

  function getSelectedItems() {
    return (window.CampusStore?.getEnrollment() || [])
      .filter((item) => item.status === "selected");
  }

  function wait(ms) {
    return new Promise((resolve) => window.setTimeout(resolve, ms));
  }

  function setConfirmationState(type, payload = {}) {
    const panel = document.querySelector("[data-enrollment-confirmation]");
    if (!panel) return;

    panel.classList.remove("is-validating", "is-success", "is-warning");
    if (type) panel.classList.add(`is-${type}`);

    if (type === "idle") {
      panel.innerHTML = `
        <div class="confirmation-orbit" aria-hidden="true"></div>
        <span class="eyebrow">Verificacion final</span>
        <h3>Materias listas para confirmar</h3>
        <p>Cuando confirmes, el portal validara rapidamente NRC, horarios, disponibilidad y condiciones academicas antes de mostrar el resumen.</p>
        <div class="validation-stream" data-validation-stream>
          <span>Esperando seleccion</span>
          <span>Horario</span>
          <span>Disponibilidad</span>
          <span>Condiciones</span>
        </div>
      `;
      return;
    }

    if (type === "warning") {
      panel.innerHTML = `
        <div class="confirmation-orbit" aria-hidden="true"></div>
          <span class="eyebrow">Atencion requerida</span>
          <h3>No hay materias seleccionadas</h3>
          <p>Agrega materias o aplica el plan sugerido antes de confirmar tu inscripcion.</p>
          <div class="validation-stream">
            <span class="is-checking">Seleccion pendiente</span>
            <span>Horario</span>
            <span>Disponibilidad</span>
            <span>Condiciones</span>
          </div>
      `;
      return;
    }

    if (type === "validating") {
      const count = payload.items?.length || 0;
      panel.innerHTML = `
        <div class="confirmation-orbit" aria-hidden="true"></div>
        <span class="eyebrow">Validando datos</span>
        <h3>Procesando ${count} materia(s)</h3>
        <p>Estamos cruzando NRC, compatibilidad de horario, disponibilidad y condiciones academicas.</p>
        <div class="validation-stream" data-validation-stream>
          <span data-step="nrc">NRC</span>
          <span data-step="horario">Horario</span>
          <span data-step="disponibilidad">Disponibilidad</span>
          <span data-step="condiciones">Condiciones</span>
        </div>
      `;
      return;
    }

    if (type === "success") {
      const items = payload.items || [];
      panel.innerHTML = `
        <div class="confirmation-orbit" aria-hidden="true"></div>
        <span class="eyebrow">Inscripcion confirmada</span>
        <h3>${items.length} materia(s) validadas</h3>
        <p>Tu carga academica quedo confirmada y se genero una notificacion con el resumen.</p>
        <div class="confirmation-list">
          ${items.map((item, index) => `
            <article class="confirmation-card" style="animation-delay:${index * 90}ms">
              <div>
                <strong>${item.subject}</strong>
                <small>NRC ${item.nrc} | ${item.scheduleLabel || "Horario por confirmar"}</small>
              </div>
              <span class="chip success">${item.availability || "Validada"}</span>
            </article>
          `).join("")}
        </div>
      `;
    }
  }

  async function runValidationAnimation(items) {
    setConfirmationState("validating", { items });
    const stream = document.querySelector("[data-validation-stream]");
    const steps = ["nrc", "horario", "disponibilidad", "condiciones"];

    for (const step of steps) {
      const node = stream?.querySelector(`[data-step="${step}"]`);
      if (node) node.classList.add("is-checking");
      await wait(260);
      if (node) {
        node.classList.remove("is-checking");
        node.classList.add("is-ok");
        node.textContent = `${node.textContent} OK`;
      }
      await wait(120);
    }
  }

  function showConfirmationNotice(items) {
    document.querySelector("[data-enrollment-confirmation-toast]")?.remove();
    const totalSeats = items.reduce((sum, item) => {
      const available = Number(item.seatsAvailable ?? 0);
      return sum + Math.max(available, 0);
    }, 0);
    const modalitySummary = [...new Set(items.map((item) => item.mode).filter(Boolean))].join(" / ") || "Modalidad validada";
    const notice = document.createElement("div");
    notice.className = "confirmation-toast";
    notice.dataset.enrollmentConfirmationToast = "";
    notice.setAttribute("role", "status");
    notice.innerHTML = `
      <div class="confirmation-toast-header">
        <span class="toast-status-dot" aria-hidden="true"></span>
        <div>
          <strong>Inscripcion confirmada</strong>
          <span>${items.length} materia(s) validadas en ruta segura</span>
        </div>
      </div>
      <div class="confirmation-toast-metrics">
        <span>${items.length} materia(s)</span>
        <span>${totalSeats} lugares visibles</span>
        <span>${modalitySummary}</span>
      </div>
      <div class="confirmation-toast-list">
        ${items.slice(0, 3).map((item) => `
          <article>
            <strong>${item.code || item.nrc}</strong>
            <span>${item.subject}</span>
            <small>NRC ${item.nrc} | ${item.scheduleLabel || "Horario validado"} | ${item.availability || "Validada"}</small>
          </article>
        `).join("")}
      </div>
    `;
    document.body.appendChild(notice);
    refreshIcons();
    window.setTimeout(() => {
      notice.classList.add("is-leaving");
      window.setTimeout(() => notice.remove(), 260);
    }, 6200);
  }

  function renderWizard(validation) {
    const wizard = document.querySelector("[data-enrollment-wizard]");
    if (!wizard) return;
    const selectedCount = getSelectedNrcs().length;
    const hasErrors = Boolean(validation?.errors?.length);
    const hasWarnings = Boolean(validation?.warnings?.length);
    const activeIndex = selectedCount ? (hasErrors || hasWarnings ? 1 : 2) : 0;
    const labels = [
      "Elegir materias",
      "Revisar compatibilidad",
      "Confirmar"
    ];

    wizard.innerHTML = labels.map((label, index) => {
      const className = index < activeIndex ? "is-done" : index === activeIndex ? (hasErrors ? "is-warning" : "is-active") : "";
      return `<div class="wizard-step ${className}"><strong>${index + 1}</strong><span>${label}</span></div>`;
    }).join("");

    const state = document.querySelector("[data-wizard-state]");
    if (state) {
      state.textContent = hasErrors ? "Error detectado" : hasWarnings ? "Advertencia activa" : selectedCount ? "Seleccion validada" : "Listo para validar";
      state.className = `chip ${hasErrors ? "danger" : hasWarnings ? "warning" : "success"}`;
    }
  }

  function initEnrollmentActions() {
    document.addEventListener("click", (event) => {
      const button = event.target.closest("[data-enroll-action]");
      if (!button || button.disabled) return;

      const subject = button.dataset.subject;
      const nrc = button.dataset.nrc;
      const needsReview = button.dataset.hold !== "Libre";
      const result = needsReview
        ? window.CampusStore?.requestReview(nrc)
        : window.CampusStore?.enroll(nrc);

      if (!result?.ok) {
        window.CampusUI?.toast(result?.reason || `${subject}: no fue posible inscribir.`, "warning");
        if (result?.conflict) showScheduleShock(result.item, result.conflict);
        renderEnrollment();
        return;
      }

      const message = needsReview
        ? `${subject}: solicitud enviada a control escolar.`
        : `${subject}: materia agregada a tu carga academica.`;
      window.CampusUI?.toast(message, needsReview ? "warning" : "success");
      renderEnrollment();
    });

    document.addEventListener("click", (event) => {
      const button = event.target.closest("[data-apply-plan]");
      if (!button) return;
      const result = window.CampusStore?.applySuggestedPlan();
      renderEnrollment();

      if (!result) {
        window.CampusUI?.toast("No se pudo aplicar el plan sugerido.", "warning");
        return;
      }

      const selectedText = result.selected.length
        ? `${result.selected.length} materia(s) agregadas`
        : "Sin materias nuevas";
      const skippedText = result.skipped.length
        ? `; ${result.skipped.length} omitida(s) por choque o condicion academica.`
        : ".";
      window.CampusUI?.toast(`${selectedText}${skippedText}`, result.skipped.length ? "warning" : "success");
      const conflict = result.skipped.find((item) => /choque/i.test(item.reason || ""));
      if (conflict) showScheduleShock(conflict, { subject: conflict.reason.replace(/^Choque de horario con\s*/i, "") });
    });

    document.addEventListener("click", (event) => {
      if (!event.target.closest("[data-validate-selection]")) return;
      const selected = getSelectedNrcs();
      const validation = window.CampusAPI?.validateEnrollmentSelection?.(selected);
      renderWizard(validation);
      const summary = document.querySelector("[data-validation-summary]");
      if (summary) {
        summary.textContent = validation?.ok
          ? `Seleccion valida con ${validation.warnings.length} advertencia(s).`
          : validation.errors.join(" ");
      }
      window.CampusUI?.toast(validation?.ok ? "Seleccion validada correctamente." : "La seleccion tiene errores por corregir.", validation?.ok ? "success" : "warning");
    });

    document.addEventListener("click", (event) => {
      const confirmButton = event.target.closest("[data-confirm-enrollment]");
      if (!confirmButton) return;
      const selected = getSelectedNrcs();
      const selectedItems = getSelectedItems();
      const summary = document.querySelector("[data-validation-summary]");

      if (!selected.length) {
        setConfirmationState("warning");
        if (summary) summary.textContent = "Selecciona al menos una materia antes de confirmar.";
        window.CampusUI?.toast("Selecciona al menos una materia antes de confirmar.", "warning");
        return;
      }

      confirmButton.disabled = true;
      runValidationAnimation(selectedItems).then(() => {
        const result = window.CampusAPI?.submitEnrollment?.(selected);
        if (summary) {
          summary.textContent = result?.ok
            ? "Inscripcion confirmada y notificacion generada."
            : "No se pudo confirmar: " + (result?.validation?.errors || []).join(" ");
        }
        renderWizard(result?.validation);
        if (result?.ok) {
          setConfirmationState("success", { items: selectedItems });
          showConfirmationNotice(selectedItems);
        } else {
          setConfirmationState("warning");
        }
        window.CampusUI?.toast(result?.ok ? "Inscripcion confirmada." : "Corrige los errores antes de confirmar.", result?.ok ? "success" : "warning");
      }).catch(() => {
        setConfirmationState("warning");
        window.CampusUI?.toast("No fue posible completar la validacion visual.", "warning");
      }).finally(() => {
        confirmButton.disabled = false;
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderEnrollment();
    setConfirmationState("idle");
    initEnrollmentActions();
  });
})();
