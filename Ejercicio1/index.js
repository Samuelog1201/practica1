// ===== 1. Lista de palabras y variables =====
const palabras = ["javascript", "programar", "juego", "computadora", "codigo"];
let palabraActual = "";
let palabraDesordenada = "";
let aciertos = 0;
let errores = 0;

// ===== 2. Estilos =====
document.head.innerHTML += `
  <style>
    body { font-family: Arial, sans-serif; text-align: center; padding: 20px; }
    #palabra { font-size: 2em; margin: 20px; font-weight: bold; }
    input { padding: 10px; font-size: 1em; }
    button { padding: 10px 20px; font-size: 1em; margin: 5px; cursor: pointer; }
    #mensaje { margin-top: 20px; font-size: 1.2em; }
    #contadores { margin-top: 20px; font-size: 1.2em; }
  </style>
`;

// ===== 3. Estructura HTML =====
document.body.innerHTML = `
  <h1>Juego de Ordenar Palabra</h1>
  <div id="palabra"></div>
  <input type="text" id="respuesta" placeholder="Escribe la palabra..."><br>
  <button id="verificar">Verificar</button>
  <button id="nueva">Nueva palabra</button>
  <div id="mensaje"></div>
  <div id="contadores">
    ✅ Aciertos: <span id="aciertos">0</span> | ❌ Errores: <span id="errores">0</span>
  </div>
`;

// ===== 4. Referencias a elementos =====
const palabraEl = document.getElementById("palabra");
const respuestaInput = document.getElementById("respuesta");
const btnVerificar = document.getElementById("verificar");
const btnNueva = document.getElementById("nueva");
const mensajeEl = document.getElementById("mensaje");
const aciertosEl = document.getElementById("aciertos");
const erroresEl = document.getElementById("errores");

// ===== 5. Función para desordenar una palabra =====
function desordenarPalabra(palabra) {
  return palabra.split("").sort(() => Math.random() - 0.5).join("");
}

// ===== 6. Función para mostrar una nueva palabra =====
function mostrarNuevaPalabra() {
  palabraActual = palabras[Math.floor(Math.random() * palabras.length)];
  palabraDesordenada = desordenarPalabra(palabraActual);

  // Evitar que salga igual a la original
  while (palabraDesordenada === palabraActual) {
    palabraDesordenada = desordenarPalabra(palabraActual);
  }

  palabraEl.textContent = palabraDesordenada;
  respuestaInput.value = "";
  mensajeEl.textContent = "";
}

// ===== 7. Función para verificar respuesta =====
function verificarRespuesta() {
  const respuesta = respuestaInput.value.trim().toLowerCase();

  if (respuesta === palabraActual) {
    mensajeEl.textContent = "🎉 ¡Correcto!";
    aciertos++;
    aciertosEl.textContent = aciertos;
    mostrarNuevaPalabra();
  } else {
    mensajeEl.textContent = "❌ Inténtalo de nuevo";
    errores++;
    erroresEl.textContent = errores;
  }
}

// ===== 8. Eventos =====
btnVerificar.addEventListener("click", verificarRespuesta);
btnNueva.addEventListener("click", mostrarNuevaPalabra);

// ===== 9. Iniciar juego =====
mostrarNuevaPalabra();
