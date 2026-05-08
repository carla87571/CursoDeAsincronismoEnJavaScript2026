// MACROTASKS
setTimeout(() => console.log("MacroTask setTimeout"), 0); // espera 0ms, pero se ejecutará después de las MicroTasks
setInterval(() => console.log("MacroTask setInterval"), 1000); // se ejecutará cada 1000ms, pero después de las MicroTasks

// Eventos del DOM (solo disponible en navegador, no en Node.js)
document.addEventListener('click', () => console.log("MacroTask click event"));

setImmediate(() => console.log("Immmediate Task setImmediate")); // se ejecutará después de las MicroTasks, pero antes de las tareas programadas



// Microtasks

Promise.resolve().then(() => console.log("promise 1"));
Promise.resolve().then(() => console.log("promise 2"));
queueMicrotask(() => console.log("queueMicrotask 1"));


// Ejemplo 
// ejemplo sincrono
console.log("Inicio"); // sync Primero:  se ejecuta esto

// este es MacroTask  Cuarto: se ejecuta esto, despues de las MicroTasks
setTimeout(() => { 
  console.log("Timeout");
}, 100);

// esto es MicroTask  Tercero: se ejecuta despues del codigo syncrono
Promise.resolve().then(() => { 
}); 

// este es MicroTask  Segundo: se ejecuta esto
queueMicrotask(() => { 
  console.log("MicroTask");
});
console.log("Fin");
