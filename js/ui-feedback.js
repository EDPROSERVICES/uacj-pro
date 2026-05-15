(function () {
  window.CampusFeedback = {
    success(message) {
      window.CampusUI?.toast(message, "success");
    },
    warning(message) {
      window.CampusUI?.toast(message, "warning");
    },
    info(message) {
      window.CampusUI?.toast(message, "success");
    }
  };
})();
