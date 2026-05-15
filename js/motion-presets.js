(function () {
  const version = "20260514-v12";

  function preferences() {
    return window.CampusStore?.getPreferences?.() || {};
  }

  function isReducedMotion() {
    const prefs = preferences();
    return Boolean(
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ||
      prefs.animations === false ||
      prefs.animationLevel === "minima"
    );
  }

  function getMotionLevel() {
    return preferences().animationLevel || "normal";
  }

  function safeDuration(name, fallback) {
    const durations = window.UACJMotionPresets?.durations || {};
    return Number(durations[name] || fallback || 0.24);
  }

  window.UACJMotionPresets = {
    version,
    durations: {
      micro: 0.16,
      short: 0.24,
      medium: 0.36,
      panel: 0.42,
      transition: 0.28,
      confirmIn: 0.9
    },
    easings: {
      standard: "power2.out",
      entrance: "power3.out",
      softBack: "back.out(1.2)"
    },
    layers: {
      background: 0,
      base: 1,
      topbar: 80,
      quickMenu: 120,
      overlay: 150,
      toast: 170,
      modal: 180
    },
    confirmations: {
      enrollment: 6200,
      notifications: 6000,
      payments: 6000
    },
    selectors: {
      quickMenu: "[data-quick-menu]",
      studentEntry: ".hero-student-entry",
      authForm: "[data-login-form]",
      enrollmentTable: "[data-enrollment-table]",
      confirmationToast: ".confirmation-toast"
    },
    getMotionLevel,
    isReducedMotion,
    safeDuration
  };
})();
