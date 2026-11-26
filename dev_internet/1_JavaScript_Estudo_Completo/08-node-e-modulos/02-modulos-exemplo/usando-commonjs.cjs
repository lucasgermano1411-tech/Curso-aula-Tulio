/* ==================================================================
   USANDO O MÓDULO COMMONJS (require)
   ==================================================================
   Execute com: node usando-commonjs.cjs
   ================================================================== */

const matematica = require("./matematica.cjs");

console.log("--- Usando require (CommonJS) ---");
console.log("Soma:", matematica.somar(10, 5));
console.log("Subtração:", matematica.subtrair(10, 5));
console.log("PI:", matematica.PI);

// Também é possível desestruturar direto no require:
const { somar, PI } = require("./matematica.cjs");
console.log("\nSoma (desestruturada):", somar(1, 1));
console.log("PI (desestruturado):", PI);
