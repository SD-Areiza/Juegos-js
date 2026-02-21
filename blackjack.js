const prompt = require('prompt-sync')({ sigint: true });

function sacarCarta() {
    return Math.floor(Math.random() * 10) + 1;
}

//ronda 1

let jugador1 = sacarCarta()
let maquina = sacarCarta()
console.log("Bienvenido al juego de Blackjack!")
console.log("Ronda 1:")
console.log("Jugador 1: " + jugador1)
console.log("Máquina: " + maquina)

//2da ronda

jugador1 = jugador1 + sacarCarta()
maquina = maquina + sacarCarta()
console.log("Ronda 2:")
console.log("Jugador 1: " + jugador1)
console.log("Máquina: " + maquina)

//3ra ronda
function determinarGanador(jugador1, maquina) {
    if (jugador1 > 21) {
        return "Máquina gana, Jugador 1 se pasó de 21.";
    } else if (maquina > 21) {
        return "Jugador 1 gana, Máquina se pasó de 21.";
    } else if (jugador1 > maquina) {
        return "Jugador 1 gana con " + jugador1 + " puntos.";
    } else if (maquina > jugador1) {
        return "Máquina gana con " + maquina + " puntos.";
    } else {
        return "Empate con " + jugador1 + " puntos.";
    } }

let PreguntaJugador1 = prompt("¿Desea sacar otra carta? (s/n): ").toLowerCase();
if (PreguntaJugador1 === "s") {
    jugador1 = jugador1 + sacarCarta()
    console.log("ronda 3:")
    console.log("Jugador 1 saca otra carta y ahora tiene: " + jugador1)
    console.log(determinarGanador(jugador1, maquina))
}

else if (PreguntaJugador1 === "n") {
    console.log("ronda 3:")
    console.log("Jugador 1 se planta con: " + jugador1)
    console.log(determinarGanador(jugador1, maquina))}

else {
    console.log("Opción no válida. Por favor, ingrese 's' para sí o 'n' para no.");
}