import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const backendSource = fs.readFileSync(path.join(root, "js", "fake-backend.js"), "utf8");
const notificationsSource = fs.readFileSync(path.join(root, "js", "notifications.js"), "utf8");

const legacyState = {
  version: 6,
  student: {
    name: "Doctora Vianey Cruz",
    career: "Ingenieria en Software",
    semester: "6to semestre"
  },
  subjects: [
    {
      code: "IHC-402",
      name: "Interaccion Humano-Computadora",
      teacher: "Patricia de la Pena",
      schedule: "Lun/Mie 10:00",
      status: "Activa"
    },
    {
      code: "DAT-221",
      name: "Estructuras de Datos",
      teacher: "Laura Quintana",
      schedule: "Lun/Mie 14:00",
      status: "Revision"
    }
  ],
  enrollment: [
    {
      nrc: "77120",
      hold: "Revision",
      scheduleLabel: "Lun/Mie 14:00-15:30",
      scheduleBlocks: [{ day: "Mie", start: "14:00", end: "15:30" }]
    }
  ],
  notifications: [
    {
      id: "legacy-note",
      type: "Academico",
      title: "Tu inscripcion requiere revision.",
      unread: true
    },
    {
      id: "legacy-note-expanded",
      type: "Tecnico",
      title: "Informacion util sobre una unica configuracion electronica.",
      unread: true
    }
  ]
};

const storage = new Map([
  ["uacj-smart-campus-state-v2", JSON.stringify(legacyState)]
]);
const localStorage = {
  getItem(key) {
    return storage.get(key) ?? null;
  },
  setItem(key, value) {
    storage.set(key, String(value));
  },
  removeItem(key) {
    storage.delete(key);
  }
};
const window = { localStorage };

vm.runInNewContext(backendSource, {
  window,
  console,
  setTimeout,
  clearTimeout,
  Math,
  Date,
  JSON
});

const migrated = window.CampusData;
assert.equal(migrated.version, 7);
assert.equal(migrated.student.name, "Doctor Josué Domínguez");
assert.equal(migrated.student.career, "Ingeniería en Software");
assert.equal(migrated.student.semester, "6.º semestre");
assert.equal(migrated.subjects[0].name, "Interacción Humano-Computadora");
assert.equal(migrated.subjects[0].teacher, "Patricia de la Peña");
assert.equal(migrated.subjects[0].schedule, "Lun/Mié 10:00");
assert.equal(migrated.subjects[1].status, "Revisión");
assert.equal(migrated.enrollment[0].hold, "Revisión");
assert.equal(migrated.enrollment[0].scheduleBlocks[0].day, "Mié");
assert.equal(migrated.notifications[0].type, "Académico");
assert.equal(migrated.notifications[0].title, "Tu inscripción requiere revisión.");
assert.equal(migrated.notifications[1].type, "Técnico");
assert.equal(migrated.notifications[1].title, "Información útil sobre una única configuración electrónica.");
assert.match(notificationsSource, /inscripci\[oó\]n/);

const persisted = JSON.parse(storage.get("uacj-smart-campus-state-v2"));
assert.equal(persisted.version, 7);
assert.equal(persisted.student.name, "Doctor Josué Domínguez");

console.log("MIGRACIÓN DE ESTADO: READY (v6 -> v7)");
