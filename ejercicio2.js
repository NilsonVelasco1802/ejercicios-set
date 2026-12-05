/*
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

// Crear un Set vacío
const asistentes = new Set();

// Recorrer el arreglo
for (const estudiante of estudiantes) {

  // Agregar cada estudiante al Set
  asistentes.add(estudiante);

}

// Mostrar estudiantes
for (const estudiante of asistentes) {
  console.log(estudiante);
}

// Mostrar total
console.log("Total de asistentes:", asistentes.size);
*/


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