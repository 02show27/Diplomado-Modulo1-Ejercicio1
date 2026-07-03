const readline = require("readline");
const { mostrarMenu } = require("./menu");
const {
    sumar,
    restar,
    multiplicar,
    dividir,
    potencia,
    raizCuadrada,
    porcentaje,
    factorial
} = require("./operaciones");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let historial = [];

function preguntar(texto) {
    return new Promise((resolve) => {
        rl.question(texto, (respuesta) => {
            resolve(respuesta);
        });
    });
}

function agregarAlHistorial(operacion, resultado) {
    const registro = `${new Date().toLocaleTimeString()} - ${operacion} = ${resultado}`;
    historial.unshift(registro);

    if (historial.length > 5) {
        historial.pop();
    }
}

function mostrarHistorial() {
    if (historial.length === 0) {
        console.log("\n📜 Historial vacío. Realiza alguna operación primero.");
        return;
    }

    console.log("\n📜 ÚLTIMAS 5 OPERACIONES:");
    console.log("-------------------------------");

    historial.forEach((item, index) => {
        console.log(`   ${index + 1}. ${item}`);
    });

    console.log("-------------------------------");
}

async function pedirNumeros() {
    const numero1 = Number(await preguntar("Ingrese el primer número: "));
    const numero2 = Number(await preguntar("Ingrese el segundo número: "));

    if (isNaN(numero1) || isNaN(numero2)) {
        console.log("\n🚨 Error: debe ingresar valores numéricos.");
        return null;
    }

    return { numero1, numero2 };
}

async function pedirUnNumero() {
    const numero = Number(await preguntar("Ingrese un número: "));

    if (isNaN(numero)) {
        console.log("\n🚨 Error: debe ingresar un número válido.");
        return null;
    }

    return numero;
}

function mostrarResultado(operacion, resultado) {
    console.log("\n--- Resultado ---");
    console.log(`${operacion} = ${resultado}`);

    agregarAlHistorial(operacion, resultado);
    mostrarHistorial();
}

async function ejecutarOperacion(opcion) {
    switch (opcion) {
        case "1": {
            const datos = await pedirNumeros();

            if (datos) {
                const resultado = sumar(datos.numero1, datos.numero2);
                mostrarResultado(`${datos.numero1} + ${datos.numero2}`, resultado);
            }

            break;
        }

        case "2": {
            const datos = await pedirNumeros();

            if (datos) {
                const resultado = restar(datos.numero1, datos.numero2);
                mostrarResultado(`${datos.numero1} - ${datos.numero2}`, resultado);
            }

            break;
        }

        case "3": {
            const datos = await pedirNumeros();

            if (datos) {
                const resultado = multiplicar(datos.numero1, datos.numero2);
                mostrarResultado(`${datos.numero1} * ${datos.numero2}`, resultado);
            }

            break;
        }

        case "4": {
            const datos = await pedirNumeros();

            if (datos) {
                const resultado = dividir(datos.numero1, datos.numero2);
                mostrarResultado(`${datos.numero1} / ${datos.numero2}`, resultado);
            }

            break;
        }

        case "5": {
            console.log("\n[Potencia]");
            const datos = await pedirNumeros();

            if (datos) {
                const resultado = potencia(datos.numero1, datos.numero2);
                mostrarResultado(`${datos.numero1} ^ ${datos.numero2}`, resultado);
            }

            break;
        }

        case "6": {
            console.log("\n[Raíz Cuadrada]");
            const numero = await pedirUnNumero();

            if (numero !== null) {
                const resultado = raizCuadrada(numero);
                mostrarResultado(`√${numero}`, resultado);
            }

            break;
        }

        case "7": {
            console.log("\n[Porcentaje]");
            const datos = await pedirNumeros();

            if (datos) {
                const resultado = porcentaje(datos.numero1, datos.numero2);
                mostrarResultado(`${datos.numero2}% de ${datos.numero1}`, resultado);
            }

            break;
        }

        case "8": {
            console.log("\n[Factorial]");
            const numero = await pedirUnNumero();

            if (numero !== null) {
                const resultado = factorial(numero);
                mostrarResultado(`${numero}!`, resultado);
            }

            break;
        }

        case "9": {
            mostrarHistorial();
            break;
        }
    }
}

async function iniciarCalculadora() {
    let salir = false;

    console.log("\n🚀 ¡Bienvenido a la Calculadora Interactiva!");

    while (!salir) {
        mostrarMenu();

        const opcion = await preguntar("📌 Elija una opción [1-10]: ");

        switch (opcion) {
            case "1":
                console.log("\n[Opción 1: Sumar]");
                await ejecutarOperacion(opcion);
                break;

            case "2":
                console.log("\n[Opción 2: Restar]");
                await ejecutarOperacion(opcion);
                break;

            case "3":
                console.log("\n[Opción 3: Multiplicar]");
                await ejecutarOperacion(opcion);
                break;

            case "4":
                console.log("\n[Opción 4: Dividir]");
                await ejecutarOperacion(opcion);
                break;

            case "5":
                console.log("\n[Opción 5: Potencia]");
                await ejecutarOperacion(opcion);
                break;

            case "6":
                console.log("\n[Opción 6: Raíz Cuadrada]");
                await ejecutarOperacion(opcion);
                break;

            case "7":
                console.log("\n[Opción 7: Porcentaje]");
                await ejecutarOperacion(opcion);
                break;

            case "8":
                console.log("\n[Opción 8: Factorial]");
                await ejecutarOperacion(opcion);
                break;

            case "9":
                console.log("\n[Opción 9: Ver historial]");
                await ejecutarOperacion(opcion);
                break;

            case "10":
                console.log("\n🖐 Gracias por utilizar CLI CALCULATOR v2.0.");
                salir = true;
                break;

            default:
                console.log("\n🚨 Opción inválida. Intente nuevamente.");
                break;
        }

        if (!salir) {
            await preguntar("\nPresione ENTER para volver al menú...");
        }
    }

    rl.close();
}

iniciarCalculadora();