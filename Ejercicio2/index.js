// ===== 1. Variables de datos =====
const palabras = ["javascript", "programar", "juego", "computadora", "codigo"];
let palabraActual = "";
let palabraOculta = [];
let intentosFallidos = 0;
let errores = [];

// ===== 2. Estilos con innerHTML =====
document.head.innerHTML += `
  <style>
    body {
      font-family: Arial, sans-serif;
      background-color: #1E1E1E;
      color: white;
      text-align: center;
      padding: 20px;
    }
    h1 {
      color: #D0355C;
    }
    #palabra {
      font-size: 2em;
      letter-spacing: 10px;
      margin: 20px 0;
      color: #E55176;
    }
    input {
      padding: 10px;
      font-size: 1em;
      text-align: center;
      width: 50px;
    }
    button {
      background-color: #D0355C;
      color: white;
      border: none;
      padding: 10px 15px;
      margin: 5px;
      cursor: pointer;
      font-size: 1em;
    }
    button:hover {
      background-color: #E55176;
    }
    #intentos, #errores {
      margin-top: 15px;
      color: #939292;
    }
  </style>
`;

// ===== 3. Estructura HTML con innerHTML =====
document.body.innerHTML = `
  <h1>Encuentra la Palabra Oculta</h1>
  
  <div id="palabra"></div>
  
  <input type="text" id="letra" maxlength="1" placeholder="Letra">
  <br><br>
  <button id="verificar">Verificar</button>
  <button id="random">Random</button>
  
  <div id="intentos">Tries: 0 / 6</div>
  <div id="errores">Mistakes: </div>
`;

// ===== 4. Referencias al DOM =====
const palabraEl = document.getElementById("palabra");
const letraInputEl = document.getElementById("letra");
const btnVerificarEl = document.getElementById("verificar");
const btnRandomEl = document.getElementById("random");
const intentosEl = document.getElementById("intentos");
const erroresEl = document.getElementById("errores");

// ===== 5. Función para iniciar el juego =====
function iniciarJuego() {
  intentosFallidos = 0;
  errores = [];
  palabraActual = palabras[Math.floor(Math.random() * palabras.length)];
  palabraOculta = Array(palabraActual.length).fill("_");
  
  palabraEl.textContent = palabraOculta.join(" ");
  intentosEl.textContent = `Tries: ${intentosFallidos} / 6`;
  erroresEl.textContent = `Mistakes: ${errores.join(", ")}`;
  letraInputEl.value = "";
}

// ===== 6. Función para verificar letra =====
function verificarLetra() {
  let letra = letraInputEl.value.toLowerCase();

  // Validar que sea una letra
  if (letra.length !== 1 || !/[a-záéíóúüñ]/.test(letra)) {
    alert("Por favor ingresa una sola letra válida");
    return;
  }

  // Si la letra está en la palabra
  if (palabraActual.includes(letra)) {
    for (let i = 0; i < palabraActual.length; i++) {
      if (palabraActual[i] === letra) {
        palabraOculta[i] = letra;
      }
    }
  } 
  // Si la letra es incorrecta
  else {
    if (!errores.includes(letra)) { // Evitar repetir errores
      intentosFallidos++;
      errores.push(letra);
    }
  }

  // Actualizar pantalla
  palabraEl.textContent = palabraOculta.join(" ");
  intentosEl.textContent = `Tries: ${intentosFallidos} / 6`;
  erroresEl.textContent = `Mistakes: ${errores.join(", ")}`;
  letraInputEl.value = "";

  // Verificar si ganó
  if (!palabraOculta.includes("_")) {
    alert("🎉 ¡Ganaste!");
    iniciarJuego();
  }

  // Verificar si perdió
  if (intentosFallidos >= 6) {
    alert(`💀 Game Over. La palabra era: ${palabraActual}`);
    iniciarJuego();
  }
}

// ===== 7. Eventos =====
btnVerificarEl.addEventListener("click", verificarLetra);
btnRandomEl.addEventListener("click", iniciarJuego);

// ===== 8. Iniciar juego al cargar =====
iniciarJuego();
