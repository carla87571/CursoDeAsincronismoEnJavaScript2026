// Ejemplo de uso de callbacks en JavaScript

function saludar(nombre, callback) {
  console.log('Hola ' + nombre);
  callback();
}

saludar('Estudiante', function() {
  console.log('Callback ejecutado');
});



const numeros = [1, 2, 3];

// Estos son High order functions porque reciben una función como argumento (callback) y/o devuelven una función

numeros.forEach((numero) => {
  console.log(numero);
});

numeros.forEach((numero) => {
  console.log(numero);
});

const dobles = numeros.map((numero) => {
  return numero * 2;
});



// console.log(dobles);

const pares = numeros.filter((numero) => {
  return numero % 2 === 0;
});

// console.log(pares);



// Callback Sincrono

console.log("antes");
[1,2,3].forEach(n => console.log(n));
console.log("despues");
// esto imprime "antes", luego los numeros 1, 2 y 3, y finalmente "despues", porque el callback de forEach se ejecuta inmediatamente para cada elemento del array, sin esperar a que termine el proceso para imprimir el siguiente



// Callback Asincrono

console.log("antes");
setTimeout(() => console.log("despues"), 0);
console.log("entre");
// esto imprime "antes", luego "entre" y finalmente "despues", porque el callback de setTimeout se ejecuta después de que el código sincrono ha terminado, incluso si el tiempo de espera es 0ms





// Ejemplos 

// setTimeout: ejecuta el callback después de N milisegundos
setTimeout(() => {
  console.log("Han pasado 2 segundos");
}, 2000);

// addEventListener: ejecuta el callback cuando ocurre un evento
document.querySelector("button").addEventListener("click", () => {
  console.log("El usuario hizo clic");
});

// En ambos casos: tú defines la función, el entorno decide cuándo llamarla