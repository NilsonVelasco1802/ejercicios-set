//frutas no duplicadas

const frutas = ["pera", "manzana", "uva","pera","pera","uva","uva","manzana", "mango" ];

const frutasNoRepetidas = [... new Set(frutas)];

console.log(frutasNoRepetidas.length);
console.log(frutasNoRepetidas);
