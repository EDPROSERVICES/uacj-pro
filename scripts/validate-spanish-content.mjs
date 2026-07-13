import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const excludedDirectories = new Set([".git", "node_modules", "vendor", "_backups", "reports", "scripts"]);
const targetExtensions = new Set([".html", ".js"]);

const requiredAccents = new Map(Object.entries({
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
  boton: "botón",
  basica: "básica",
  basicas: "básicas",
  basico: "básico",
  basicos: "básicos",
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
  electronica: "electrónica",
  electronicas: "electrónicas",
  electronico: "electrónico",
  electronicos: "electrónicos",
  ejecucion: "ejecución",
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
  hibrida: "híbrida",
  heuristica: "heurística",
  icono: "ícono",
  iconos: "íconos",
  implementacion: "implementación",
  informacion: "información",
  ingenieria: "ingeniería",
  ingles: "inglés",
  inscripcion: "inscripción",
  inhabil: "inhábil",
  inhabiles: "inhábiles",
  institucion: "institución",
  integracion: "integración",
  interaccion: "interacción",
  leido: "leído",
  leidos: "leídos",
  limite: "límite",
  limites: "límites",
  linea: "línea",
  liberacion: "liberación",
  logica: "lógica",
  mas: "más",
  matricula: "matrícula",
  matriculas: "matrículas",
  matematicas: "matemáticas",
  menu: "menú",
  metodo: "método",
  metricas: "métricas",
  mie: "mié",
  minima: "mínima",
  minimo: "mínimo",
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
  telefono: "teléfono",
  tecnica: "técnica",
  tecnicas: "técnicas",
  tecnico: "técnico",
  tecnicos: "técnicos",
  titulo: "título",
  transicion: "transición",
  todavia: "todavía",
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
  version: "versión",
  visualizacion: "visualización",
  abrira: "abrirá",
  debera: "deberá",
  deberia: "debería",
  deberian: "deberían",
  envia: "envía",
  estan: "están",
  genero: "generó",
  podria: "podría",
  podrian: "podrían",
  quedo: "quedó",
  recalculo: "recalculó",
  reune: "reúne",
  tardo: "tardó",
  validara: "validará"
}));

const requiredTextCorrections = new Map([
  ["Patricia de la Pena", "Patricia de la Peña"],
  ["Rene Noriega", "René Noriega"],
  ["Sofia Ramirez", "Sofía Ramírez"],
  ["prerequisitos", "prerrequisitos"],
  ["6to semestre", "6.º semestre"],
  ["Selección valida", "Selección válida"],
  ["matrícula valida", "matrícula válida"],
  ["si cambie muchos datos", "si cambié muchos datos"],
  ["Campana de pagos", "Campaña de pagos"],
  ["Edson Martinez Salazar", "Edson Martínez Salazar"],
  ["dia(s) restantes", "día restante / días restantes"]
]);

