//Sistema de permisos de usuarios

const permisosDisponibles = new Set([
  "leer",
  "crear",
  "editar",
  "eliminar",
  "administrar"
]);

const permisosUsuario = new Set([
  "leer",
  "crear",
  "editar"
]);

const permisosSolicitados = new Set([
  "leer",
  "editar",
  "eliminar",
  "administrar"
]);