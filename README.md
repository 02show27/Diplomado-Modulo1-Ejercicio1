# CLI CALCULATOR v2.0

## Descripción

CLI CALCULATOR v2.0 es una aplicación de consola desarrollada en **JavaScript** utilizando **Node.js**.

El objetivo del proyecto es aplicar los conceptos fundamentales de programación vistos en la Sesión 2 del Módulo 1, incluyendo:

- Variables
- Tipos de datos
- Operadores
- Funciones
- Condicionales
- Bucles
- Modularización del código
- Entrada y salida por consola

La aplicación permite realizar operaciones matemáticas básicas y algunas funciones de una calculadora científica mediante un menú interactivo.

---

## Funcionalidades

La calculadora dispone de las siguientes operaciones:

1. ➕ Sumar
2. ➖ Restar
3. ✖ Multiplicar
4. ➗ Dividir
5. 🔺 Potencia
6. √ Raíz cuadrada
7. % Porcentaje
8. ! Factorial
9. 🚪 Salir del programa

---

## Tecnologías utilizadas

- JavaScript (ES6)
- Node.js
- Visual Studio Code
- Git Bash
- Git
- GitHub

---

## Estructura del proyecto

```text
01-sesion-2-calculadora-consola/
│
├── package.json
├── README.md
├── .gitignore
│
└── src/
    ├── calculadora.js
    ├── menu.js
    └── operaciones.js
```

---

## Instalación

Clonar el repositorio o descargar el proyecto.

Ingresar a la carpeta del proyecto.

```bash
cd 01-sesion-2-calculadora-consola
```

---

## Ejecutar la aplicación

```bash
npm start
```

---

## Menú de la aplicación

```text
================================
      CLI CALCULATOR v2.0
================================
1. Sumar
2. Restar
3. Multiplicar
4. Dividir
5. Potencia
6. Raíz cuadrada
7. Porcentaje
8. Factorial
9. Salir
================================
```

---

## Ejemplos de uso

### Suma

```text
Ingrese el primer número: 25
Ingrese el segundo número: 12

Resultado:

25 + 12 = 37
```

### Potencia

```text
Base: 5
Exponente: 3

Resultado:

5 ^ 3 = 125
```

### Raíz cuadrada

```text
Número: 81

Resultado:

√81 = 9
```

### Porcentaje

```text
Total: 800
Porcentaje: 15

Resultado:

15% de 800 = 120
```

### Factorial

```text
Número: 6

Resultado:

6! = 720
```

---

## Arquitectura del proyecto

```text
calculadora.js
       │
       ├──────────────► menu.js
       │
       └──────────────► operaciones.js
```

- **calculadora.js** controla el flujo principal del programa.
- **menu.js** muestra el menú interactivo.
- **operaciones.js** contiene todas las funciones matemáticas.

---

## Conceptos aplicados

Durante el desarrollo se utilizaron los siguientes conceptos de programación:

- Variables
- Constantes
- Funciones
- Modularización
- Operadores aritméticos
- Condicionales (`if`, `switch`)
- Bucles (`while`, `for`)
- Validación de datos
- Entrada de datos con `readline`
- Manejo de errores
- Objetos y módulos de Node.js

---

## Autor

**Jhonny Tito Castro**

**Diplomado:** Desarrollo y Programación Web Full Stack 

**Módulo 1 - Sesión 2**

---

## Licencia

Proyecto desarrollado netamente con fines académicos. 