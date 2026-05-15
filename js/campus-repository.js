(function () {
  function store() {
    return window.CampusStore || null;
  }

  function getState() {
    return store()?.getState?.() || window.CampusData || {};
  }

  function getStudentProfile() {
    return Object.assign({}, getState().student || {});
  }

  function getStudentState() {
    return {
      profile: getStudentProfile(),
      academic: store()?.getAcademicStatus?.() || {},
      subjects: store()?.getSubjects?.() || [],
      enrollment: store()?.getEnrollment?.() || [],
      payments: store()?.getPayments?.() || [],
      notifications: store()?.getNotifications?.() || []
    };
  }

  function savePreference(key, value) {
    return Boolean(store()?.updatePreference?.(key, value));
  }

  function saveTheme(theme) {
    return store()?.setTheme?.(theme);
  }

  window.CampusRepository = {
    getState,
    getStudentProfile,
    getStudentState,
    savePreference,
    saveTheme
  };
})();
