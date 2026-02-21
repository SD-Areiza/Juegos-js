const prompt = require('prompt-sync')({ sigint: true });
let jugador = prompt("Ingrese su nombre: ")
let maquina
console.log("¡Bienvenido al juego de Piedra, papel o tijeras " + jugador + "! La máquina es tu oponente. ¡Buena suerte!")
let pregunta = prompt("¿Desea jugar? (s/n): ").toLowerCase();

if (pregunta === "s") {
    const opciones = ["piedra", "papel", "tijeras"];
    maquina = opciones[Math.floor(Math.random() * opciones.length)];
    let jugadorEleccion = prompt("Elige piedra, papel o tijeras: ").toLowerCase();
    console.log("La máquina eligió: " + maquina);

    if (jugadorEleccion === maquina) {
        console.log("¡Es un empate!");
    } else if ((jugadorEleccion === "piedra" && maquina === "tijeras") ||
               (jugadorEleccion === "papel" && maquina === "piedra") ||
               (jugadorEleccion === "tijeras" && maquina === "papel")) {
        console.log("¡Felicidades, " + jugador + "! ¡Ganaste!");
    } else {
        console.log("Lo siento, " + jugador + ". ¡La máquina ganó!");
    }}