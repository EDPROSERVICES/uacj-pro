(function () {
  const storageKey = "uacj-smart-campus-state-v2";
  const themeStorageKey = "uacj-smart-campus-theme";

  const defaultState = {
    version: 7,
    updatedAt: null,
    session: {
      authenticated: false,
      user: "alumno@uacj.mx",
      role: "student",
      lastLoginAt: null
    },
    preferences: {
      advisor: true,
      animations: true,
      animationLevel: "normal",
      highContrast: false,
      paymentReminders: true,
      capacityAlerts: true,
      institutionalNotices: true,
      theme: "dark"
    },
    student: {
      name: "Doctor Josué Domínguez",
      id: "2026001",
      phone: "6561234567",
      career: "Ingeniería en Software",
      semester: "6.º semestre",
      gpa: 9.3,
      progress: 72,
      credits: 246,
      pendingPayments: 1,
      aiScore: 94
    },
    metrics: [
      { label: "Avance académico", value: 72, suffix: "%", trend: "+8.2%" },
      { label: "Promedio actual", value: 9.3, suffix: "", trend: "+0.4" },
      { label: "Créditos activos", value: 42, suffix: "", trend: "6 materias" },
      { label: "Listo para inscribir", value: 94, suffix: "%", trend: "Sin bloqueo" }
    ],
    adminMetrics: [
      { label: "Alumnos activos", value: 28742, suffix: "", trend: "+4.8%" },
      { label: "Carga de inscripción", value: 86, suffix: "%", trend: "Semana pico" },
      { label: "Casos abiertos", value: 438, suffix: "", trend: "-12%" },
      { label: "Pagos liberados", value: 91, suffix: "%", trend: "+6%" }
    ],
    subjects: [
      { code: "IHC-402", name: "Interacción Humano-Computadora", teacher: "Patricia de la Peña", credits: 8, progress: 84, schedule: "Lun/Mié 10:00", status: "Activa" },
      { code: "SIS-318", name: "Sistemas Inteligentes", teacher: "René Noriega", credits: 8, progress: 76, schedule: "Mar/Jue 12:00", status: "Activa" },
      { code: "DAT-221", name: "Estructuras de Datos", teacher: "Laura Quintana", credits: 7, progress: 69, schedule: "Lun/Mié 14:00", status: "Revisión" },
      { code: "SEG-305", name: "Fundamentos de Ciberseguridad", teacher: "Marco Silva", credits: 7, progress: 91, schedule: "Vie 09:00", status: "Activa" },
      { code: "NUB-410", name: "Arquitectura en la Nube", teacher: "Andrea Montes", credits: 6, progress: 58, schedule: "Mar/Jue 16:00", status: "Laboratorio" },
      { code: "MLA-330", name: "Machine Learning Aplicado", teacher: "Sofía Ramírez", credits: 8, progress: 63, schedule: "Mié/Vie 11:00", status: "Activa" }
    ],
    enrollment: [
      {
        nrc: "12345",
        code: "IHC-402",
        subject: "Interacción Humano-Computadora",
        seatsAvailable: 5,
        seatsTotal: 30,
        mode: "Híbrida",
        risk: "Bajo",
        match: 98,
        hold: "Libre",
        status: "available",
        scheduleLabel: "Lun/Mié 10:00-11:30",
        scheduleBlocks: [
          { day: "Lun", start: "10:00", end: "11:30" },
          { day: "Mié", start: "10:00", end: "11:30" }
        ],
        recommendation: "Prioridad alta"
      },
      {
        nrc: "67890",
        code: "SIS-318",
        subject: "Sistemas Inteligentes",
        seatsAvailable: 12,
        seatsTotal: 25,
        mode: "Presencial",
        risk: "Bajo",
        match: 94,
        hold: "Libre",
        status: "available",
        scheduleLabel: "Mar/Jue 12:00-13:30",
        scheduleBlocks: [
          { day: "Mar", start: "12:00", end: "13:30" },
          { day: "Jue", start: "12:00", end: "13:30" }
        ],
        recommendation: "Inscribir antes de laboratorio"
      },
      {
        nrc: "77120",
        code: "DAT-420",
        subject: "Bases de Datos Avanzadas",
        seatsAvailable: 2,
        seatsTotal: 28,
        mode: "Laboratorio",
        risk: "Medio",
        match: 87,
        hold: "Revisión",
        status: "available",
        scheduleLabel: "Lun/Mié 14:00-15:30",
        scheduleBlocks: [
          { day: "Lun", start: "14:00", end: "15:30" },
          { day: "Mié", start: "14:00", end: "15:30" }
        ],
        recommendation: "Agregar grupo alterno"
      },
      {
        nrc: "44881",
        code: "IA-330",
        subject: "Diseño de Productos con IA",
        seatsAvailable: 18,
        seatsTotal: 30,
        mode: "En línea",
        risk: "Bajo",
        match: 91,
        hold: "Libre",
        status: "available",
        scheduleLabel: "Mar/Jue 12:30-14:00",
        scheduleBlocks: [
          { day: "Mar", start: "12:30", end: "14:00" },
          { day: "Jue", start: "12:30", end: "14:00" }
        ],
        recommendation: "Buena opción electiva"
      }
    ],
    notifications: [
      { id: "n1", type: "Asesor IA", title: "Tu ventana recomendada de inscripción abre hoy a las 20:00.", time: "Hace 4 min", unread: true },
      { id: "n2", type: "Pago", title: "Tienes un adeudo que podría bloquear la inscripción en 3 días.", time: "Hace 22 min", unread: true },
      { id: "n3", type: "Cupo", title: "Se liberaron lugares en Sistemas Inteligentes.", time: "Hace 1 hora", unread: false },
      { id: "n4", type: "Académico", title: "La calificación de laboratorio de Estructuras de Datos fue publicada.", time: "Hace 2 horas", unread: false }
    ],
    tasks: [
      { id: "t1", subject: "Sistemas Inteligentes", title: "Entregar propuesta de agente académico", due: "17 mayo 2026", status: "Pendiente", priority: "Alta", description: "Subir documento con objetivo, datos requeridos y criterio de validación." },
      { id: "t2", subject: "Interacción Humano-Computadora", title: "Evaluación heurística del flujo de inscripción", due: "18 mayo 2026", status: "No entregada", priority: "Alta", description: "Revisar pasos, carga cognitiva, retroalimentación y prevención de errores." },
      { id: "t3", subject: "Estructuras de Datos", title: "Práctica de árboles balanceados", due: "20 mayo 2026", status: "En progreso", priority: "Media", description: "Completar implementación y captura de pruebas unitarias." },
      { id: "t4", subject: "Fundamentos de Ciberseguridad", title: "Cuestionario de autenticación", due: "22 mayo 2026", status: "Pendiente", priority: "Media", description: "Responder preguntas sobre sesiones, factores de riesgo y protección de datos." }
    ],
    payments: [
      { id: "p1", concept: "Inscripción 2026-A", amount: 8420, amountLabel: "$8,420 MXN", status: "Pendiente", due: "15 mayo 2026", receipt: null },
      { id: "p2", concept: "Cuota de laboratorio", amount: 920, amountLabel: "$920 MXN", status: "Pendiente", due: "16 mayo 2026", receipt: null },
      { id: "p3", concept: "Servicios universitarios", amount: 310, amountLabel: "$310 MXN", status: "Pendiente", due: "17 mayo 2026", receipt: null },
      { id: "p4", concept: "Credencial universitaria", amount: 180, amountLabel: "$180 MXN", status: "Pagado", due: "12 abril 2026", receipt: { folio: "UACJ-2026-0412-0180", date: "12 abril 2026", concept: "Credencial universitaria", amount: "$180 MXN", status: "Pagado" } },
      { id: "p5", concept: "Seguro estudiantil", amount: 260, amountLabel: "$260 MXN", status: "Pagado", due: "10 abril 2026", receipt: { folio: "UACJ-2026-0410-0260", date: "10 abril 2026", concept: "Seguro estudiantil", amount: "$260 MXN", status: "Pagado" } }
    ],
    progressSeries: [42, 58, 63, 71, 86, 92, 88, 96],
    retentionSeries: [91, 88, 94, 90, 97, 95, 99],
    departmentHealth: [82, 91, 74, 88, 93, 79]
  };

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function safeGet(key) {
    if (window.DbAdapter?.getRaw) return window.DbAdapter.getRaw(key);
    try {
      return window.localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  function safeSet(key, value) {
    if (window.DbAdapter?.setRaw) return window.DbAdapter.setRaw(key, value);
    try {
      window.localStorage.setItem(key, value);
      return true;
    } catch (error) {
      return false;
    }
  }

  function safeRemove(key) {
    if (window.DbAdapter?.remove) return window.DbAdapter.remove(key);
    try {
      window.localStorage.removeItem(key);
    } catch (error) {
      return false;
    }
    return true;
  }

  function toMinutes(value) {
    const parts = String(value || "0:00").split(":").map(Number);
    return (parts[0] * 60) + (parts[1] || 0);
  }

  function blocksOverlap(a, b) {
    if (!a || !b || a.day !== b.day) return false;
    return toMinutes(a.start) < toMinutes(b.end) && toMinutes(b.start) < toMinutes(a.end);
  }

  function hasOverlap(item, other) {
    return (item.scheduleBlocks || []).some((block) => (
      (other.scheduleBlocks || []).some((otherBlock) => blocksOverlap(block, otherBlock))
    ));
  }

  const legacyAccentMap = {
    accion: "acción",
    academica: "académica",
    academicas: "académicas",
    academico: "académico",
    academicos: "académicos",
    ademas: "además",
    administracion: "administración",
    analisis: "análisis",
    animacion: "animación",
    aplicacion: "aplicación",
    arbol: "árbol",
    arboles: "árboles",
    asesoria: "asesoría",
    atencion: "atención",
    autenticacion: "autenticación",
    automatica: "automática",
    automaticas: "automáticas",
    automatico: "automático",
    automaticos: "automáticos",
    basica: "básica",
    basicas: "básicas",
    basico: "básico",
    basicos: "básicos",
    boton: "botón",
    busqueda: "búsqueda",
    calificacion: "calificación",
    categoria: "categoría",
    categorias: "categorías",
    codigo: "código",
    codigos: "códigos",
    combinacion: "combinación",
    comunicacion: "comunicación",
    condicion: "condición",
    configuracion: "configuración",
    conexion: "conexión",
    confirmacion: "confirmación",
    contrasena: "contraseña",
    creditos: "créditos",
    critica: "crítica",
    criticas: "críticas",
    critico: "crítico",
    criticos: "críticos",
    decision: "decisión",
    descripcion: "descripción",
    desempeno: "desempeño",
    despues: "después",
    dia: "día",
    dias: "días",
    direccion: "dirección",
    dinamica: "dinámica",
    dinamico: "dinámico",
    diseno: "diseño",
    educacion: "educación",
    ejecucion: "ejecución",
    electronica: "electrónica",
    electronicas: "electrónicas",
    electronico: "electrónico",
    electronicos: "electrónicos",
    evaluacion: "evaluación",
    excepcion: "excepción",
    explicacion: "explicación",
    exportacion: "exportación",
    exito: "éxito",
    facil: "fácil",
    fisica: "física",
    friccion: "fricción",
    grafica: "gráfica",
    graficas: "gráficas",
    guia: "guía",
    heuristica: "heurística",
    hibrida: "híbrida",
    icono: "ícono",
    iconos: "íconos",
    implementacion: "implementación",
    informacion: "información",
    ingenieria: "ingeniería",
    ingles: "inglés",
    inhabil: "inhábil",
    inhabiles: "inhábiles",
    inscripcion: "inscripción",
    institucion: "institución",
    integracion: "integración",
    interaccion: "interacción",
    leido: "leído",
    leidos: "leídos",
    limite: "límite",
    limites: "límites",
    linea: "línea",
    logica: "lógica",
    matricula: "matrícula",
    matriculas: "matrículas",
    matematicas: "matemáticas",
    mie: "mié",
    metodo: "método",
    metricas: "métricas",
    modulo: "módulo",
    modulos: "módulos",
    movil: "móvil",
    moviles: "móviles",
    navegacion: "navegación",
    notificacion: "notificación",
    numero: "número",
    operacion: "operación",
    opcion: "opción",
    optimizacion: "optimización",
    orbitas: "órbitas",
    pagina: "página",
    paginas: "páginas",
    particulas: "partículas",
    patron: "patrón",
    periodo: "período",
    planeacion: "planeación",
    practica: "práctica",
    practicas: "prácticas",
    prerequisitos: "prerrequisitos",
    presentacion: "presentación",
    prevencion: "prevención",
    programacion: "programación",
    proposito: "propósito",
    proteccion: "protección",
    proxima: "próxima",
    proximas: "próximas",
    proximo: "próximo",
    proximos: "próximos",
    publicacion: "publicación",
    rapidamente: "rápidamente",
    rapida: "rápida",
    rapidas: "rápidas",
    rapido: "rápido",
    rapidos: "rápidos",
    recuperacion: "recuperación",
    recomendacion: "recomendación",
    relacion: "relación",
    restauracion: "restauración",
    retencion: "retención",
    retroalimentacion: "retroalimentación",
    revision: "revisión",
    seccion: "sección",
    seleccion: "selección",
    sesion: "sesión",
    simulacion: "simulación",
    sincronizacion: "sincronización",
    solucion: "solución",
    tambien: "también",
    tecnica: "técnica",
    tecnicas: "técnicas",
    tecnico: "técnico",
    tecnicos: "técnicos",
    telefono: "teléfono",
    titulo: "título",
    todavia: "todavía",
    transicion: "transición",
    ubicacion: "ubicación",
    unica: "única",
    unicas: "únicas",
    unico: "único",
    unicos: "únicos",
    ultima: "última",
    ultimo: "último",
    util: "útil",
    utiles: "útiles",
    validacion: "validación",
    verificacion: "verificación",
    visualizacion: "visualización"
  };

  function preserveLegacyCase(original, corrected) {
    if (original === original.toUpperCase()) return corrected.toUpperCase();
    if (original[0] === original[0].toUpperCase()) {
      return corrected[0].toUpperCase() + corrected.slice(1);
    }
    return corrected;
  }

  function migrateLegacyValue(value) {
    if (Array.isArray(value)) return value.map(migrateLegacyValue);
    if (value && typeof value === "object") {
      return Object.fromEntries(
        Object.entries(value).map(([key, entry]) => [key, migrateLegacyValue(entry)])
      );
    }
    if (typeof value !== "string") return value;
    return Object.entries(legacyAccentMap).reduce((text, [plain, corrected]) => (
      text.replace(new RegExp(`\\b${plain}\\b`, "giu"), (match) => preserveLegacyCase(match, corrected))
    ), value);
  }

  function normalizeState(rawState) {
    const legacyVersion = Number(rawState?.version || 0);
    const incomingState = rawState && legacyVersion < defaultState.version
      ? migrateLegacyValue(rawState)
      : rawState;
    const state = Object.assign(clone(defaultState), incomingState || {});
    state.preferences = Object.assign(clone(defaultState.preferences), state.preferences || {});
    state.session = Object.assign(clone(defaultState.session), state.session || {});
    state.student = Object.assign(clone(defaultState.student), state.student || {});
    state.student.name = defaultState.student.name;
    if (legacyVersion < defaultState.version) {
      state.student.career = defaultState.student.career;
      state.student.semester = defaultState.student.semester;
    }
    state.progressSeries = state.progressSeries || clone(defaultState.progressSeries);
    state.subjects = (state.subjects || []).map((subject) => {
      const base = defaultState.subjects.find((candidate) => candidate.code === subject.code) || {};
      const normalized = Object.assign({}, base, subject);
      if (legacyVersion < defaultState.version && base.code) {
        normalized.name = base.name;
        normalized.teacher = base.teacher;
        normalized.schedule = base.schedule;
      }
      return normalized;
    });
    state.enrollment = (state.enrollment || []).map((item) => {
      const base = defaultState.enrollment.find((candidate) => candidate.nrc === item.nrc) || {};
      const normalized = Object.assign({}, base, item);
      normalized.seatsAvailable = Number(normalized.seatsAvailable ?? 0);
      normalized.seatsTotal = Number(normalized.seatsTotal ?? 0);
      normalized.status = normalized.status || "available";
      return normalized;
    });
    const shouldResetPayments = !rawState || Number(rawState.version || 0) < 5;
    const incomingPayments = shouldResetPayments ? clone(defaultState.payments) : (state.payments || []);
    state.version = defaultState.version;
    state.payments = incomingPayments.map((payment) => {
      const base = defaultState.payments.find((candidate) => candidate.id === payment.id) || {};
      return Object.assign({}, base, payment);
    });
    defaultState.payments.forEach((payment) => {
      if (!state.payments.some((candidate) => candidate.id === payment.id)) {
        state.payments.push(clone(payment));
      }
    });
    state.notifications = (state.notifications || []).map((note, index) => Object.assign({ id: `n${index + 1}` }, note));
    return state;
  }

  function loadState() {
    const saved = safeGet(storageKey);
    if (!saved) return normalizeState(clone(defaultState));

    try {
      return normalizeState(JSON.parse(saved));
    } catch (error) {
      return normalizeState(clone(defaultState));
    }
  }

  let state = loadState();

  function syncWindowData() {
    state.updatedAt = new Date().toISOString();
    window.CampusData = state;
    return state;
  }

  function saveState() {
    updatePaymentCounters();
    updateEnrollmentMetrics();
    syncWindowData();
    safeSet(storageKey, JSON.stringify(state));
    return state;
  }

  function selectedEnrollment() {
    return state.enrollment.filter((item) => item.status === "selected");
  }

  function findConflicts(item) {
    if (!item) return [];
    return selectedEnrollment().filter((selected) => selected.nrc !== item.nrc && hasOverlap(item, selected));
  }

  function withEnrollmentMeta(item) {
    const conflicts = findConflicts(item);
    return Object.assign({}, item, {
      seats: `${item.seatsAvailable} / ${item.seatsTotal}`,
      availability: item.status === "selected"
        ? "Inscrita"
        : item.seatsAvailable <= 0
          ? "Sin disponibilidad"
          : item.hold === "Revisión"
            ? "Requiere revisión"
            : item.seatsAvailable <= 3
              ? "Cupo limitado"
              : "Disponible",
      availabilityClass: item.status === "selected" || (item.hold === "Libre" && item.seatsAvailable > 3)
        ? "success"
        : item.seatsAvailable <= 0
          ? "danger"
          : "warning",
      conflict: item.status === "selected"
        ? "Inscrita"
        : conflicts.length
          ? `Choque con ${conflicts[0].subject}`
          : item.hold === "Revisión"
            ? "Requiere validación"
            : "Sin choque"
    });
  }

  function updatePaymentCounters() {
    const pending = state.payments.filter((payment) => payment.status !== "Pagado").length;
    state.student.pendingPayments = pending;
    const readiness = pending ? 88 : 97;
    const readinessMetric = state.metrics.find((metric) => metric.label === "Listo para inscribir");
    if (readinessMetric) {
      readinessMetric.value = readiness;
      readinessMetric.trend = pending ? "Adeudo pendiente" : "Sin bloqueo";
    }
  }

  function updateEnrollmentMetrics() {
    const selectedCount = selectedEnrollment().length;
    const activeCredits = 42 + (selectedCount * 8);
    const activeSubjects = 6 + selectedCount;
    const creditsMetric = state.metrics.find((metric) => metric.label === "Créditos activos");
    if (creditsMetric) {
      creditsMetric.value = activeCredits;
      creditsMetric.trend = `${activeSubjects} materias`;
    }
    state.student.aiScore = selectedCount ? 97 : 94;
  }

  function makeReceipt(payment) {
    const now = new Date();
    const amount = payment.amountLabel || payment.amount || "$0 MXN";
    return {
      folio: `UACJ-${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}-${String(payment.amount || 0).padStart(4, "0")}`,
      date: now.toLocaleDateString("es-MX", { day: "2-digit", month: "long", year: "numeric" }),
      concept: payment.concept,
      amount,
      status: "Pagado"
    };
  }

  function validateIdentity(value) {
    if (window.AuthService?.validateIdentity) return window.AuthService.validateIdentity(value);
    const text = String(value || "").trim().toLowerCase();
    const phone = text.replace(/[^\d]/g, "");
    return /^\d{6,9}$/.test(text) || /^[^\s@]+@uacj\.mx$/.test(text) || /^(\d{10}|52\d{10})$/.test(phone);
  }

  const CampusStore = {
    getState() {
      return state;
    },
    getData() {
      return state;
    },
    getPreferences() {
      return state.preferences;
    },
    getEnrollment() {
      return state.enrollment.map(withEnrollmentMeta);
    },
    enroll(nrc) {
      const item = state.enrollment.find((candidate) => candidate.nrc === nrc);
      if (!item) return { ok: false, reason: "Materia no encontrada" };
      if (item.status === "selected") return { ok: true, alreadySelected: true, item: withEnrollmentMeta(item) };
      if (item.hold !== "Libre") return { ok: false, reason: "La materia requiere revisión de control escolar", item: withEnrollmentMeta(item) };
      if (item.seatsAvailable <= 0) return { ok: false, reason: "No hay disponibilidad en este grupo", item: withEnrollmentMeta(item) };

      const conflicts = findConflicts(item);
      if (conflicts.length) {
        return { ok: false, reason: `Choque de horario con ${conflicts[0].subject}`, item: withEnrollmentMeta(item), conflict: conflicts[0] };
      }

      item.status = "selected";
      item.enrolledAt = new Date().toISOString();
      item.seatsAvailable = Math.max(0, item.seatsAvailable - 1);
      saveState();
      return { ok: true, item: withEnrollmentMeta(item) };
    },
    requestReview(nrc) {
      const item = state.enrollment.find((candidate) => candidate.nrc === nrc);
      if (!item) return { ok: false, reason: "Materia no encontrada" };
      item.status = "review";
      item.reviewRequestedAt = new Date().toISOString();
      saveState();
      return { ok: true, item: withEnrollmentMeta(item) };
    },
    applySuggestedPlan() {
      const candidates = state.enrollment
        .filter((item) => item.hold === "Libre" && item.status !== "selected")
        .sort((a, b) => b.match - a.match);
      const selected = [];
      const skipped = [];

      candidates.forEach((item) => {
        const result = this.enroll(item.nrc);
        if (result.ok && !result.alreadySelected) {
          selected.push(result.item.subject);
        } else if (!result.ok) {
          skipped.push({ nrc: item.nrc, subject: item.subject, reason: result.reason });
        }
      });

      return { selected, skipped };
    },
    getPayments() {
      return state.payments;
    },
    pay(paymentId) {
      const payment = state.payments.find((candidate) => candidate.id === paymentId);
      if (!payment) return { ok: false, reason: "Pago no encontrado" };
      if (payment.status !== "Pagado") {
        payment.status = "Pagado";
        payment.paidAt = new Date().toISOString();
        payment.receipt = makeReceipt(payment);
        updatePaymentCounters();
        saveState();
      }
      return { ok: true, payment, receipt: payment.receipt };
    },
    getReceipt(paymentId) {
      const payment = state.payments.find((candidate) => candidate.id === paymentId);
      if (!payment) return null;
      if (!payment.receipt) payment.receipt = makeReceipt(payment);
      saveState();
      return payment.receipt;
    },
    getNotifications(type = "all") {
      if (type === "all") return [...state.notifications];
      return state.notifications.filter((note) => note.type === type);
    },
    markNotificationRead(id) {
      const note = state.notifications.find((candidate) => candidate.id === id);
      if (!note) return false;
      note.unread = false;
      note.readAt = new Date().toISOString();
      saveState();
      return true;
    },
    markAllNotificationsRead() {
      state.notifications.forEach((note) => {
        note.unread = false;
        note.readAt = note.readAt || new Date().toISOString();
      });
      saveState();
      return true;
    },
    updatePreference(key, value) {
      if (!Object.prototype.hasOwnProperty.call(state.preferences, key)) return false;
      state.preferences[key] = typeof state.preferences[key] === "boolean" ? Boolean(value) : value;
      saveState();
      return true;
    },
    setAnimationLevel(level) {
      const allowed = ["normal", "reducida", "minima"];
      state.preferences.animationLevel = allowed.includes(level) ? level : "normal";
      state.preferences.animations = state.preferences.animationLevel !== "minima";
      saveState();
      return state.preferences.animationLevel;
    },
    setTheme(theme) {
      state.preferences.theme = theme === "light" ? "light" : "dark";
      safeSet(themeStorageKey, state.preferences.theme);
      saveState();
      return state.preferences.theme;
    },
    getTheme() {
      return safeGet(themeStorageKey) || state.preferences.theme || "dark";
    },
    setSession(user, role) {
      window.AuthService?.saveSession?.(user, role);
      state.session = {
        authenticated: true,
        user,
        role: "student",
        lastLoginAt: new Date().toISOString()
      };
      saveState();
      return state.session;
    },
    logout() {
      window.AuthService?.clearSession?.();
      state.session.authenticated = false;
      state.session.lastLogoutAt = new Date().toISOString();
      saveState();
      return true;
    },
    getCurrentUser() {
      return state.session.authenticated ? Object.assign({}, state.session) : null;
    },
    getAcademicStatus() {
      return {
        student: clone(state.student),
        metrics: clone(state.metrics),
        selectedCredits: selectedEnrollment().length * 8,
        pendingPayments: state.student.pendingPayments
      };
    },
    getSubjects(filters = {}) {
      const query = String(filters.query || "").toLowerCase();
      return state.subjects.filter((subject) => {
        const matchesQuery = !query || `${subject.code} ${subject.name} ${subject.teacher}`.toLowerCase().includes(query);
        const matchesStatus = !filters.status || subject.status === filters.status;
        return matchesQuery && matchesStatus;
      });
    },
    getTasks() {
      return clone(state.tasks || []);
    },
    updateTaskStatus(taskId, status) {
      const task = state.tasks.find((candidate) => candidate.id === taskId);
      if (!task) return { ok: false, reason: "Tarea no encontrada" };
      task.status = status === "Terminada" ? "Terminada" : "Pendiente";
      task.completedAt = task.status === "Terminada" ? new Date().toISOString() : null;
      saveState();
      return { ok: true, task: clone(task) };
    },
    getRecommendedPlan() {
      return state.enrollment
        .filter((item) => item.hold === "Libre")
        .sort((a, b) => b.match - a.match)
        .map(withEnrollmentMeta);
    },
    validateEnrollmentSelection(nrcs = []) {
      const selectedItems = nrcs
        .map((nrc) => state.enrollment.find((item) => item.nrc === nrc))
        .filter(Boolean);
      const errors = [];
      const warnings = [];

      selectedItems.forEach((item, index) => {
        if (item.seatsAvailable <= 0) errors.push(`${item.subject}: sin disponibilidad.`);
        if (item.hold !== "Libre") warnings.push(`${item.subject}: requiere revisión.`);
        selectedItems.slice(index + 1).forEach((other) => {
          if (hasOverlap(item, other)) errors.push(`${item.subject} choca con ${other.subject}.`);
        });
      });

      if (state.student.pendingPayments > 0) warnings.push("Existe adeudo pendiente antes de confirmar.");
      return { ok: errors.length === 0, errors, warnings };
    },
    submitEnrollment(nrcs = []) {
      const validation = this.validateEnrollmentSelection(nrcs);
      if (!validation.ok) return { ok: false, validation };

      const results = nrcs.map((nrc) => this.enroll(nrc));
      this.createNotification({
        type: "Inscripción",
        title: "Tu selección de materias fue confirmada.",
        time: "Ahora",
        unread: true
      });
      return { ok: true, validation, results };
    },
    getSchedule() {
      return selectedEnrollment().map((item) => ({
        nrc: item.nrc,
        subject: item.subject,
        scheduleLabel: item.scheduleLabel,
        blocks: clone(item.scheduleBlocks || [])
      }));
    },
    createNotification(payload) {
      const note = Object.assign({
        id: `n${Date.now()}`,
        type: "Sistema",
        title: "Nueva notificación del sistema.",
        time: "Ahora",
        unread: true
      }, payload || {});
      state.notifications.unshift(note);
      saveState();
      return note;
    },
    getAdminMetrics() {
      return {
        metrics: clone(state.adminMetrics),
        avoidedErrors: 128,
        peakLoad: "Semana de inscripción",
        uxKpis: [
          { metric: "Tiempo de inscripción", before: "25-40 min", after: "5-10 min", improvement: "70%" },
          { metric: "Errores por usuario", before: "3-5", after: "0-1", improvement: "80%" },
          { metric: "Abandono del proceso", before: "30%", after: "5%", improvement: "83%" }
        ]
      };
    },
    reset() {
      state = normalizeState(clone(defaultState));
      safeRemove(storageKey);
      safeSet(storageKey, JSON.stringify(state));
      syncWindowData();
      return state;
    }
  };

  window.CampusStore = CampusStore;
  syncWindowData();
  updatePaymentCounters();
  saveState();

  window.CampusAPI = {
    login(email, role) {
      return new Promise((resolve) => {
        setTimeout(() => {
          const user = String(email || "").trim();
          if (!validateIdentity(user)) {
            resolve({
              ok: false,
              message: "Usa una matrícula válida, correo institucional @uacj.mx o teléfono registrado."
            });
            return;
          }

          CampusStore.setSession(user, "student");
          resolve({
            ok: true,
            user,
            redirect: "dashboard-student.html"
          });
        }, 620);
      });
    },
    getNotifications() {
      return CampusStore.getNotifications();
    },
    logout() {
      return CampusStore.logout();
    },
    getCurrentUser() {
      return CampusStore.getCurrentUser();
    },
    getAcademicStatus(studentId) {
      return Object.assign({ studentId }, CampusStore.getAcademicStatus());
    },
    getSubjects(filters) {
      return CampusStore.getSubjects(filters);
    },
    getTasks() {
      return CampusStore.getTasks();
    },
    updateTaskStatus(taskId, status) {
      return CampusStore.updateTaskStatus(taskId, status);
    },
    getRecommendedPlan() {
      return CampusStore.getRecommendedPlan();
    },
    validateEnrollmentSelection(selection) {
      return CampusStore.validateEnrollmentSelection(selection);
    },
    submitEnrollment(selection) {
      return CampusStore.submitEnrollment(selection);
    },
    getSchedule() {
      return CampusStore.getSchedule();
    },
    getPayments() {
      return CampusStore.getPayments();
    },
    simulatePayment(paymentId) {
      return CampusStore.pay(paymentId);
    },
    generateReceipt(paymentId) {
      return CampusStore.getReceipt(paymentId);
    },
    markNotificationRead(notificationId) {
      return CampusStore.markNotificationRead(notificationId);
    },
    createNotification(payload) {
      return CampusStore.createNotification(payload);
    },
    getAdminMetrics() {
      return CampusStore.getAdminMetrics();
    },
    resetPortal() {
      return CampusStore.reset();
    },
    getLiveMetric(base) {
      const variance = Math.round((Math.random() * 6) - 3);
      return Math.max(0, base + variance);
    }
  };
})();
