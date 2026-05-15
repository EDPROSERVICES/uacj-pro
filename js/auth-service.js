(function () {
  const sessionKey = "uacj-smart-campus-auth-session";

  function normalizeIdentity(value) {
    return String(value || "").trim().toLowerCase();
  }

  function onlyDigits(value) {
    return String(value || "").replace(/[^\d]/g, "");
  }

  function validateIdentity(value) {
    const text = normalizeIdentity(value);
    const phone = onlyDigits(text);
    return /^\d{6,9}$/.test(text) || /^[^\s@]+@uacj\.mx$/.test(text) || /^(\d{10}|52\d{10})$/.test(phone);
  }

  function buildSession(identity, role = "student") {
    return {
      authenticated: true,
      user: normalizeIdentity(identity),
      role: role === "admin" ? "student" : "student",
      lastLoginAt: new Date().toISOString()
    };
  }

  function saveSession(identity, role) {
    const session = buildSession(identity, role);
    window.DbAdapter?.write?.(sessionKey, session);
    return session;
  }

  function getSession() {
    return window.DbAdapter?.read?.(sessionKey, null);
  }

  function clearSession() {
    window.DbAdapter?.remove?.(sessionKey);
    return true;
  }

  window.AuthService = {
    validateIdentity,
    saveSession,
    getSession,
    clearSession
  };
})();
