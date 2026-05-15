(function () {
  function initLogin() {
    const form = document.querySelector("[data-login-form]");
    const status = document.querySelector("[data-login-status]");
    if (!form) return;
    const submit = form.querySelector("button[type='submit']");

    function resetSubmit() {
      if (!submit) return;
      submit.disabled = false;
      submit.dataset.runtimeBusy = "false";
      submit.setAttribute("aria-busy", "false");
      submit.classList.remove("is-scanning", "motion-button-tap", "is-magnetized");
      submit.style.removeProperty("--magnet-x");
      submit.style.removeProperty("--magnet-y");
      if (submit.dataset.defaultHtml) submit.innerHTML = submit.dataset.defaultHtml;
      window.CampusUI?.refreshIcons?.();
      document.dispatchEvent(new CustomEvent("uacj:login-visual-reset"));
    }

    function setSubmitBusy() {
      if (!submit) return;
      submit.dataset.defaultHtml = submit.dataset.defaultHtml || submit.innerHTML;
      submit.dataset.runtimeBusy = "true";
      submit.disabled = true;
      submit.setAttribute("aria-busy", "true");
      submit.innerHTML = "<span class='loader-dot'></span> Validando";
    }

    function getReturnTarget(defaultTarget) {
      const params = new URLSearchParams(window.location.search);
      const requested = params.get("returnTo");
      if (!requested) return defaultTarget;

      try {
        const url = new URL(requested, window.location.href);
        const file = url.pathname.split("/").pop();
        if (!file || file === "login.html" || file === "index.html") return defaultTarget;
        if (url.origin !== window.location.origin || !file.endsWith(".html")) return defaultTarget;
        return `${file}${url.search}${url.hash}`;
      } catch (error) {
        return defaultTarget;
      }
    }

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const role = "student";
      const email = data.get("email");

      setSubmitBusy();
      submit?.classList.add("is-scanning");
      document.dispatchEvent(new CustomEvent("uacj:login-validation-start", { detail: { target: getReturnTarget("dashboard-student.html") } }));
      if (status) status.textContent = "Validando identidad UACJ, adeudos y ventana de inscripcion...";

      let response;
      try {
        response = await Promise.race([
          window.CampusAPI.login(email, role),
          new Promise((resolve) => {
            window.setTimeout(() => resolve({
              ok: false,
              message: "La validacion tardo mas de lo esperado. Intenta nuevamente."
            }), 5200);
          })
        ]);
      } catch (error) {
        response = {
          ok: false,
          message: "No fue posible validar el acceso en este momento."
        };
      }

      if (!response.ok) {
        resetSubmit();
        document.dispatchEvent(new CustomEvent("uacj:login-validation-failed", { detail: { message: response.message } }));
        if (status) status.textContent = response.message || "No fue posible validar el acceso.";
        window.CampusUI?.toast(response.message || "Revisa matricula, correo o telefono registrado.", "warning");
        return;
      }

      if (status) status.textContent = "Acceso concedido. Abriendo tu panel de alumno.";
      document.dispatchEvent(new CustomEvent("uacj:login-validation-success", { detail: { target: getReturnTarget(response.redirect) } }));

      window.setTimeout(() => {
        window.location.href = getReturnTarget(response.redirect);
      }, 520);
    });

    resetSubmit();
    window.addEventListener("pageshow", resetSubmit);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) resetSubmit();
    });
    document.addEventListener("uacj:runtime-recovered", resetSubmit);
    document.addEventListener("uacj:motion-recovered", resetSubmit);
  }

  document.addEventListener("DOMContentLoaded", initLogin);
})();
