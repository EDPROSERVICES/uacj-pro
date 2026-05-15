(function () {
  window.CampusValidation = {
    isInstitutionalEmail(value) {
      return /^[^\s@]+@uacj\.mx$/i.test(String(value || "").trim());
    },
    isStudentId(value) {
      return /^\d{6,9}$/.test(String(value || "").trim());
    },
    isValidIdentity(value) {
      return this.isInstitutionalEmail(value) || this.isStudentId(value);
    }
  };
})();
