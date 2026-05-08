// Ejemplo de uso de async/await en JavaScript

async function obtenerDato() {
  return 'Dato obtenido';
}

async function mostrarDato() {
  const dato = await obtenerDato();
  console.log(dato);
}

mostrarDato();
