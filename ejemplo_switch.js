const prompt = require('prompt-sync')({ sigint: true });
let jugador = prompt("Ingrese su nombre: ")
let pregunta = prompt("escoja un numero del 1 al 3: ")
switch (pregunta) {
    case "1":
        console.log("Has elegido el número 1, ¡bien hecho!");
        break;
    case "2":
        console.log("Has elegido el número 2, ¡bien hecho!");
        break;
    case "3":
        console.log("Has elegido el número 3, ¡bien hecho!");
}