const technicalJavascriptStrings = [
  /^VERSION:\d/i,
  /^UID:/i,
  /^minima$/,
  /^menu$/,
  /^[.#\[]/,
  /\.html(?:[?#]|$)/i,
  /^[a-z0-9_]+-[a-z0-9_-]+$/i
];

const requiredAssetVersions = new Map([
  ["js/fake-backend.js", "20260713a"],
  ["js/subjects.js", "20260713a"]
]);

function walk(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    if (entry.isDirectory() && excludedDirectories.has(entry.name)) return [];
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return walk(fullPath);
    return targetExtensions.has(path.extname(entry.name).toLowerCase()) ? [fullPath] : [];
  });
}

function htmlVisibleSegments(source) {
  const withoutCode = source
    .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[\s\S]*?<\/style>/gi, " ");
  const text = withoutCode
    .split(/<[^>]+>/g)
    .map((value) => value.trim())
    .filter(Boolean);
  const attributes = [...withoutCode.matchAll(/\b(?:aria-label|title|placeholder|content|data-holiday)\s*=\s*(["'])(.*?)\1/gis)]
    .map((match) => match[2]);
  return [...text, ...attributes];
}

function javascriptStrings(source) {
  const strings = [];
  let cursor = 0;

  function append(value) {
    const tokens = value.trim().split(/\s+/);
    const looksLikeClassList = tokens.length > 0
      && tokens.every((token) => /^[a-z0-9_-]+$/i.test(token))
      && tokens.some((token) => token.includes("-"));
    if (technicalJavascriptStrings.some((expression) => expression.test(value)) || looksLikeClassList) return;
    if (/<\/?[a-z][^>]*>/i.test(value)) {
      strings.push(...htmlVisibleSegments(value));
    } else {
      strings.push(value);
    }
  }

  function readQuoted(quote) {
    cursor += 1;
    let value = "";
    while (cursor < source.length) {
      const character = source[cursor];
      if (character === "\\") {
        value += source.slice(cursor, cursor + 2);
        cursor += 2;
        continue;
      }
      if (character === quote) {
        cursor += 1;
        append(value);
        return;
      }
      value += character;
      cursor += 1;
    }
  }

  function readExpression() {
    let depth = 1;
    while (cursor < source.length && depth > 0) {
      const character = source[cursor];
      if (character === '"' || character === "'") {
        readQuoted(character);
        continue;
      }
      if (character === "`") {
        readTemplate();
        continue;
      }
      if (character === "/" && source[cursor + 1] === "/") {
        cursor += 2;
        while (cursor < source.length && source[cursor] !== "\n") cursor += 1;
        continue;
      }
      if (character === "/" && source[cursor + 1] === "*") {
        cursor += 2;
        while (cursor < source.length && !(source[cursor] === "*" && source[cursor + 1] === "/")) cursor += 1;
        cursor += 2;
        continue;
      }
      if (character === "{") depth += 1;
      if (character === "}") depth -= 1;
      cursor += 1;
    }
  }

  function readTemplate() {
    cursor += 1;
    let value = "";
    while (cursor < source.length) {
      const character = source[cursor];
      if (character === "\\") {
        value += source.slice(cursor, cursor + 2);
        cursor += 2;
        continue;
      }
      if (character === "`") {
        cursor += 1;
        append(value);
        return;
      }
      if (character === "$" && source[cursor + 1] === "{") {
        value += "{dato}";
        cursor += 2;
        readExpression();
        continue;
      }
      value += character;
      cursor += 1;
    }
  }

  while (cursor < source.length) {
    const character = source[cursor];
    if (character === '"' || character === "'") {
      readQuoted(character);
      continue;
    }
    if (character === "`") {
      readTemplate();
      continue;
    }
    if (character === "/" && source[cursor + 1] === "/") {
      cursor += 2;
      while (cursor < source.length && source[cursor] !== "\n") cursor += 1;
      continue;
    }
    if (character === "/" && source[cursor + 1] === "*") {
      cursor += 2;
      while (cursor < source.length && !(source[cursor] === "*" && source[cursor + 1] === "/")) cursor += 1;
      cursor += 2;
      continue;
    }
    cursor += 1;
  }

  return strings;
}

function lineNumber(source, index) {
  return source.slice(0, index).split(/\r?\n/).length;
}

const files = walk(root);
const failures = [];
let newNameCount = 0;

for (const file of files) {
  const relative = path.relative(root, file).replaceAll("\\", "/");
  const source = fs.readFileSync(file, "utf8");

  if (source.includes("\uFFFD") || /Ã.|Â./.test(source)) {
    failures.push(`${relative}: codificación UTF-8 dañada o mojibake.`);
  }

  if (/¿\$\{|class=["']¿|aria-label=["']¿\$\{/u.test(source)) {
    failures.push(`${relative}: signo ¿ insertado dentro de una expresión o atributo técnico.`);
  }

  for (const match of source.matchAll(/Vian(?:e|ne)y?|Doctora\s+Vian\w*\s+Cruz/gi)) {
    failures.push(`${relative}:${lineNumber(source, match.index)} conserva el nombre anterior: ${match[0]}`);
  }

  newNameCount += [...source.matchAll(/Doctor\s+Josué\s+Domínguez/g)].length;

  if (path.extname(file).toLowerCase() === ".html" && /<html\b/i.test(source)) {
    if (!/<meta\s+charset=["']?UTF-8["']?/i.test(source)) {
      failures.push(`${relative}: falta <meta charset="UTF-8">.`);
    }
    if (!/<html\s+[^>]*lang=["']es["']/i.test(source)) {
      failures.push(`${relative}: falta lang="es".`);
    }
    for (const [asset, version] of requiredAssetVersions) {
      if (source.includes(asset) && !source.includes(`${asset}?v=${version}`)) {
        failures.push(`${relative}: ${asset} debe usar la versión de caché ${version}.`);
      }
    }
  }

  if (["dashboard-student.html", "profile.html"].includes(relative) && !/<div class="avatar">JD<\/div>/.test(source)) {
    failures.push(`${relative}: las iniciales visibles deben ser "JD".`);
  }

  const visibleSegments = path.extname(file).toLowerCase() === ".html"
    ? htmlVisibleSegments(source)
    : javascriptStrings(source);
  const visible = visibleSegments.join(" ");

  for (const [plain, corrected] of requiredAccents) {
    const expression = new RegExp(`\\b${plain}\\b`, "giu");
    const match = expression.exec(visible);
    if (match) failures.push(`${relative}: texto visible "${match[0]}" debe ser "${corrected}".`);
  }

  for (const [plain, corrected] of requiredTextCorrections) {
    const escaped = plain.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const expression = new RegExp(`(?<![\\p{L}\\p{N}_])${escaped}(?![\\p{L}\\p{N}_])`, "u");
    if (expression.test(visible)) {
      failures.push(`${relative}: texto visible "${plain}" debe ser "${corrected}".`);
    }
  }

  for (const segment of visibleSegments) {
    const trimmed = segment.trim();
    const naturalQuestion = /[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/u.test(trimmed)
      && /\?$/.test(trimmed)
      && !/[${}<>=]/u.test(trimmed);
    if (naturalQuestion && !/^¿/.test(trimmed)) {
      failures.push(`${relative}: pregunta sin signo de apertura ¿: "${segment.slice(0, 100)}".`);
      break;
    }
    if (naturalQuestion && /^¿(?:por que|para que|que|como|donde|cuando|cual|cuanto)\b/iu.test(trimmed)) {
      failures.push(`${relative}: interrogativo sin tilde en "${segment.slice(0, 100)}".`);
      break;
    }
  }

  if (/(?:^|\s)Si\.(?:\s|$)/u.test(visible)) {
    failures.push(`${relative}: la respuesta afirmativa "Si." debe ser "Sí.".`);
  }
}

if (newNameCount < 4) {
  failures.push(`Se esperaban al menos 4 apariciones de "Doctor Josué Domínguez"; encontradas: ${newNameCount}.`);
}

if (failures.length) {
  console.error(`VALIDACIÓN DE CONTENIDO: FAILED (${failures.length})`);
  failures.slice(0, 120).forEach((failure) => console.error(`- ${failure}`));
  if (failures.length > 120) console.error(`- ... ${failures.length - 120} hallazgos adicionales.`);
  process.exit(1);
}

console.log(`VALIDACIÓN DE CONTENIDO: READY (${files.length} archivos, ${newNameCount} referencias al nombre correcto)`);
