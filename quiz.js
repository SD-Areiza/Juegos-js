const prompt = require('prompt-sync')({ sigint: true });
let puntajefinal = 0
let jugador = String(prompt("Ingrese su nombre: "))
let pregunta = String(prompt("¿Desea jugar el quiz? (s/n): ")).toLowerCase();

if (pregunta === "s") {
    console.log("¡Bienvenido al quiz, " + jugador + "! Responde las siguientes preguntas:");
    
    console.log("a) Python");
    console.log("b) JavaScript");
    console.log("c) HTML");
    console.log("d) C++");
    let pregunta1 = String(prompt("Cuál de las Anteriores NO es un lenguaje de progrmación? ")).toLowerCase();
    if (pregunta1 === "c") {
        console.log("¡Correcto! HTML es un lenguaje de marcado, no de programación.");
        puntajefinal += 1;
    } else {
        console.log("Incorrecto. La respuesta correcta es c) HTML.");
    }

    console.log("a) Visual Studio Code");
    console.log("b) Antigravity");
    console.log("c) Notepad++");
    console.log("d) Microsoft Word");
    let pregunta2 = String(prompt("Cuál de los anteriores NO es un editor de código? ")).toLowerCase();
    if (pregunta2 === "d") {
        console.log("¡Correcto! Microsoft Word es un procesador de texto, no un editor de código.");
        puntajefinal += 1;
    } else {
        console.log("Incorrecto. La respuesta correcta es d) Microsoft Word.");
    }

    console.log("a) Windows");
    console.log("b) Linux");
    console.log("c) MacOS");
    console.log("d) Steam");
    let pregunta3 = String(prompt("Cuál de los anteriores NO es un sistema operativo? ")).toLowerCase();
    if (pregunta3 === "d") {
        console.log("¡Correcto! Steam es una plataforma de distribución de videojuegos, no un sistema operativo.");
        puntajefinal += 1;
    } else {
        console.log("Incorrecto. La respuesta correcta es d) Steam.");
    }
    console.log("¡Gracias por jugar, " + jugador + "! Tu puntaje final es: " + puntajefinal + " de 3.");
}