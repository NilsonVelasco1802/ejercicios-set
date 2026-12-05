//Eliminar productos duplicados de un super mercado

const productos = [
  "Arroz",
  "Leche",
  "Pan",
  "Arroz",
  "Huevos",
  "Leche",
  "Café",
  "Pan"
];

const noDuplicados = [... new Set(productos)]

console.log(noDuplicados);
console.log("cantidad de productos no duplicados:" + noDuplicados.length);