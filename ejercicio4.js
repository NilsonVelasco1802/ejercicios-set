/*const tiendaA = new Set([
  "Carlos",
  "María",
  "Pedro",
  "Ana",
  "Luis"
]);

const tiendaB = new Set([
  "María",
  "Pedro",
  "Sofía",
  "Andrés",
  "Carlos"
]);

// Clientes que compraron en ambas tiendas
const ambasTiendas = new Set();

for (const cliente of tiendaA) {

  if (tiendaB.has(cliente)) {
    ambasTiendas.add(cliente);
  }

}

// Clientes que compraron solamente en tienda A
const soloA = new Set();

for (const cliente of tiendaA) {

  if (!tiendaB.has(cliente)) {
    soloA.add(cliente);
  }

}

// Clientes que compraron solamente en tienda B
const soloB = new Set();

for (const cliente of tiendaB) {

  if (!tiendaA.has(cliente)) {
    soloB.add(cliente);
  }

}

// Unir todos los clientes sin repetir
const todosLosClientes = new Set([
  ...tiendaA,
  ...tiendaB
]);

console.log("Clientes en ambas tiendas:");

console.log([...ambasTiendas]);

console.log("Solo tienda A:");

console.log([...soloA]);

console.log("Solo tienda B:");

console.log([...soloB]);

console.log(
  "Total de clientes diferentes:",
  todosLosClientes.size
);
*/

const setTiendaA = new Set([
  "Carlos",
  "María",
  "Pedro",
  "Ana",
  "Luis"
]);

const setTiendaB = new Set([
  "María",
  "Pedro",
  "Sofía",
  "Andrés",
  "Carlos"
]);



const ambasTiendas = new Set();

for (const cliente of setTiendaA) {
    if(setTiendaB.has(cliente)){
      ambasTiendas.add(cliente)
    }
}

const soloA = new Set();

for (const cliente of setTiendaA) {
    if(!setTiendaB.has(cliente)){
      soloA.add(cliente)
    }
}

const soloB = new Set();

for (const cliente of setTiendaB) {
    if(!setTiendaA.has(cliente)){
      soloB.add(cliente)
    }
}


const clientesNoRepetidos = new Set([...setTiendaA,...setTiendaB]);


console.log("ambas tiendas: ");
console.log(ambasTiendas);
console.log("\n");

console.log("solo en A");
console.log(soloA);
console.log("\n");

console.log("solo en B");
console.log(soloB);
console.log("\n");

console.log("clientes diferentes: ");
console.log(clientesNoRepetidos);
console.log("tamaño: " + clientesNoRepetidos.size);
console.log("\n");