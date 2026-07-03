/* =========================================================
   OPERACIONES MATEMÁTICAS
   CLI CALCULATOR v2.0
========================================================= */

// =========================================================
// SUMA
// =========================================================

function sumar(numero1, numero2) {
    return numero1 + numero2;
}

// =========================================================
// RESTA
// =========================================================

function restar(numero1, numero2) {
    return numero1 - numero2;
}

// =========================================================
// MULTIPLICACIÓN
// =========================================================

function multiplicar(numero1, numero2) {
    return numero1 * numero2;
}

// =========================================================
// DIVISIÓN
// =========================================================

function dividir(numero1, numero2) {

    if (numero2 === 0) {
        return "🚨 Error: No se puede dividir entre cero.";
    }

    return numero1 / numero2;
}

// =========================================================
// POTENCIA
// =========================================================

function potencia(base, exponente) {
    return Math.pow(base, exponente);
}

// =========================================================
// RAÍZ CUADRADA
// =========================================================

function raizCuadrada(numero) {

    if (numero < 0) {
        return "🚨 Error: No existe raíz cuadrada de un número negativo.";
    }

    return Math.sqrt(numero);
}

// =========================================================
// PORCENTAJE
// =========================================================

function porcentaje(total, porcentajeValor) {
    return (total * porcentajeValor) / 100;
}

// =========================================================
// FACTORIAL
// =========================================================

function factorial(numero) {

    if (numero < 0) {
        return "🚨 Error: No existe factorial para números negativos.";
    }

    if (!Number.isInteger(numero)) {
        return "🚨 Error: El factorial solo acepta números enteros.";
    }

    let resultado = 1;

    for (let i = 1; i <= numero; i++) {
        resultado *= i;
    }

    return resultado;
}

// =========================================================
// EXPORTAR FUNCIONES
// =========================================================

module.exports = {
    sumar,
    restar,
    multiplicar,
    dividir,
    potencia,
    raizCuadrada,
    porcentaje,
    factorial
};