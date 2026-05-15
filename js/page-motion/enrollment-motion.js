(function () {
  function ready(callback) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", callback);
    } else {
      callback();
    }
  }

  function burst(button) {
    if (!button) return;
    button.classList.remove("motion-action-burst");
    void button.offsetWidth;
    button.classList.add("motion-action-burst");
    window.setTimeout(() => button.classList.remove("motion-action-burst"), 900);
  }

  function observeConfirmationToasts() {
    if (window.UACJEnrollmentMotion?.observer) return;
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return;
          if (node.matches(".confirmation-toast")) {
            node.classList.add("motion-enrollment-toast");
            window.UACJMotion?.pulse?.(node, { className: "motion-toast-arrival", duration: 1100 });
          }
        });
      });
    });
    observer.observe(document.body, { childList: true });
    window.UACJEnrollmentMotion.observer = observer;
  }

  function init() {
    if (document.documentElement.dataset.page !== "enrollment") return;
    document.documentElement.classList.add("enrollment-motion-ready");
    observeConfirmationToasts();
  }

  window.UACJEnrollmentMotion = window.UACJEnrollmentMotion || {
    version: "20260514-v12",
    burst
  };

  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-apply-plan], [data-validate-selection], [data-confirm-enrollment], [data-enroll-action]");
    if (button) burst(button);
  });

  ready(init);
  document.addEventListener("uacj:motion-ready", init);
})();

