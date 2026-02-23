const prompt = require('prompt-sync')({ sigint: true });
let jugador = prompt("Ingrese su nombre: ")
let maquina
console.log("¡Bienvenido al juego de Piedra, papel o tijeras " + jugador + "! La máquina es tu oponente. ¡Buena suerte!")
let pregunta = prompt("¿Desea jugar? (s/n): ").toLowerCase();
switch (pregunta) {
    case "s":
        const opciones = ["piedra", "papel", "tijeras"];
        maquina = opciones[Math.floor(Math.random() * opciones.length)];
        let jugadorEleccion = prompt("Elige piedra, papel o tijeras: ").toLowerCase();
        console.log("La máquina eligió: " + maquina);
        switch (true) {
        case (jugadorEleccion === maquina):
            console.log("¡Es un empate!");
            break;
        case ((jugadorEleccion === "piedra" && maquina === "tijeras") ||
                   (jugadorEleccion === "papel" && maquina === "piedra") ||
                   (jugadorEleccion === "tijeras" && maquina === "papel")) :{
            console.log("¡Felicidades, " + jugador + "! ¡Ganaste!");
            break;
        } case ((jugadorEleccion === "piedra" && maquina === "papel") ||
                   (jugadorEleccion === "papel" && maquina === "tijeras") ||
                   (jugadorEleccion === "tijeras" && maquina === "piedra")):{
            console.log("Lo siento, " + jugador + ". ¡La máquina ganó!");
        }}
        break;
    case "n":
        console.log("¡Hasta luego, " + jugador + "! ¡Gracias por visitar el juego de Piedra, papel o tijeras!");
        break;}