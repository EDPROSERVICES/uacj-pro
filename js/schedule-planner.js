(function () {
  window.CampusSchedulePlanner = {
    getSelectedSchedule() {
      return window.CampusAPI?.getSchedule?.() || [];
    },
    hasSchedule() {
      return this.getSelectedSchedule().length > 0;
    }
  };
})();
