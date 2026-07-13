(function () {
  const contextDefaults = {
    enrollment: "Inscripción",
    subjects: "Materias",
    payments: "Pagos",
    notifications: "Avisos",
    settings: "Configuración",
    calendar: "Calendario",
    curriculum: "Avance académico",
    student: "Avance académico",
    support: "Soporte"
  };

  const contextMeta = {
    enrollment: {
      title: "Preguntas frecuentes de inscripción",
      description: "Respuestas concretas sobre selección, validación, confirmación y bloqueos dentro del flujo de inscripción."
    },
    subjects: {
      title: "Preguntas frecuentes de materias",
      description: "Dudas rápidas sobre cupos, docentes, tareas, horarios y avance de materias activas."
    },
    payments: {
      title: "Preguntas frecuentes de pagos",
      description: "Guía breve para revisar adeudos, liberar pagos y evitar bloqueos antes de inscribirte."
    },
    notifications: {
      title: "Preguntas frecuentes de avisos",
      description: "Cómo leer, priorizar y cerrar mensajes académicos, pagos, cupos y recordatorios."
    },
    settings: {
      title: "Preguntas frecuentes de configuración",
      description: "Ajustes del portal, tema, movimiento, accesibilidad y restauración local del prototipo."
    },
    calendar: {
      title: "Preguntas frecuentes de calendario",
      description: "Fechas críticas, sincronización, recordatorios y días inhábiles para no perder tu ventana académica."
    },
    curriculum: {
      title: "Preguntas frecuentes de mapa curricular",
      description: "Lectura del avance académico, materias desbloqueadas y recomendaciones por trayectoria."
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
      category: "Inscripción",
      question: "¿Cómo inscribo una materia desde el prototipo?",
      answer: "Entra a Inscripción, revisa la tabla de materias recomendadas y usa Aplicar plan sugerido para seleccionar una ruta segura. Luego usa Validar selección y confirma cuando el asistente marque que no hay bloqueo crítico."
    },
    {
      category: "Inscripción",
      question: "¿Qué pasa si tengo choque de horario?",
      answer: "La ruta de inscripción revisa compatibilidad antes de confirmar. Si detecta choque, la materia queda como riesgo y el flujo recomienda ajustar grupo, modalidad u horario antes de cerrar la selección."
    },
    {
      category: "Materias",
      question: "¿Cómo sé si una materia todavía tiene cupo?",
      answer: "En Inscripción la columna Cupos muestra disponibilidad por NRC. En Materias puedes revisar el estado de cada tarjeta para decidir si conviene inscribir de inmediato o esperar una alerta de cupo."
    },
    {
      category: "Materias",
      question: "¿Qué significa una materia en revisión?",
      answer: "Revisión indica que la materia requiere atención antes de tomar una decisión: puede estar ligada a avance académico, cupo, laboratorio o validación del asesor. El prototipo la separa para evitar inscripciones impulsivas."
    },
    {
      category: "Pagos",
      question: "¿Dónde veo si un adeudo bloquea mi inscripción?",
      answer: "Abre Pagos. La cola muestra adeudos pendientes y recibos liberados; si hay un pago crítico, también aparece como aviso para resolverlo antes de la ventana de inscripción."
    },
    {
      category: "Pagos",
      question: "¿Cómo libero un pago pendiente?",
      answer: "En Pagos, usa la acción disponible sobre la fila pendiente. El estado se actualiza localmente y el sistema reduce el riesgo de bloqueo asociado a la inscripción."
    },
    {
      category: "Avance académico",
      question: "¿Cómo reviso mi avance académico?",
      answer: "El panel del alumno muestra trayectoria, promedio y progreso. También puedes abrir Mapa curricular para ver avance por bloques y materias que ayudan a planear el siguiente período."
    },
    {
      category: "Profesores",
      question: "¿Dónde veo profesores y horarios recomendados?",
      answer: "La vista Materias incluye docente, horario, créditos y estado. El módulo de Inscripción cruza esos datos con cupo y compatibilidad para sugerir un plan más estable."
    },
    {
      category: "Avisos",
      question: "¿Dónde encuentro avisos importantes?",
      answer: "La página Avisos concentra pagos, cupos, mensajes académicos y recordatorios. Desde el panel del alumno también se muestra un resumen de avisos recientes con acceso directo a la bandeja."
    },
    {
      category: "Calendario",
      question: "¿Qué fechas debo revisar antes de inscribirme?",
      answer: "El calendario concentra validación de matrícula, fecha límite de pago, ventana de selección de materias y cierre de ajustes. Conviene resolver pagos antes de la ventana de selección."
    },
    {
      category: "Calendario",
      question: "¿Cómo se sincroniza con Google Calendar?",
      answer: "La página Calendario muestra un módulo de sincronización que prepara recordatorios, exportación ICS y estado de Google Calendar. En el prototipo la conexión se simula localmente para validar la experiencia sin enviar datos externos."
    },
    {
      category: "Calendario",
      question: "¿Qué hago con los días inhábiles?",
      answer: "Los días inhábiles se muestran como tarjetas activas. Al seleccionarlas se dispara una animación visual y se destaca la fecha para que el alumno recuerde mover pagos, tareas o ajustes antes del cierre."
    },
    {
      category: "Materias",
      question: "¿Cómo identifico tareas pendientes o no entregadas?",
      answer: "En Materias, la sección Tareas asignadas muestra materia, fecha, estado, prioridad y descripción. Las tareas de alta prioridad o no entregadas se resaltan para atenderlas primero."
    },
    {
      category: "Configuración",
      question: "¿Cómo cambio entre modo oscuro y modo claro?",
      answer: "Usa el botón Tema en la barra superior o abre Ajustes. La preferencia se guarda localmente para conservar el modo elegido al navegar por el prototipo."
    },
    {
      category: "Configuración",
      question: "¿Cómo reduzco animaciones o partículas?",
      answer: "En Ajustes puedes apagar Animaciones o cambiar el Nivel de movimiento a Reducida o Mínima. El sitio también respeta la preferencia del sistema operativo de reducir movimiento."
    },
    {
      category: "Soporte",
      question: "¿Cómo restablezco el portal si cambié muchos datos?",
      answer: "En Ajustes usa Restaurar portal. El sistema reinicia materias seleccionadas, pagos, avisos y preferencias locales para volver al estado inicial."
    },
    {
      category: "Soporte",
      question: "¿Cuándo debo pedir ayuda desde el portal?",
      answer: "Pide ayuda si un pago sigue marcado como pendiente, si una materia aparece bloqueada sin explicación o si el calendario no coincide con tu ventana de inscripción."
    },
    {
      category: "Inscripción",
      question: "¿Qué debo revisar antes de confirmar mi carga?",
      answer: "Revisa cupos, horario, modalidad, adeudos y bloqueos. Si el resumen marca riesgo bajo y no hay choques, puedes confirmar con mayor seguridad."
    },
    {
      category: "Inscripción",
      question: "¿Para qué sirve validar selección?",
      answer: "La validación simula la revisión que debería hacer el sistema: NRC, cupos, horarios, pagos, bloqueos y recomendaciones antes de cerrar la inscripción."
    },
    {
      category: "Inscripción",
      question: "¿Puedo aplicar un plan sugerido y después cambiarlo?",
      answer: "Sí. El plan sugerido sirve como punto de partida. Puedes quitar materias, pedir revisión o ajustar horarios antes de la confirmación final."
    },
    {
      category: "Materias",
      question: "¿Cómo priorizo entre varias materias disponibles?",
      answer: "Compara créditos, horario, docente, progreso y estado. El portal resalta materias activas, de laboratorio o en revisión para evitar decisiones sin contexto."
    },
    {
      category: "Materias",
      question: "¿Qué hago si una materia de laboratorio aparece activa?",
      answer: "Confirma primero que el horario sea compatible y que no exista adeudo pendiente. Los laboratorios suelen tener cupos más sensibles y conviene inscribir temprano."
    },
    {
      category: "Pagos",
      question: "¿Qué pasa cuando todos mis pagos llegan al 100%?",
      answer: "El módulo de pagos actualiza el avance, libera el bloqueo financiero y muestra una animación de confirmación para indicar que puedes continuar con la inscripción."
    },
    {
      category: "Pagos",
      question: "¿Por qué un pago pagado todavía aparece en la lista?",
      answer: "Se conserva para que puedas abrir el recibo y validar folio, fecha, concepto y estado. Los pagos pendientes quedan diferenciados con chips de advertencia."
    },
    {
      category: "Pagos",
      question: "¿Cómo se refleja un pago en avisos?",
      answer: "Cuando se libera el pago, el sistema puede crear un aviso de confirmación para que la bandeja conserve evidencia del cambio de estado."
    },
    {
      category: "Avance académico",
      question: "¿Cómo interpreto el porcentaje de avance?",
      answer: "El porcentaje resume créditos y materias aprobadas contra la ruta esperada. Sirve para decidir si conviene adelantar, regularizar o equilibrar la carga."
    },
    {
      category: "Avance académico",
      question: "¿Qué significan las materias recomendadas en el mapa?",
      answer: "Son materias que mantienen continuidad académica, tienen menos riesgo de bloqueo y ayudan a avanzar sin romper prerrequisitos de semestres posteriores."
    },
    {
      category: "Avance académico",
      question: "¿Cómo afecta mi promedio a la planeación?",
      answer: "El promedio funciona como indicador de carga. Si baja o hay materias no entregadas, conviene elegir una ruta compatible con tiempos de estudio realistas."
    },
    {
      category: "Avance académico",
      question: "¿Por qué se muestran créditos activos?",
      answer: "Los créditos activos permiten medir la carga semanal y evitar inscripciones excesivas cuando también existen tareas, pagos o materias de laboratorio."
    },
    {
      category: "Avisos",
      question: "¿Cómo decide el portal qué aviso mostrar primero?",
      answer: "Prioriza avisos que afectan la inscripción: pagos pendientes, cupos liberados, mensajes del asesor y cambios cercanos a fechas críticas."
    },
    {
      category: "Avisos",
      question: "¿Qué cambia cuando marco avisos como leídos?",
      answer: "El aviso deja de aparecer como urgente, pero permanece en la bandeja para consulta. Esto ayuda a separar lo atendido de lo que requiere acción."
    },
    {
      category: "Avisos",
      question: "¿Puedo filtrar avisos por tipo?",
      answer: "Sí. Los filtros agrupan mensajes por inscripción, pago, cupo, asesor o tema académico para encontrar rápido lo que puede afectar tu ruta."
    },
    {
      category: "Avisos",
      question: "¿Qué aviso debo atender antes de inscribirme?",
      answer: "Atiende primero pagos, bloqueos de control escolar, cupos críticos y mensajes del asesor. Esos elementos pueden cambiar si puedes confirmar o no."
    },
    {
      category: "Calendario",
      question: "¿Qué significa el radar académico?",
      answer: "El radar concentra fechas de pago, selección, cierre, entregas y pausas académicas. Al tocar una fecha se activa una animación para reforzar el recordatorio."
    },
    {
      category: "Calendario",
      question: "¿Por qué aparecen entregas junto a días inhábiles?",
      answer: "Porque ambas fechas afectan la planeación. Si una entrega o pausa cae cerca de la ventana de inscripción, conviene ajustar pagos y carga antes."
    },
    {
      category: "Configuración",
      question: "¿Qué hace Restaurar portal?",
      answer: "Reinicia datos locales del prototipo, vuelve a la vista de escritorio y deja materias, pagos, avisos y preferencias en su estado inicial."
    },
    {
      category: "Configuración",
      question: "¿Cómo afecta la vista celular al proyecto?",
      answer: "La vista celular reacomoda contenido en una columna, mantiene el botón flotante visible y permite abrir el menú del alumno desde el ícono rápido."
    },
    {
      category: "Configuración",
      question: "¿Cuándo conviene reducir movimiento?",
      answer: "Conviene reducir movimiento si las animaciones distraen, si se usa un equipo limitado o si el alumno prefiere una lectura más estable."
    },
    {
      category: "Soporte",
      question: "¿Qué información debo dar al pedir soporte?",
      answer: "Indica página, materia o pago afectado, mensaje visible y hora aproximada. Con eso se puede ubicar más rápido el bloqueo o inconsistencia."
    },
    {
      category: "Soporte",
      question: "¿Puedo usar soporte sin iniciar sesión?",
      answer: "El acceso general puede orientar, pero las respuestas contextualizadas requieren sesión para conocer pagos, materias, avisos y estado académico."
    },
    {
      category: "Soporte",
      question: "¿Qué hago si el portal se ve desordenado en celular?",
      answer: "Activa Vista celular desde el menú flotante. Si persiste, restaura el portal desde Ajustes para regresar a la configuración base."
    },
    {
      category: "Profesores",
      question: "¿Cómo uso la información del docente al inscribirme?",
      answer: "Consulta docente, horario y estado de la materia. Esa información ayuda a comparar grupos cuando hay cupos limitados o choques de horario."
    },
    {
      category: "Profesores",
      question: "¿Por qué algunos docentes aparecen ligados a laboratorio?",
      answer: "Porque ciertos grupos dependen de espacios o prácticas. El sistema resalta esos casos para revisar cupo, modalidad y asistencia antes de elegir."
    },
    {
      category: "Profesores",
      question: "¿Qué hago si necesito cambiar de profesor?",
      answer: "Revisa alternativas en Materias o Inscripción. Cambia solo si el horario, cupo y avance académico siguen siendo compatibles."
    },
    {
      category: "Profesores",
      question: "¿El portal recomienda docentes?",
      answer: "El prototipo no califica docentes; muestra datos operativos para decidir: materia, grupo, horario, modalidad, cupo y relación con tu ruta."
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
      list.appendChild(createElement("p", "faq-empty", "No hay preguntas en esta categoría."));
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
      const mark = createElement("div", "faq-question-mark", "¿?");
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
