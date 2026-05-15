(function () {
  const presets = window.UACJMotionPresets || {};
  const baseMotion = window.UACJMotion || {};
  const moduleRegistry = baseMotion.modules || new Map();
  let initialized = false;

  function isReducedMotion() {
    return Boolean(presets.isReducedMotion?.());
  }

  function getViewMode() {
    return document.documentElement.dataset.viewMode || "desktop";
  }

  function getTheme() {
    return document.documentElement.dataset.theme || "dark";
  }

  function emit(name, detail) {
    document.dispatchEvent(new CustomEvent(name, { detail: detail || {} }));
  }

  function gsap() {
    return window.UACJMotion?.deps?.gsap || window.gsap || null;
  }

  function safeAnimate(targets, vars, fallbackClass) {
    const motionGsap = gsap();
    const elements = typeof targets === "string" ? document.querySelectorAll(targets) : targets;
    if (motionGsap && !isReducedMotion()) {
      return motionGsap.to(elements, vars);
    }
    if (fallbackClass) {
      (elements instanceof Element ? [elements] : [...elements]).forEach((item) => item.classList.add(fallbackClass));
    }
    return null;
  }

  function reveal(scope, options = {}) {
    const root = scope instanceof Element ? scope : document.querySelector(scope || "body");
    if (!root) return;
    const items = root.querySelectorAll(options.selector || ".reveal, .motion-stagger-item");
    if (!items.length) return;
    const motionGsap = gsap();
    if (motionGsap && !isReducedMotion()) {
      motionGsap.fromTo(items, {
        opacity: 0,
        y: options.y || 12,
        filter: "blur(8px)"
      }, {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: options.duration || presets.durations?.panel || 0.42,
        stagger: options.stagger || 0.08,
        ease: presets.easings?.entrance || "power3.out",
        overwrite: true
      });
      return;
    }
    items.forEach((item) => item.classList.add("motion-visible"));
  }

  function pulse(target, options = {}) {
    const element = target instanceof Element ? target : document.querySelector(target);
    if (!element) return;
    element.classList.add(options.className || "motion-soft-pulse");
    const duration = options.duration || 980;
    window.setTimeout(() => element.classList.remove(options.className || "motion-soft-pulse"), duration);
  }

  function bindMagneticButton(target, options = {}) {
    const button = target instanceof Element ? target : document.querySelector(target);
    if (!button || button.dataset.motionMagnetic === "true") return;
    button.dataset.motionMagnetic = "true";
    button.classList.add("motion-magnetic-button");

    const reset = () => {
      button.style.setProperty("--magnet-x", "0px");
      button.style.setProperty("--magnet-y", "0px");
      button.classList.remove("is-magnetized");
    };

    button.addEventListener("pointermove", (event) => {
      if (isReducedMotion() || getViewMode() === "mobile" || event.pointerType === "touch") return;
      const rect = button.getBoundingClientRect();
      const strength = Number(options.strength || 0.13);
      const x = (event.clientX - rect.left - rect.width / 2) * strength;
      const y = (event.clientY - rect.top - rect.height / 2) * strength;
      button.style.setProperty("--magnet-x", `${x.toFixed(2)}px`);
      button.style.setProperty("--magnet-y", `${y.toFixed(2)}px`);
      button.classList.add("is-magnetized");
    });

    button.addEventListener("pointerleave", reset);
    button.addEventListener("blur", reset);
    button.addEventListener("pointerdown", () => pulse(button, { className: "motion-button-tap", duration: 420 }));
  }

  function showMotionToast(options = {}) {
    const toast = document.createElement("div");
    toast.className = `motion-toast ${options.type || "info"}`;
    toast.setAttribute("role", "status");
    toast.innerHTML = options.html || `<strong>${options.title || "Estado actualizado"}</strong><span>${options.message || ""}</span>`;
    document.body.appendChild(toast);
    window.requestAnimationFrame(() => toast.classList.add("is-visible"));
    window.setTimeout(() => {
      toast.classList.remove("is-visible");
      window.setTimeout(() => toast.remove(), 260);
    }, options.duration || 3600);
    return toast;
  }

  function recoverInteractiveState() {
    document.querySelectorAll(".is-scanning, .motion-button-tap, .is-magnetized, .motion-action-burst").forEach((item) => {
      item.classList.remove("is-scanning", "motion-button-tap", "is-magnetized", "motion-action-burst");
      item.style.removeProperty("--magnet-x");
      item.style.removeProperty("--magnet-y");
    });
    if (baseMotion.state) baseMotion.state.isTransitioning = false;
    emit("uacj:motion-recovered");
  }

  function registerPageModule(name, handler) {
    if (!name || typeof handler !== "function") return;
    moduleRegistry.set(name, handler);
    if (initialized) handler(window.UACJMotion);
  }

  function destroyPageModule(name) {
    const handler = moduleRegistry.get(name);
    if (handler?.destroy) handler.destroy();
    moduleRegistry.delete(name);
  }

  function decorateGlobalMotion() {
    document.documentElement.classList.add("motion-ready");
    document.documentElement.classList.toggle("motion-reduced", isReducedMotion());
    document.querySelectorAll("[data-login-form]").forEach((form) => {
      form.classList.add("motion-access-panel");
      const button = form.querySelector(".button-login");
      if (button) bindMagneticButton(button);
    });
    document.querySelectorAll(".trust-row span").forEach((chip, index) => {
      chip.classList.add("motion-live-chip");
      chip.style.setProperty("--chip-delay", `${index * 460}ms`);
    });
    document.querySelectorAll("[data-global-search-open]").forEach((button) => {
      if (button.dataset.motionSpotlight === "true") return;
      button.dataset.motionSpotlight = "true";
      button.addEventListener("click", () => {
        document.body.classList.add("spotlight-arm");
        window.setTimeout(() => document.body.classList.remove("spotlight-arm"), 1100);
      });
    });
  }

  function init() {
    if (initialized) {
      decorateGlobalMotion();
      return window.UACJMotion;
    }
    initialized = true;
    decorateGlobalMotion();
    moduleRegistry.forEach((handler) => handler(window.UACJMotion));
    emit("uacj:motion-ready", { version: "20260514-v12", theme: getTheme(), viewMode: getViewMode() });
    return window.UACJMotion;
  }

  window.UACJMotion = Object.assign(baseMotion, {
    version: "20260514-v12",
    modules: moduleRegistry,
    ready: true,
    isReducedMotion,
    getViewMode,
    getTheme,
    safeAnimate,
    reveal,
    pulse,
    bindMagneticButton,
    showMotionToast,
    recoverInteractiveState,
    registerPageModule,
    destroyPageModule,
    emit
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
  window.addEventListener("pageshow", () => window.setTimeout(() => {
    recoverInteractiveState();
    decorateGlobalMotion();
  }, 0));
  document.addEventListener("uacj:runtime-recovered", recoverInteractiveState);
})();

