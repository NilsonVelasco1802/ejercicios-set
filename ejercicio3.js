//Control de usuarios registrados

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