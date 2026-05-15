(function () {
  function hideLoader() {
    const loader = document.querySelector("[data-loader]");
    if (!loader) return;
    window.setTimeout(() => loader.classList.add("is-hidden"), 180);
  }

  function initReveal() {
    const elements = document.querySelectorAll(".reveal, .stat-card, .chart-card, .content-panel");
    if (!elements.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    elements.forEach((element) => observer.observe(element));
  }

  function animateCounters() {
    const counters = document.querySelectorAll("[data-counter]");
    counters.forEach((counter) => {
      if (counter.dataset.counterAnimated === "true") return;
      counter.dataset.counterAnimated = "true";
      const target = Number(counter.dataset.counter);
      const suffix = counter.dataset.suffix || "";
      const decimals = Number.isInteger(target) ? 0 : 1;
      const duration = 1100;
      const startTime = performance.now();

      function tick(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = target * eased;
        counter.textContent = `${value.toFixed(decimals)}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      }

      requestAnimationFrame(tick);
    });
  }

  function initTilt() {
    document.querySelectorAll("[data-tilt]").forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width - 0.5) * 8;
        const y = ((event.clientY - rect.top) / rect.height - 0.5) * -8;
        card.style.transform = `perspective(900px) rotateY(${x}deg) rotateX(${y}deg)`;
      });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    hideLoader();
    initReveal();
    initTilt();
    if (window.UACJMotion) {
      return;
    }

    if (window.UACJMetricsReady) {
      animateCounters();
    } else {
      document.addEventListener("uacj:page-ready-for-metrics", animateCounters, { once: true });
    }
  });
})();
