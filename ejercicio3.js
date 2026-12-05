/*
const usuarios = new Set([
  "admin",
  "carlos123",
  "maria22",
  "pedro99"
]);

function registrarUsuario(nombre) {

  // Comprobar si el usuario existe
  if (usuarios.has(nombre)) {

    console.log("El usuario ya está registrado");

  } else {

    // Registrar usuario
    usuarios.add(nombre);

    console.log("Usuario registrado correctamente");

  }

  // Mostrar total de usuarios
  console.log("Total de usuarios:", usuarios.size);
}

registrarUsuario("carlos123");
registrarUsuario("ana45");
registrarUsuario("luis10");
registrarUsuario("ana45");
*/

const setUsuarios = new Set();

const usuarios = ["admin", "carlos123", "maria22", "pedro99"];


function registrarUsuario(usuario){
    if(setUsuarios.has(usuario)){
        console.log("El usuario ya está registrado");
    }else{
        setUsuarios.add(usuario);
        console.log("usuario registrado con exito");
    }

    console.log(setUsuarios.size)
}

for(i= 0; i < usuarios.length; i++){
    registrarUsuario([i]);
}



console.log(setUsuarios);