//Control de asistencia

const estudiantes = [
  "Carlos",
  "María",
  "Pedro",
  "Carlos",
  "Ana",
  "María",
  "Luis",
  "Pedro"
];

const asistentes = new Set();

for (const estudiante of estudiantes) {
    asistentes.add(estudiante)
}

for (const a of asistentes) {
    console.log("estudaintes: "+a);
}

console.log("tamaño: " + asistentes.size);