const readline = require('readline');

// 1. Nuestra función adaptativa (con una pequeña mejora para procesar la entrada)
function tiempoASegundos(...args) {
    let horas = 0;
    let minutos = 0;
    let segundos = 0;

    // Caso 1: Se recibió un Array (ej: [2, 30, 15])
    if (args.length === 1 && Array.isArray(args[0])) {
        const arr = args[0];
        horas = arr[0] || 0;
        minutos = arr[1] || 0;
        segundos = arr[2] || 0;
    }   
    // Caso 2: Se recibió un texto en formato "HH:MM:SS" (ej: "02:30:15")
    else if (args.length === 1 && typeof args[0] === 'string') {
        const partes = args[0].split(':');
        horas = parseInt(partes[0], 10) || 0;
        minutos = parseInt(partes[1], 10) || 0;
        segundos = parseInt(partes[2], 10) || 0;
    } 
    // Caso 3: Se recibieron los números por separado (ej: 2, 30, 15)
    else {
        horas = args[0] || 0;
        minutos = args[1] || 0;
        segundos = args[2] || 0;
    }

    return (horas * 3600) + (minutos * 60) + segundos;
}

// 2. Función para interpretar lo que el usuario escribe en la consola
function procesarEntradaConsola(entrada) {
    const texto = entrada.trim();

    // ¿Es un formato Array escrito como texto? ej: "[2, 30, 15]" o "[2,30]"
    if (texto.startsWith('[') && texto.endsWith(']')) {
        try {
            // JSON.parse convierte el texto "[2,30,15]" en un Array real de JS
            const arrayReal = JSON.parse(texto);
            return tiempoASegundos(arrayReal);
        } catch (e) {
            console.log("Error: El formato de array no es válido.");
            return null;
        }
    }

    // ¿Es formato "HH:MM:SS"? (Contiene dos puntos)
    if (texto.includes(':')) {
        return tiempoASegundos(texto);
    }

    // ¿Son números separados por comas o espacios? ej: "2, 30, 15" o "2 30 15"
    // Reemplazamos comas por espacios y dividimos el texto
    const numeros = texto.replace(/,/g, ' ').split(/\s+/).map(Number);
    
    // Validamos que al menos el primer elemento sea un número válido
    if (!isNaN(numeros[0])) {
        // Pasamos los números desestructurados (como argumentos independientes)
        return tiempoASegundos(...numeros);
    }

    console.log("Formato no reconocido.");
    return null;
}

// 3. Configuración de la interfaz de la consola
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("=== Convertidor de Tiempo a Segundos ===");
console.log("Puedes ingresar el tiempo de 3 formas:");
console.log("1. Formato texto: 02:30:15");
console.log("2. Formato array: [2, 30, 15]");
console.log("3. Números separados: 2, 30, 15 (o con espacios: 2 30 15)\n");

rl.question('Ingresa el tiempo: ', (respuesta) => {
    const resultado = procesarEntradaConsola(respuesta);
    
    if (resultado !== null) {
        console.log(`\n⏱️  El equivalente total es: ${resultado} segundos.`);
    }
    
    rl.close();
});

