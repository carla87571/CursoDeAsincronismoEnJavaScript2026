// Ejemplo de uso de callbacks en JavaScript

function saludar(nombre, callback) {
  console.log('Hola ' + nombre);
  callback();
}

saludar('Estudiante', function() {
  console.log('Callback ejecutado');
});
