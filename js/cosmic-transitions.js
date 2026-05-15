(function () {
  document.addEventListener("DOMContentLoaded", () => {
    if (window.UACJMotion) return;
    window.UACJMetricsReady = true;
    document.dispatchEvent(new CustomEvent("uacj:page-ready-for-metrics"));
  });
})();
