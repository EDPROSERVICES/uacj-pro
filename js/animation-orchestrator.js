(function () {
  const scriptUrl = document.currentScript?.src || window.location.href;
  const scriptBase = new URL(".", scriptUrl);
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const page = document.documentElement.dataset.page || "home";
  const protectedPages = new Set([
    "student",
    "subjects",
    "curriculum",
    "enrollment",
    "calendar",
    "notifications",
    "payments",
    "profile",
    "settings",
    "support",
    "admin"
  ]);

  function preferences() {
    return window.CampusStore?.getPreferences?.() || {};
  }

  function dispatch(name, detail) {
    document.dispatchEvent(new CustomEvent(name, { detail: detail || {} }));
  }

  function sameOriginInternal(url) {
    if (url.origin !== window.location.origin) return false;
    return url.pathname.endsWith(".html") || url.pathname.endsWith("/") || url.pathname === "";
  }

  function safeReturnTarget() {
    const params = new URLSearchParams(window.location.search);
    const returnTo = params.get("returnTo");
    if (!returnTo) return null;
    try {
      const url = new URL(returnTo, window.location.href);
      if (!sameOriginInternal(url)) return null;
      if (url.pathname.endsWith("login.html") || url.pathname.endsWith("index.html")) return null;
      return `${url.pathname.split("/").pop()}${url.search}${url.hash}`;
    } catch (error) {
      return null;
    }
  }

  function shouldGuardPage() {
    return protectedPages.has(page);
  }

  function guardProtectedPage() {
    if (!shouldGuardPage()) return false;

    const session = window.CampusStore?.getCurrentUser?.();
    const current = window.location.pathname.split("/").pop() || "index.html";

    if (page === "admin") {
      window.location.replace(session ? "dashboard-student.html" : `login.html?returnTo=${encodeURIComponent("dashboard-student.html")}`);
      return true;
    }

    if (!session) {
      window.location.replace(`login.html?returnTo=${encodeURIComponent(current + window.location.search + window.location.hash)}`);
      return true;
    }

    return false;
  }

  function shouldAnimateLink(link, event) {
    if (!link || event.defaultPrevented) return false;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false;
    if (link.target && link.target !== "_self") return false;
    if (link.hasAttribute("download")) return false;
    if (link.closest("form") && link.matches("[type='submit'], button")) return false;

    const href = link.getAttribute("href") || "";
    if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return false;

    const url = new URL(href, window.location.href);
    if (!sameOriginInternal(url)) return false;
    if (url.pathname === window.location.pathname && url.hash) return false;
    return true;
  }

  const UACJMotion = {
    state: {
      isInitialized: false,
      isTransitioning: false,
      isReducedMotion: false,
      hasLenis: false,
      hasGSAP: false,
      currentPage: page
    },
    deps: {
      gsap: null,
      Lenis: null
    },
    lenis: null,
    rafId: 0,
    listeners: [],
    reducedOverride: null,

    async loadDependencies() {
      try {
        const gsapModule = await import(new URL("../node_modules/gsap/index.js", scriptBase).href);
        this.deps.gsap = gsapModule.gsap || gsapModule.default || null;
        this.state.hasGSAP = Boolean(this.deps.gsap);
      } catch (error) {
        this.state.hasGSAP = false;
      }

      try {
        const lenisModule = await import(new URL("../node_modules/lenis/dist/lenis.mjs", scriptBase).href);
        this.deps.Lenis = lenisModule.default || lenisModule.Lenis || null;
        this.state.hasLenis = Boolean(this.deps.Lenis);
      } catch (error) {
        this.state.hasLenis = false;
      }
    },

    isMotionReduced() {
      const prefs = preferences();
      return Boolean(
        prefersReduced.matches ||
        this.reducedOverride === true ||
        prefs.animations === false ||
        prefs.animationLevel === "minima"
      );
    },

    setReducedMotion(enabled) {
      this.reducedOverride = Boolean(enabled);
      this.state.isReducedMotion = this.isMotionReduced();
      document.body.classList.toggle("motion-muted", this.state.isReducedMotion);
      document.body.classList.toggle("motion-minimal", this.state.isReducedMotion);
      dispatch("uacj:reduced-motion-change", { enabled: this.state.isReducedMotion });
    },

    async init() {
      if (this.state.isInitialized) return this;
      if (guardProtectedPage()) return this;

      this.state.isInitialized = true;
      this.state.isReducedMotion = this.isMotionReduced();
      document.documentElement.dataset.motionOrchestrator = "ready";
      document.body.classList.toggle("motion-muted", this.state.isReducedMotion);
      document.body.classList.toggle("motion-minimal", this.state.isReducedMotion);
      await this.loadDependencies();
      this.initLenis();
      document.documentElement.dataset.motionGsap = this.state.hasGSAP ? "ready" : "fallback";
      document.documentElement.dataset.motionLenis = this.lenis ? "ready" : "fallback";
      this.initUniverse();
      this.initPageTransitions();
      this.initMicroInteractions();
      this.initTitleStorms();
      this.prepareMetrics();
      this.playIncomingReveal();
      dispatch("uacj:motion-ready", { state: Object.assign({}, this.state) });
      return this;
    },

    initLenis() {
      if (this.lenis || this.state.isReducedMotion || !this.deps.Lenis) return null;
      try {
        this.lenis = new this.deps.Lenis({
          duration: 1.05,
          smoothWheel: true,
          syncTouch: false,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
        });

        const loop = (time) => {
          this.lenis?.raf(time);
          this.rafId = window.requestAnimationFrame(loop);
        };
        this.rafId = window.requestAnimationFrame(loop);
        this.state.hasLenis = true;
      } catch (error) {
        this.state.hasLenis = false;
      }
      return this.lenis;
    },

    initUniverse() {
      const canvas = document.querySelector("[data-particles]");
      if (!canvas) return false;
      canvas.dataset.motionLayer = "universe";
      canvas.hidden = this.state.isReducedMotion || preferences().animations === false;
      return true;
    },

    initPageTransitions() {
      if (this.listeners.some((item) => item.name === "transition-click")) return;

      const onClick = (event) => {
        const link = event.target.closest("a[href]");
        if (!shouldAnimateLink(link, event)) return;

        if (this.state.isReducedMotion) return;
        event.preventDefault();
        this.runPageTransition(link.href);
      };

      document.addEventListener("click", onClick);
      this.listeners.push({ name: "transition-click", target: document, type: "click", handler: onClick });
    },

    runPageTransition(href) {
      if (this.state.isTransitioning) return;
      this.state.isTransitioning = true;
      const gsap = this.deps.gsap;
      const content = document.querySelectorAll("main, .page-shell, .topbar, .footer");
      const destination = this.resolveProtectedDestination(href);

      dispatch("uacj:page-transition-start", { href: destination });
      window.sessionStorage.setItem("uacj-motion-reveal", "fast");

      if (!gsap) {
        window.setTimeout(() => {
          window.location.href = destination;
        }, 120);
        return;
      }

      document.body.classList.add("fast-transitioning");
      gsap.killTweensOf([...content]);
      const timeline = gsap.timeline({
        defaults: { ease: "power2.out" },
        onComplete: () => {
          window.location.href = destination;
        }
      });

      timeline
        .to(content, { opacity: 0.78, y: -4, filter: "brightness(0.92) saturate(1.08)", duration: 0.16 }, 0)
        .to(content, { opacity: 0.62, y: -7, duration: 0.08 }, 0.16);
    },

    resolveProtectedDestination(href) {
      try {
        const url = new URL(href, window.location.href);
        const file = url.pathname.split("/").pop() || "index.html";
        const protectedFiles = new Set([
          "dashboard-student.html",
          "subjects.html",
          "curriculum.html",
          "enrollment.html",
          "calendar.html",
          "notifications.html",
          "payments.html",
          "settings.html",
          "support.html",
          "profile.html"
        ]);
        const session = window.CampusStore?.getCurrentUser?.();
        if (!session && protectedFiles.has(file)) {
          return `login.html?returnTo=${encodeURIComponent(file + url.search + url.hash)}`;
        }
      } catch (error) {
        return href;
      }
      return href;
    },

    playIncomingReveal() {
      const hadTransition = window.sessionStorage.getItem("uacj-motion-reveal") === "fast";
      window.sessionStorage.removeItem("uacj-motion-reveal");
      const gsap = this.deps.gsap;
      const content = document.querySelectorAll("main, .page-shell, .topbar, .footer");

      if (gsap && !this.state.isReducedMotion && content.length) {
        gsap.fromTo(content, {
          opacity: hadTransition ? 0.72 : 0.9,
          y: hadTransition ? 7 : 0,
          filter: hadTransition ? "brightness(1.08) saturate(1.08)" : "none"
        }, {
          opacity: 1,
          y: 0,
          filter: "none",
          duration: hadTransition ? 0.26 : 0.2,
          stagger: 0.04,
          ease: "power2.out",
          onComplete: () => {
            document.body.classList.remove("fast-transitioning");
            dispatch("uacj:page-transition-end", { page });
            this.playMetricsAfterTransition();
          }
        });
        return;
      }

      window.setTimeout(() => {
        dispatch("uacj:page-transition-end", { page });
        this.playMetricsAfterTransition();
      }, this.state.isReducedMotion ? 120 : 420);
    },

    initMicroInteractions() {
      const gsap = this.deps.gsap;
      if (!gsap || this.state.isReducedMotion) return;

      const interactive = document.querySelectorAll(".topnav a, .side-nav a, .button, .theme-toggle, .entry-card, .feature-card, .content-panel");
      interactive.forEach((element) => {
        if (element.dataset.gsapMicro === "true") return;
        element.dataset.gsapMicro = "true";

        const enter = () => gsap.to(element, {
          y: -2,
          boxShadow: "0 0 24px rgba(124, 58, 237, 0.22), 0 0 18px rgba(214, 180, 90, 0.12)",
          duration: 0.22,
          overwrite: true,
          ease: "power2.out"
        });
        const leave = () => gsap.to(element, {
          y: 0,
          boxShadow: "",
          duration: 0.24,
          overwrite: true,
          ease: "power2.out"
        });

        element.addEventListener("pointerenter", enter);
        element.addEventListener("pointerleave", leave);
        element.addEventListener("focus", enter);
        element.addEventListener("blur", leave);
      });
    },

    initTitleStorms() {
      document.querySelectorAll("h1").forEach((title, index) => {
        if (title.dataset.titleStormReady === "true") return;
        const text = title.textContent.trim().replace(/\s+/g, " ");
        if (!text) return;

        title.dataset.titleStormReady = "true";
        title.dataset.titleVariant = String((index % 5) + 1);
        title.style.setProperty("--title-delay", `${Math.min(index * 90, 360)}ms`);
        title.classList.add("title-storm", `title-storm-${page}`);
        title.setAttribute("aria-label", text);
        title.textContent = "";

        const ghost = document.createElement("span");
        ghost.className = "title-storm-ghost";
        ghost.setAttribute("aria-hidden", "true");
        ghost.textContent = text;

        const live = document.createElement("span");
        live.className = "title-storm-live";
        live.setAttribute("aria-hidden", "true");
        live.textContent = text;

        title.append(ghost, live);
      });
    },

    prepareMetrics() {
      window.UACJMetricsReady = false;

      document.querySelectorAll("[data-progress]").forEach((bar) => {
        const value = Number(bar.dataset.progress || 0);
        bar.dataset.progressTarget = `${Math.max(0, Math.min(value, 100))}%`;
        bar.style.setProperty("--progress", "0%");
      });

      document.querySelectorAll("[data-counter]").forEach((counter) => {
        counter.dataset.counterTarget = counter.dataset.counter || counter.textContent || "0";
        counter.dataset.counterAnimated = "false";
        counter.textContent = `0${counter.dataset.suffix || ""}`;
      });
    },

    playMetricsAfterTransition() {
      const gsap = this.deps.gsap;
      const delay = this.state.isReducedMotion ? 120 : 420;

      window.setTimeout(() => {
        window.UACJMetricsReady = true;
        dispatch("uacj:page-ready-for-metrics", { page });

        document.querySelectorAll("[data-progress]").forEach((bar, index) => {
          const target = bar.dataset.progressTarget || `${Number(bar.dataset.progress || 0)}%`;
          if (gsap && !this.state.isReducedMotion) {
            gsap.to(bar, {
              "--progress": target,
              duration: 0.9,
              delay: index * 0.08,
              ease: "power3.out"
            });
          } else {
            bar.style.setProperty("--progress", target);
          }
        });

        document.querySelectorAll("[data-counter]").forEach((counter, index) => {
          if (counter.dataset.motionCounterDone === "true") return;
          counter.dataset.motionCounterDone = "true";
          const target = Number(counter.dataset.counterTarget || counter.dataset.counter || 0);
          const suffix = counter.dataset.suffix || "";
          const decimals = Number.isInteger(target) ? 0 : 1;

          if (gsap && !this.state.isReducedMotion) {
            const proxy = { value: 0 };
            gsap.to(proxy, {
              value: target,
              duration: 0.95,
              delay: index * 0.06,
              ease: "power3.out",
              onUpdate: () => {
                counter.textContent = `${proxy.value.toFixed(decimals)}${suffix}`;
              }
            });
          } else {
            counter.textContent = `${target.toFixed(decimals)}${suffix}`;
          }
        });
      }, delay);
    },

    destroy() {
      this.listeners.forEach(({ target, type, handler }) => target.removeEventListener(type, handler));
      this.listeners = [];
      if (this.rafId) window.cancelAnimationFrame(this.rafId);
      this.rafId = 0;
      this.lenis?.destroy?.();
      this.lenis = null;
      this.state.isInitialized = false;
      this.state.isTransitioning = false;
    }
  };

  window.UACJMotion = UACJMotion;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => UACJMotion.init());
  } else {
    UACJMotion.init();
  }
})();
