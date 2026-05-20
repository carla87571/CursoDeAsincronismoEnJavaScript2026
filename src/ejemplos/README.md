# Asincronismo en JavaScript 2026

Colección de ejemplos prácticos sobre asincronismo en JavaScript, organizados por tema y nivel de complejidad progresiva. Cada archivo explora un concepto clave con código comentado y ejemplos con APIs reales.

---

## Índice de ejemplos

| Archivo | Tema |
|---|---|
| [03-MicroTasksVsMacroTasks.js](#03---microtasks-vs-macrotasks) | Event Loop: MicroTasks y MacroTasks |
| [04-HigherOrderFunctions.js](#04---higher-order-functions-y-callbacks) | Higher Order Functions y Callbacks |
| [05-ErrorFirstYNodeJS.js](#05---patrón-error-first-y-nodejs) | Patrón Error-First y Node.js |
| [06-CallbacksHell.js](#06---callbacks-hell) | Callbacks Hell |
| [07-promesas.js](#07---promesas) | Promesas: estados y consumo |
| [08-promesasConApi.js](#08---promesas-con-api) | Promesas con APIs reales y encadenamiento |
| [09-manejoDeErroresEnPromesas.js](#09---manejo-de-errores-en-promesas) | Manejo de errores en Promesas |
| [10-CombinadoresDePromesas.js](#10---combinadores-de-promesas) | Combinadores: `all`, `allSettled`, `race`, `any` |
| [11-asyncAwait.js](#11---asyncawait) | `async` / `await` |
| [12-ManejoDeErroresAsyncAwait.js](#12---manejo-de-errores-con-asyncawait) | Manejo de errores con `async`/`await` |
| [13-PatronesDeEjecucionSecuencialYParalelo.js](#13---patrones-de-ejecución-secuencial-y-paralelo) | Ejecución secuencial vs. paralela |
| [14-RefactorizandoAAsincAwait.js](#14---refactorizando-a-asyncawait) | Refactorización de Promesas a `async`/`await` |

---

## 03 - MicroTasks vs MacroTasks

**Archivo:** `03-MicroTasksVsMacroTasks.js`

Explica cómo funciona el **Event Loop** de JavaScript y la diferencia entre los dos tipos de tareas asíncronas:

- **MacroTasks:** `setTimeout`, `setInterval`, `setImmediate`, eventos del DOM. Se procesan una por vuelta del Event Loop.
- **MicroTasks:** `Promise.resolve().then()`, `queueMicrotask()`. Se procesan **todas** antes de pasar a la siguiente MacroTask.

**Orden de ejecución demostrado:**
1. Código síncrono
2. MicroTasks (cola de microtareas)
3. MacroTasks (cola de macrotareas)

```js
console.log("Inicio");           // 1° — síncrono
setTimeout(() => { ... }, 100);  // 4° — MacroTask
Promise.resolve().then(() => {}); // 3° — MicroTask
queueMicrotask(() => { ... });   // 2° — MicroTask
console.log("Fin");              // también síncrono
```

---

## 04 - Higher Order Functions y Callbacks

**Archivo:** `04-HigherOrderFunctions.js`

Introduce el concepto de **callback**: una función pasada como argumento a otra función para ser ejecutada más tarde.

Temas cubiertos:
- Definición de **Higher Order Functions** (funciones que reciben o retornan funciones).
- Métodos de arrays como Higher Order Functions: `forEach`, `map`, `filter`.
- **Callback síncrono:** se ejecuta inmediatamente (ej. `forEach`).
- **Callback asíncrono:** se ejecuta después del código síncrono (ej. `setTimeout`, `addEventListener`).

```js
// Callback síncrono
[1, 2, 3].forEach(n => console.log(n)); // inmediato

// Callback asíncrono
setTimeout(() => console.log("después"), 0); // después del código síncrono
```

---

## 05 - Patrón Error-First y Node.js

**Archivo:** `05-ErrorFirstYNodeJS.js`

Explica la **convención Error-First** (o Node-style callbacks), el estándar de Node.js para manejar errores en callbacks asíncronos.

Temas cubiertos:
- Por qué `try/catch` **no funciona** con callbacks asíncronos.
- La convención: el **primer parámetro del callback siempre es el error**.
- Uso de `fs.readFile` y `fs.writeFile` con Error-First.
- La importancia del `return` temprano para evitar ejecución de código tras un error.

```js
fs.readFile("archivo.txt", "utf8", (err, data) => {
  if (err) {
    console.error("Error:", err.message);
    return; // ← crítico: detiene la ejecución
  }
  console.log(data);
});
```

---

## 06 - Callbacks Hell

**Archivo:** `06-CallbacksHell.js`

Muestra el problema del **anidamiento profundo de callbacks** (Pyramid of Doom) y sus intentos de solución.

Temas cubiertos:
- Flujo real de una app con múltiples operaciones asíncronas encadenadas: `login → perfil → posts → comentarios`.
- Problemas de legibilidad y mantenibilidad del Callback Hell.
- Intento de mitigación con **funciones nombradas** (sigue siendo un workaround, no una solución real).

```js
// Callback Hell
login(user, (err, sesion) => {
  obtenerPerfil(sesion.userId, (err, perfil) => {
    obtenerPosts(perfil.id, (err, posts) => {
      // cada vez más difícil de leer y mantener
    });
  });
});
```

---

## 07 - Promesas

**Archivo:** `07-promesas.js`

Introduce las **Promesas** como la solución al Callback Hell, con explicación detallada de su ciclo de vida.

Temas cubiertos:
- Creación de una Promesa con `new Promise((resolve, reject) => {...})`.
- Los tres estados: `pending`, `fulfilled`, `rejected`.
- **Inmutabilidad de estado:** una vez resuelta, la promesa no puede cambiar.
- Consumo con `.then()` y `.catch()`.
- Ejemplo práctico consumiendo la [API Colombia](https://api-colombia.com).

```js
const promesa = new Promise((resolve, reject) => {
  setTimeout(() => resolve("éxito"), 2000);
});

promesa
  .then(valor => console.log(valor))
  .catch(error => console.error(error.message));
```

---

## 08 - Promesas con API

**Archivo:** `08-promesasConApi.js`

Profundiza en el **encadenamiento de promesas** (`Promise Chaining`) usando APIs reales.

Temas cubiertos:
- Encadenamiento con `.then()` retornando valores y nuevas promesas.
- Comparativa directa: Callback Hell vs. Promise Chaining.
- Consumo de la [API de Platzi](https://api.escuelajs.co) para obtener usuarios y pedidos.
- Transformaciones de datos dentro de la cadena (ej. `.toUpperCase()`).

```js
// Promise Chaining
operacion1()
  .then(res1 => operacion2(res1))
  .then(res2 => operacion3(res2))
  .then(res3 => console.log(res3));
```

---

## 09 - Manejo de Errores en Promesas

**Archivo:** `09-manejoDeErroresEnPromesas.js`

Estrategias para manejar errores de forma robusta dentro de cadenas de promesas.

Temas cubiertos:
- Posicionamiento de `.catch()` y cómo **la ubicación importa**.
- Errores que cortan la cadena vs. errores que se recuperan.
- `.finally()` para código de limpieza que siempre debe ejecutarse (ej. ocultar un spinner).
- Verificación manual de `response.ok` en `fetch` (fetch no rechaza en errores HTTP 4xx/5xx).

```js
fetch(url)
  .then(res => {
    if (!res.ok) throw new Error(`Error ${res.status}`);
    return res.json();
  })
  .then(data => renderizar(data))
  .catch(error => mostrarError(error.message))
  .finally(() => ocultarSpinner());
```

---

## 10 - Combinadores de Promesas

**Archivo:** `10-CombinadoresDePromesas.js`

Presenta los cuatro **métodos estáticos de `Promise`** para coordinar múltiples promesas simultáneas.

| Combinador | Descripción |
|---|---|
| `Promise.all` | Espera a que **todas** cumplan. Si una falla, falla todo. |
| `Promise.allSettled` | Espera a que **todas** terminen sin importar el resultado. |
| `Promise.race` | Devuelve el resultado de la **primera** que termine (éxito o fallo). |
| `Promise.any` | Devuelve el resultado de la **primera exitosa**. Si todas fallan, lanza `AggregateError`. |

Incluye casos de uso prácticos como implementar un **timeout para peticiones** con `Promise.race`.

---

## 11 - Async/Await

**Archivo:** `11-asyncAwait.js`

Introduce la sintaxis **`async`/`await`**, azúcar sintáctico sobre Promesas que hace el código asíncrono más legible.

Temas cubiertos:
- Una función `async` siempre retorna una Promesa.
- `await` pausa la ejecución dentro de la función hasta que la promesa se resuelve.
- Comparativa directa: `.then()` vs. `async/await`.
- Las cuatro formas de declarar una función `async`: declaración, expresión, arrow function y método de clase.
- Reto práctico con [JSONPlaceholder](https://jsonplaceholder.typicode.com).

```js
// Antes
fetch(url).then(res => res.json()).then(data => console.log(data));

// Ahora
const res  = await fetch(url);
const data = await res.json();
console.log(data);
```

---

## 12 - Manejo de Errores con Async/Await

**Archivo:** `12-ManejoDeErroresAsyncAwait.js`

Equivalente al manejo de errores en promesas, pero usando `try/catch/finally`.

Temas cubiertos:
- `try/catch` para capturar errores en código `async`.
- `finally` para limpieza garantizada (spinners, recursos, etc.).
- Errores personalizados y validación de `response.ok`.
- Múltiples bloques `try/catch` para aislar errores críticos de errores recuperables.

```js
async function cargarUsuario(id) {
  try {
    const res     = await fetch(`/api/users/${id}`);
    const usuario = await res.json();
    console.log(usuario.name);
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    ocultarSpinner(); // siempre se ejecuta
  }
}
```

---

## 13 - Patrones de Ejecución Secuencial y Paralelo

**Archivo:** `13-PatronesDeEjecucionSecuencialYParalelo.js`

Muestra la diferencia de rendimiento entre ejecutar operaciones asíncronas en **secuencia** o en **paralelo**.

Temas cubiertos:
- **Secuencial:** cada `await` espera al anterior (suma de tiempos = lento).
- **Paralelo con `Promise.all`:** todas las peticiones inician al mismo tiempo (tiempo del más lento).
- Error frecuente: usar `await` antes de `Promise.all` de forma incorrecta, volviendo la ejecución secuencial.
- Ejemplo real con la **API de GitHub**: obtener usuario, repositorios y organizaciones en paralelo.
- Cuándo la secuencia **sí es necesaria** (cuando cada paso depende del anterior).

```js
// ❌ Secuencial — 900ms total
const usuario = await obtenerUsuario(); // 300ms
const repos   = await obtenerRepos();  // 400ms
const orgs    = await obtenerOrgs();   // 200ms

// ✅ Paralelo — 400ms total (el más lento)
const [usuario, repos, orgs] = await Promise.all([
  obtenerUsuario(),
  obtenerRepos(),
  obtenerOrgs(),
]);
```

---

## 14 - Refactorizando a Async/Await

**Archivo:** `14-RefactorizandoAAsincAwait.js`

Guía práctica para convertir código basado en `.then()` a `async/await`, manteniendo el mismo comportamiento.

Temas cubiertos:
- Regla base de conversión: `.then(resultado => algo(resultado))` → `const resultado = await promesa; algo(resultado)`.
- Tres ejemplos completos de refactorización con complejidad creciente.
- Refactorización de `.catch()` y `.finally()` a `try/catch/finally`.
- Refactorización de `Promise.all` dentro de `async/await`.

```js
// Con Promesas
function obtenerTitulo(id) {
  return fetch(`/posts/${id}`)
    .then(res => res.json())
    .then(post => post.title.toUpperCase())
    .catch(err => console.error(err.message));
}

// Con async/await
async function obtenerTitulo(id) {
  try {
    const res  = await fetch(`/posts/${id}`);
    const post = await res.json();
    return post.title.toUpperCase();
  } catch (err) {
    console.error(err.message);
  }
}
```

---

## APIs utilizadas en los ejemplos

| API | URL | Uso |
|---|---|---|
| API Colombia | `https://api-colombia.com/api/v1/Department` | Ejemplo de Promesas |
| Platzi Fake API | `https://api.escuelajs.co/api/v1/` | Usuarios y productos |
| Excuser API | `https://excuser-three.vercel.app/v1/excuse/developers/` | Manejo de errores |
| JSONPlaceholder | `https://jsonplaceholder.typicode.com/` | Usuarios y posts |
| GitHub API | `https://api.github.com/users/` | Ejecución paralela |

---

## Conceptos clave

- **Event Loop:** mecanismo que permite a JavaScript ejecutar código asíncrono siendo single-threaded.
- **Callback:** función pasada como argumento para ser invocada posteriormente.
- **Higher Order Function:** función que acepta y/o retorna otras funciones.
- **Promesa:** objeto que representa el resultado eventual (éxito o fallo) de una operación asíncrona.
- **async/await:** sintaxis que permite escribir código asíncrono con apariencia síncrona.
- **Promise combinators:** métodos estáticos (`all`, `allSettled`, `race`, `any`) para coordinar múltiples promesas.

