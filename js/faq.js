(function () {
  const contextDefaults = {
    enrollment: "Inscripcion",
    subjects: "Materias",
    payments: "Pagos",
    notifications: "Avisos",
    settings: "Configuracion",
    calendar: "Calendario",
    curriculum: "Avance academico",
    student: "Avance academico",
    support: "Soporte"
  };

  const contextMeta = {
    enrollment: {
      title: "Preguntas frecuentes de inscripcion",
      description: "Respuestas concretas sobre seleccion, validacion, confirmacion y bloqueos dentro del flujo de inscripcion."
    },
    subjects: {
      title: "Preguntas frecuentes de materias",
      description: "Dudas rapidas sobre cupos, docentes, tareas, horarios y avance de materias activas."
    },
    payments: {
      title: "Preguntas frecuentes de pagos",
      description: "Guia breve para revisar adeudos, liberar pagos y evitar bloqueos antes de inscribirte."
    },
    notifications: {
      title: "Preguntas frecuentes de avisos",
      description: "Como leer, priorizar y cerrar mensajes academicos, pagos, cupos y recordatorios."
    },
    settings: {
      title: "Preguntas frecuentes de configuracion",
      description: "Ajustes del portal, tema, movimiento, accesibilidad y restauracion local del prototipo."
    },
    calendar: {
      title: "Preguntas frecuentes de calendario",
      description: "Fechas criticas, sincronizacion, recordatorios y dias inhabiles para no perder tu ventana academica."
    },
    curriculum: {
      title: "Preguntas frecuentes de mapa curricular",
      description: "Lectura del avance academico, materias desbloqueadas y recomendaciones por trayectoria."
    },
    student: {
      title: "Preguntas frecuentes de inicio",
      description: "Resumen de avance, pagos, materias y alertas visibles desde el panel principal del alumno."
    },
    support: {
      title: "Preguntas frecuentes de soporte",
      description: "Atajos para pedir ayuda, recuperar contexto y resolver incidencias del flujo estudiantil."
    }
  };

  const faqs = [
    {
      category: "Inscripcion",
      question: "Como inscribo una materia desde el prototipo?",
      answer: "Entra a Inscripcion, revisa la tabla de materias recomendadas y usa Aplicar plan sugerido para seleccionar una ruta segura. Luego usa Validar seleccion y confirma cuando el asistente marque que no hay bloqueo critico."
    },
    {
      category: "Inscripcion",
      question: "Que pasa si tengo choque de horario?",
      answer: "La ruta de inscripcion revisa compatibilidad antes de confirmar. Si detecta choque, la materia queda como riesgo y el flujo recomienda ajustar grupo, modalidad u horario antes de cerrar la seleccion."
    },
    {
      category: "Materias",
      question: "Como se si una materia todavia tiene cupo?",
      answer: "En Inscripcion la columna Cupos muestra disponibilidad por NRC. En Materias puedes revisar el estado de cada tarjeta para decidir si conviene inscribir de inmediato o esperar una alerta de cupo."
    },
    {
      category: "Materias",
      question: "Que significa una materia en revision?",
      answer: "Revision indica que la materia requiere atencion antes de tomar una decision: puede estar ligada a avance academico, cupo, laboratorio o validacion del asesor. El prototipo la separa para evitar inscripciones impulsivas."
    },
    {
      category: "Pagos",
      question: "Donde veo si un adeudo bloquea mi inscripcion?",
      answer: "Abre Pagos. La cola muestra adeudos pendientes y recibos liberados; si hay un pago critico, tambien aparece como aviso para resolverlo antes de la ventana de inscripcion."
    },
    {
      category: "Pagos",
      question: "Como libero un pago pendiente?",
      answer: "En Pagos, usa la accion disponible sobre la fila pendiente. El estado se actualiza localmente y el sistema reduce el riesgo de bloqueo asociado a la inscripcion."
    },
    {
      category: "Avance academico",
      question: "Como reviso mi avance academico?",
      answer: "El panel del alumno muestra trayectoria, promedio y progreso. Tambien puedes abrir Mapa curricular para ver avance por bloques y materias que ayudan a planear el siguiente periodo."
    },
    {
      category: "Profesores",
      question: "Donde veo profesores y horarios recomendados?",
      answer: "La vista Materias incluye docente, horario, creditos y estado. El modulo de Inscripcion cruza esos datos con cupo y compatibilidad para sugerir un plan mas estable."
    },
    {
      category: "Avisos",
      question: "Donde encuentro avisos importantes?",
      answer: "La pagina Avisos concentra pagos, cupos, mensajes academicos y recordatorios. Desde el panel del alumno tambien se muestra un resumen de avisos recientes con acceso directo a la bandeja."
    },
    {
      category: "Calendario",
      question: "Que fechas debo revisar antes de inscribirme?",
      answer: "El calendario concentra validacion de matricula, fecha limite de pago, ventana de seleccion de materias y cierre de ajustes. Conviene resolver pagos antes de la ventana de seleccion."
    },
    {
      category: "Calendario",
      question: "Como se sincroniza con Google Calendar?",
      answer: "La pagina Calendario muestra un modulo de sincronizacion que prepara recordatorios, exportacion ICS y estado de Google Calendar. En el prototipo la conexion se simula localmente para validar la experiencia sin enviar datos externos."
    },
    {
      category: "Calendario",
      question: "Que hago con los dias inhabiles?",
      answer: "Los dias inhabiles se muestran como tarjetas activas. Al seleccionarlas se dispara una animacion visual y se destaca la fecha para que el alumno recuerde mover pagos, tareas o ajustes antes del cierre."
    },
    {
      category: "Materias",
      question: "Como identifico tareas pendientes o no entregadas?",
      answer: "En Materias, la seccion Tareas asignadas muestra materia, fecha, estado, prioridad y descripcion. Las tareas de alta prioridad o no entregadas se resaltan para atenderlas primero."
    },
    {
      category: "Configuracion",
      question: "Como cambio entre modo oscuro y modo claro?",
      answer: "Usa el boton Tema en la barra superior o abre Ajustes. La preferencia se guarda localmente para conservar el modo elegido al navegar por el prototipo."
    },
    {
      category: "Configuracion",
      question: "Como reduzco animaciones o particulas?",
      answer: "En Ajustes puedes apagar Animaciones o cambiar el Nivel de movimiento a Reducida o Minima. El sitio tambien respeta la preferencia del sistema operativo de reducir movimiento."
    },
    {
      category: "Soporte",
      question: "Como restablezco el portal si cambie muchos datos?",
      answer: "En Ajustes usa Restaurar portal. El sistema reinicia materias seleccionadas, pagos, avisos y preferencias locales para volver al estado inicial."
    },
    {
      category: "Soporte",
      question: "Cuando debo pedir ayuda desde el portal?",
      answer: "Pide ayuda si un pago sigue marcado como pendiente, si una materia aparece bloqueada sin explicacion o si el calendario no coincide con tu ventana de inscripcion."
    },
    {
      category: "Inscripcion",
      question: "Que debo revisar antes de confirmar mi carga?",
      answer: "Revisa cupos, horario, modalidad, adeudos y bloqueos. Si el resumen marca riesgo bajo y no hay choques, puedes confirmar con mayor seguridad."
    },
    {
      category: "Inscripcion",
      question: "Para que sirve validar seleccion?",
      answer: "La validacion simula la revision que deberia hacer el sistema: NRC, cupos, horarios, pagos, bloqueos y recomendaciones antes de cerrar la inscripcion."
    },
    {
      category: "Inscripcion",
      question: "Puedo aplicar un plan sugerido y despues cambiarlo?",
      answer: "Si. El plan sugerido sirve como punto de partida. Puedes quitar materias, pedir revision o ajustar horarios antes de la confirmacion final."
    },
    {
      category: "Materias",
      question: "Como priorizo entre varias materias disponibles?",
      answer: "Compara creditos, horario, docente, progreso y estado. El portal resalta materias activas, de laboratorio o en revision para evitar decisiones sin contexto."
    },
    {
      category: "Materias",
      question: "Que hago si una materia de laboratorio aparece activa?",
      answer: "Confirma primero que el horario sea compatible y que no exista adeudo pendiente. Los laboratorios suelen tener cupos mas sensibles y conviene inscribir temprano."
    },
    {
      category: "Pagos",
      question: "Que pasa cuando todos mis pagos llegan al 100%?",
      answer: "El modulo de pagos actualiza el avance, libera el bloqueo financiero y muestra una animacion de confirmacion para indicar que puedes continuar con la inscripcion."
    },
    {
      category: "Pagos",
      question: "Por que un pago pagado todavia aparece en la lista?",
      answer: "Se conserva para que puedas abrir el recibo y validar folio, fecha, concepto y estado. Los pagos pendientes quedan diferenciados con chips de advertencia."
    },
    {
      category: "Pagos",
      question: "Como se refleja un pago en avisos?",
      answer: "Cuando se libera el pago, el sistema puede crear un aviso de confirmacion para que la bandeja conserve evidencia del cambio de estado."
    },
    {
      category: "Avance academico",
      question: "Como interpreto el porcentaje de avance?",
      answer: "El porcentaje resume creditos y materias aprobadas contra la ruta esperada. Sirve para decidir si conviene adelantar, regularizar o equilibrar la carga."
    },
    {
      category: "Avance academico",
      question: "Que significan las materias recomendadas en el mapa?",
      answer: "Son materias que mantienen continuidad academica, tienen menos riesgo de bloqueo y ayudan a avanzar sin romper prerequisitos de semestres posteriores."
    },
    {
      category: "Avance academico",
      question: "Como afecta mi promedio a la planeacion?",
      answer: "El promedio funciona como indicador de carga. Si baja o hay materias no entregadas, conviene elegir una ruta compatible con tiempos de estudio realistas."
    },
    {
      category: "Avance academico",
      question: "Por que se muestran creditos activos?",
      answer: "Los creditos activos permiten medir la carga semanal y evitar inscripciones excesivas cuando tambien existen tareas, pagos o materias de laboratorio."
    },
    {
      category: "Avisos",
      question: "Como decide el portal que aviso mostrar primero?",
      answer: "Prioriza avisos que afectan la inscripcion: pagos pendientes, cupos liberados, mensajes del asesor y cambios cercanos a fechas criticas."
    },
    {
      category: "Avisos",
      question: "Que cambia cuando marco avisos como leidos?",
      answer: "El aviso deja de aparecer como urgente, pero permanece en la bandeja para consulta. Esto ayuda a separar lo atendido de lo que requiere accion."
    },
    {
      category: "Avisos",
      question: "Puedo filtrar avisos por tipo?",
      answer: "Si. Los filtros agrupan mensajes por inscripcion, pago, cupo, asesor o tema academico para encontrar rapido lo que puede afectar tu ruta."
    },
    {
      category: "Avisos",
      question: "Que aviso debo atender antes de inscribirme?",
      answer: "Atiende primero pagos, bloqueos de control escolar, cupos criticos y mensajes del asesor. Esos elementos pueden cambiar si puedes confirmar o no."
    },
    {
      category: "Calendario",
      question: "Que significa el radar academico?",
      answer: "El radar concentra fechas de pago, seleccion, cierre, entregas y pausas academicas. Al tocar una fecha se activa una animacion para reforzar el recordatorio."
    },
    {
      category: "Calendario",
      question: "Por que aparecen entregas junto a dias inhabiles?",
      answer: "Porque ambas fechas afectan la planeacion. Si una entrega o pausa cae cerca de la ventana de inscripcion, conviene ajustar pagos y carga antes."
    },
    {
      category: "Configuracion",
      question: "Que hace Restaurar portal?",
      answer: "Reinicia datos locales del prototipo, vuelve a la vista de escritorio y deja materias, pagos, avisos y preferencias en su estado inicial."
    },
    {
      category: "Configuracion",
      question: "Como afecta la vista celular al proyecto?",
      answer: "La vista celular reacomoda contenido en una columna, mantiene el boton flotante visible y permite abrir el menu del alumno desde el icono rapido."
    },
    {
      category: "Configuracion",
      question: "Cuando conviene reducir movimiento?",
      answer: "Conviene reducir movimiento si las animaciones distraen, si se usa un equipo limitado o si el alumno prefiere una lectura mas estable."
    },
    {
      category: "Soporte",
      question: "Que informacion debo dar al pedir soporte?",
      answer: "Indica pagina, materia o pago afectado, mensaje visible y hora aproximada. Con eso se puede ubicar mas rapido el bloqueo o inconsistencia."
    },
    {
      category: "Soporte",
      question: "Puedo usar soporte sin iniciar sesion?",
      answer: "El acceso general puede orientar, pero las respuestas contextualizadas requieren sesion para conocer pagos, materias, avisos y estado academico."
    },
    {
      category: "Soporte",
      question: "Que hago si el portal se ve desordenado en celular?",
      answer: "Activa Vista celular desde el menu flotante. Si persiste, restaura el portal desde Ajustes para regresar a la configuracion base."
    },
    {
      category: "Profesores",
      question: "Como uso la informacion del docente al inscribirme?",
      answer: "Consulta docente, horario y estado de la materia. Esa informacion ayuda a comparar grupos cuando hay cupos limitados o choques de horario."
    },
    {
      category: "Profesores",
      question: "Por que algunos docentes aparecen ligados a laboratorio?",
      answer: "Porque ciertos grupos dependen de espacios o practicas. El sistema resalta esos casos para revisar cupo, modalidad y asistencia antes de elegir."
    },
    {
      category: "Profesores",
      question: "Que hago si necesito cambiar de profesor?",
      answer: "Revisa alternativas en Materias o Inscripcion. Cambia solo si el horario, cupo y avance academico siguen siendo compatibles."
    },
    {
      category: "Profesores",
      question: "El portal recomienda docentes?",
      answer: "El prototipo no califica docentes; muestra datos operativos para decidir: materia, grupo, horario, modalidad, cupo y relacion con tu ruta."
    }
  ];

  function createElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
  }

  function renderItem(item, index, context) {
    const wrapper = createElement("article", "faq-item");
    wrapper.dataset.category = item.category;

    const buttonId = `faq-${context}-button-${index}`;
    const panelId = `faq-${context}-panel-${index}`;
    const button = createElement("button", "faq-question");
    button.type = "button";
    button.id = buttonId;
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-controls", panelId);

    const label = createElement("span");
    label.appendChild(createElement("small", "faq-category", item.category));
    label.appendChild(createElement("strong", "", item.question));
    button.appendChild(label);
    button.appendChild(createElement("span", "faq-icon", "+"));

    const panel = createElement("div", "faq-answer");
    panel.id = panelId;
    panel.setAttribute("role", "region");
    panel.setAttribute("aria-labelledby", buttonId);
    panel.hidden = true;
    panel.appendChild(createElement("p", "", item.answer));

    button.addEventListener("click", () => {
      const isOpen = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!isOpen));
      panel.hidden = isOpen;
    });

    wrapper.appendChild(button);
    wrapper.appendChild(panel);
    return wrapper;
  }

  function renderFaqCard(container, state) {
    container.replaceChildren();

    const list = createElement("div", "faq-list");
    const visibleItems = faqs.filter((item) => item.category === state.category);

    if (!visibleItems.length) {
      list.appendChild(createElement("p", "faq-empty", "No hay preguntas en esta categoria."));
    } else {
      visibleItems.forEach((item, index) => {
        list.appendChild(renderItem(item, index, state.context));
      });
    }

    container.appendChild(list);
    window.CampusUI?.refreshIcons?.();
  }

  function playQuestionMark(module) {
    if (!module || module.dataset.questionMarkPlayed === "true") return;
    module.dataset.questionMarkPlayed = "true";

    window.setTimeout(() => {
      if (!document.body.contains(module)) return;
      const mark = createElement("div", "faq-question-mark", "?");
      mark.setAttribute("aria-hidden", "true");
      for (let index = 0; index < 8; index += 1) {
        const spark = createElement("span", "");
        spark.style.setProperty("--x", `${Math.cos(index * 0.78) * (70 + index * 10)}px`);
        spark.style.setProperty("--y", `${Math.sin(index * 0.78) * (58 + index * 8)}px`);
        spark.style.setProperty("--d", `${index * 70}ms`);
        mark.appendChild(spark);
      }
      module.appendChild(mark);
      window.setTimeout(() => mark.remove(), 3200);
    }, 2000);
  }

  function initFaqModules() {
    document.querySelectorAll("[data-faq-module]").forEach((module, moduleIndex) => {
      if (module.dataset.faqReady === "true") return;
      module.dataset.faqReady = "true";

      if (!module.querySelector(".faq-shell")) {
        const shell = createElement("div", "faq-shell");
        const intro = createElement("div", "faq-intro");
        intro.appendChild(createElement("span", "eyebrow", "Centro de ayuda"));
        intro.appendChild(createElement("h2", "", ""));
        intro.appendChild(createElement("p", "", ""));
        const card = createElement("div", "faq-card");
        card.setAttribute("data-faq-card", "");
        shell.appendChild(intro);
        shell.appendChild(card);
        module.appendChild(shell);
      }

      const card = module.querySelector("[data-faq-card]");
      const context = module.dataset.faqContext || document.documentElement.dataset.page || `page-${moduleIndex}`;
      const meta = contextMeta[context] || {
        title: "Preguntas frecuentes",
        description: "Respuestas puntuales sobre la ventana actual del portal."
      };
      const intro = module.querySelector(".faq-intro");
      const title = intro?.querySelector("h2");
      const description = intro?.querySelector("p");
      if (title) title.textContent = meta.title;
      if (description) description.textContent = meta.description;
      renderFaqCard(card, { category: contextDefaults[context] || "Todas", context });
      playQuestionMark(module);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initFaqModules);
  } else {
    initFaqModules();
  }
})();
