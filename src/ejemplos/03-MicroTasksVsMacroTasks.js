// MACROTASKS
setTimeout(() => console.log("MacroTask setTimeout"), 0); // espera 0ms, pero se ejecutará después de las MicroTasks
//setInterval(() => console.log("MacroTask setInterval"), 1000); // se ejecutará cada 1000ms, pero después de las MicroTasks

// Eventos del DOM (solo disponible en navegador, no en Node.js)
// document.addEventListener('click', () => console.log("MacroTask click event"));

setImmediate(() => console.log("Immmediate Task setImmediate")); // se ejecutará después de las MicroTasks, pero antes de las tareas programadas

