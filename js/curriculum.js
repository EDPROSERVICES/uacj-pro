(function () {
  function initCurriculumRoutes() {
    const grid = document.querySelector(".schedule-grid");
    if (!grid) return;

    grid.classList.add("curriculum-route-map");
    const nodes = [...grid.querySelectorAll(".schedule-class")];
    nodes.forEach((node, index) => {
      node.dataset.routeNode = String(index + 1);
      node.tabIndex = 0;
      node.setAttribute("role", "button");
      node.setAttribute("aria-pressed", "false");
      node.setAttribute("aria-label", `Resaltar ruta académica de ${node.textContent.trim()}`);
    });

    function clearRoute() {
      nodes.forEach((node) => {
        node.classList.remove("is-route-active", "is-route-linked");
        node.setAttribute("aria-pressed", "false");
      });
      grid.classList.remove("is-routing");
    }

    function activateRoute(node) {
      clearRoute();
      grid.classList.add("is-routing");
      node.classList.add("is-route-active");
      node.setAttribute("aria-pressed", "true");
      const index = nodes.indexOf(node);
      nodes.forEach((candidate, candidateIndex) => {
        if (candidate !== node && Math.abs(candidateIndex - index) <= 2) {
          candidate.classList.add("is-route-linked");
        }
      });
    }

    nodes.forEach((node) => {
      node.addEventListener("pointerenter", () => activateRoute(node));
      node.addEventListener("focus", () => activateRoute(node));
      node.addEventListener("pointerleave", clearRoute);
      node.addEventListener("blur", clearRoute);
      node.addEventListener("keydown", (event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        activateRoute(node);
        window.CampusUI?.toast?.(`Ruta resaltada: ${node.textContent.trim()}.`);
      });
    });
  }

  document.addEventListener("DOMContentLoaded", initCurriculumRoutes);
  document.addEventListener("uacj:runtime-recovered", initCurriculumRoutes);
})();
