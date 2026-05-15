(function () {
  function refreshIcons() {
    try {
      if (window.lucide) window.lucide.createIcons();
    } catch (error) {
      console.warn("Iconos de pagos omitidos", error);
    }
  }

  function getPendingCount(payments) {
    return payments.filter((payment) => payment.status !== "Pagado").length;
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

  function paymentState(payment) {
    if (payment.status === "Pagado") return "paid";
    const days = daysUntil(payment.due);
    if (days < 0) return "overdue";
    if (days <= 2) return "soon";
    return "pending";
  }

  function updatePaymentSummary(payments) {
    const badge = document.querySelector("[data-payment-summary]");
    if (!badge) return;
    const pending = getPendingCount(payments);
    badge.textContent = pending === 1 ? "1 pendiente" : `${pending} pendientes`;
    badge.classList.toggle("warning", pending > 0);
    badge.classList.toggle("success", pending === 0);
  }

  function updatePaymentProgress(payments, options = {}) {
    const pending = getPendingCount(payments);
    const total = payments.reduce((sum, payment) => sum + Number(payment.amount || 0), 0) || payments.length || 1;
    const paid = payments.reduce((sum, payment) => (
      payment.status === "Pagado" ? sum + Number(payment.amount || 0) : sum
    ), 0);
    const ratio = pending === 0 ? 1 : Math.max(0, Math.min(0.99, paid / total));
    const percent = Math.round(ratio * 100);
    const label = document.querySelector("[data-payment-progress-label]");
    const canvas = document.querySelector("[data-payment-donut]");
    const stage = document.querySelector("[data-payment-complete-stage]");
    const missing = document.querySelector("[data-payment-missing]");

    if (label) {
      label.textContent = `${percent}%`;
      label.classList.toggle("success", percent === 100);
      label.classList.toggle("warning", percent < 100);
    }

    if (canvas) {
      canvas.dataset.value = String(ratio);
      window.CampusCharts?.drawDonut?.(canvas, ratio);
    }

    if (missing) {
      if (pending === 0) {
        missing.textContent = "Todos los pagos estan liberados para continuar la inscripcion.";
        missing.classList.add("success");
      } else {
        const pendingPayments = payments.filter((payment) => payment.status !== "Pagado");
        const remaining = pendingPayments.reduce((sum, payment) => sum + Number(payment.amount || 0), 0);
        const next = pendingPayments
          .slice()
          .sort((a, b) => daysUntil(a.due) - daysUntil(b.due))[0];
        missing.textContent = `Faltan ${pending} pago(s) por liberar: ${remaining.toLocaleString("es-MX", { style: "currency", currency: "MXN" })}. Proximo: ${next?.concept || "pago pendiente"}.`;
        missing.classList.remove("success");
      }
    }

    if (stage) {
      const complete = percent === 100;
      stage.hidden = !complete;
      stage.classList.toggle("is-active", complete);
      if (complete && options.animate && stage.dataset.announced !== "true") {
        stage.dataset.announced = "true";
        window.CampusUI?.toast?.("Pagos liberados al 100%. Bloqueo financiero cerrado.");
        window.CampusStore?.createNotification?.({
          type: "Pago",
          title: "Tus pagos quedaron liberados al 100%.",
          time: "Ahora",
          unread: true
        });
      }
    }
  }

  function receiptText(receipt) {
    return [
      "UACJ Smart Campus - Recibo universitario",
      `Folio: ${receipt.folio}`,
      `Fecha: ${receipt.date}`,
      `Concepto: ${receipt.concept}`,
      `Monto: ${receipt.amount}`,
      `Estado: ${receipt.status}`,
      "",
      "Este recibo pertenece al prototipo UACJ Smart Campus."
    ].join("\n");
  }

  function downloadReceipt(receipt) {
    if (!receipt) return;
    const blob = new Blob([receiptText(receipt)], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const safeFolio = String(receipt.folio || "recibo-uacj").replace(/[^a-z0-9-]+/gi, "-");
    link.href = url;
    link.download = `${safeFolio}.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 800);
    window.CampusUI?.toast?.("Recibo descargado.");
  }

  function receiptMarkup(receipt) {
    return `
      <div class="modal-backdrop" data-receipt-modal>
        <article class="receipt-modal" role="dialog" aria-modal="true" aria-labelledby="receipt-title">
          <button class="icon-button modal-close" type="button" data-close-receipt aria-label="Cerrar recibo">
            <i data-lucide="x"></i>
          </button>
          <span class="eyebrow">Recibo universitario</span>
          <h2 id="receipt-title">Pago confirmado</h2>
          <dl class="receipt-list">
            <div><dt>Folio</dt><dd>${receipt.folio}</dd></div>
            <div><dt>Fecha</dt><dd>${receipt.date}</dd></div>
            <div><dt>Concepto</dt><dd>${receipt.concept}</dd></div>
            <div><dt>Monto</dt><dd>${receipt.amount}</dd></div>
            <div><dt>Estado</dt><dd><span class="chip success">${receipt.status}</span></dd></div>
          </dl>
          <button class="receipt-download-button" type="button" data-download-receipt data-receipt-id="${receipt.folio}">
            <i data-lucide="download"></i>
            Descargar recibo
          </button>
        </article>
      </div>
    `;
  }

  function showReceipt(receipt) {
    document.querySelector("[data-receipt-modal]")?.remove();
    document.body.insertAdjacentHTML("beforeend", receiptMarkup(receipt));
    window.CampusUI?.refreshIcons?.();
    refreshIcons();
  }

  function showPaymentRecap(receipt, payments) {
    if (!receipt) return;
    document.querySelector("[data-payment-recap]")?.remove();
    const pending = getPendingCount(payments);
    const total = payments.reduce((sum, payment) => sum + Number(payment.amount || 0), 0) || 1;
    const paid = payments.reduce((sum, payment) => payment.status === "Pagado" ? sum + Number(payment.amount || 0) : sum, 0);
    const percent = pending === 0 ? 100 : Math.round(Math.max(0, Math.min(0.99, paid / total)) * 100);
    const recap = document.createElement("div");
    recap.className = "payment-recap-toast";
    recap.dataset.paymentRecap = "";
    recap.setAttribute("role", "status");
    recap.setAttribute("aria-live", "polite");
    recap.innerHTML = `
      <span class="eyebrow">Pago confirmado</span>
      <h2>${receipt.concept}</h2>
      <p>El sistema recalculo tu liberacion de pagos con el monto realmente pagado.</p>
      <div class="payment-recap-grid">
        <span><small>Folio</small><strong>${receipt.folio}</strong></span>
        <span><small>Monto</small><strong>${receipt.amount}</strong></span>
        <span><small>Estado</small><strong>${receipt.status}</strong></span>
        <span><small>Liberacion</small><strong>${percent}%</strong></span>
      </div>
      <div class="payment-recap-actions">
        <button class="payment-recap-download" type="button" data-download-receipt data-receipt-id="${receipt.folio}">
          <i data-lucide="download"></i>
          Descargar recibo
        </button>
      </div>
    `;
    recap._receipt = receipt;
    document.body.appendChild(recap);
    refreshIcons();
    window.setTimeout(() => {
      recap.classList.add("is-leaving");
      window.setTimeout(() => recap.remove(), 280);
    }, window.UACJMotionPresets?.confirmations?.payments || 6000);
  }

  function renderPayments() {
    const list = document.querySelector("[data-payments-list]");
    if (!list) return;

    const payments = window.CampusStore?.getPayments() || window.CampusData.payments;
    updatePaymentSummary(payments);
    updatePaymentProgress(payments);

    list.innerHTML = payments.map((payment) => {
      const state = paymentState(payment);
      const stateLabel = state === "paid" ? "Pagado" : state === "overdue" ? "Vencido" : state === "soon" ? "Proximo vencimiento" : "Pendiente";
      return `
      <article class="payment-row ${payment.status === "Pagado" ? "is-paid" : "is-pending"} is-${state}" data-search-item="payments">
        <div>
          <h3>${payment.concept}</h3>
          <p>Vence ${payment.due}</p>
          <small class="mini-label">${stateLabel}</small>
        </div>
        <strong>${payment.amountLabel || payment.amount}</strong>
        <span class="chip ${payment.status === "Pagado" ? "success" : state === "overdue" ? "danger" : "warning"}">${payment.status}</span>
        <button
          class="button ${payment.status === "Pagado" ? "button-ghost" : "button-primary"}"
          type="button"
          data-pay-action
          data-payment-id="${payment.id}"
          data-status="${payment.status}"
          data-concept="${payment.concept}">
          <i data-lucide="${payment.status === "Pagado" ? "receipt" : "credit-card"}"></i>
          ${payment.status === "Pagado" ? "Recibo" : "Pagar"}
        </button>
      </article>
    `;
    }).join("");
    refreshIcons();
  }

  function initPaymentActions() {
    document.addEventListener("click", (event) => {
      if (event.target.closest("[data-close-receipt]") || event.target.matches("[data-receipt-modal]")) {
        document.querySelector("[data-receipt-modal]")?.remove();
        return;
      }

      const downloadButton = event.target.closest("[data-download-receipt]");
      if (downloadButton) {
        const paymentReceipts = window.CampusStore?.getPayments?.() || [];
        const receipt = document.querySelector("[data-payment-recap]")?._receipt
          || paymentReceipts.map((payment) => payment.receipt).find((item) => item?.folio === downloadButton.dataset.receiptId);
        downloadReceipt(receipt);
        return;
      }

      const button = event.target.closest("[data-pay-action]");
      if (!button) return;

      const concept = button.dataset.concept;
      const paymentId = button.dataset.paymentId;

      if (button.dataset.status === "Pagado") {
        const receipt = window.CampusStore?.getReceipt(paymentId);
        if (receipt) showReceipt(receipt);
        window.CampusUI?.toast(`Recibo disponible para ${concept}.`);
        return;
      }

      const result = window.CampusStore?.pay(paymentId);
      if (result?.receipt) showReceipt(result.receipt);
      renderPayments();
      const payments = window.CampusStore?.getPayments() || window.CampusData.payments;
      updatePaymentProgress(payments, { animate: true });
      if (result?.receipt) showPaymentRecap(result.receipt, payments);
      window.CampusUI?.toast(`${concept}: pago simulado y estado liberado.`);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderPayments();
    initPaymentActions();
  });
})();
