(function () {
  function ready(callback) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", callback);
    } else {
      callback();
    }
  }

  function enhanceHero() {
    const page = document.documentElement.dataset.page;
    if (page !== "home" && page !== "login") return;

    const hero = document.querySelector(".hero-student-entry");
    if (!hero || hero.dataset.portalLive === "true") return;
    hero.dataset.portalLive = "true";
    hero.classList.add("portal-live-uacj");

    const layers = [
      hero.querySelector(".hero-copy"),
      ...hero.querySelectorAll(".trust-row span"),
      hero.querySelector("[data-login-form]"),
      hero.querySelector(".button-login")
    ].filter(Boolean);

    layers.forEach((layer, index) => {
      layer.classList.add("portal-live-layer");
      layer.style.setProperty("--portal-layer-delay", `${index * 130}ms`);
    });

    const support = hero.querySelector(".entry-support-grid");
    if (support && !support.querySelector("[data-entry-flow-line]")) {
      const flow = document.createElement("div");
      flow.className = "entry-flow-line";
      flow.dataset.entryFlowLine = "";
      flow.setAttribute("aria-hidden", "true");
      flow.innerHTML = `
        <span>Inicio</span>
        <span>Login</span>
        <span>Inscripcion</span>
        <span>Pagos</span>
        <span>Avisos</span>
      `;
      support.prepend(flow);
    }

    window.UACJMotion?.reveal?.(hero, {
      selector: ".portal-live-layer",
      duration: 0.56,
      stagger: 0.08,
      y: 10
    });
  }

  function bindLoginScan() {
    document.querySelectorAll("[data-login-form]").forEach((form) => {
      if (form.dataset.motionLoginScan === "true") return;
      form.dataset.motionLoginScan = "true";
      const button = form.querySelector(".button-login");
      form.addEventListener("submit", () => {
        button?.classList.add("is-scanning");
      });
    });
  }

  function init() {
    enhanceHero();
    bindLoginScan();
  }

  ready(init);
  document.addEventListener("uacj:motion-ready", init);
  document.addEventListener("uacj:runtime-recovered", init);
})();

