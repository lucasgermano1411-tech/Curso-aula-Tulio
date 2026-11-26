/* ==================================================================
   MÓDULO: matematica.cjs
   ==================================================================
   Este arquivo demonstra o sistema de módulos "CommonJS",
   que é o modelo clássico/padrão usado no Node.js.

   A extensão ".cjs" força o Node a tratar este arquivo como
   CommonJS, independentemente da configuração do projeto.
   ================================================================== */

// Cada função/variável só é "exportada" (visível para outros arquivos)
// se for explicitamente colocada em "module.exports".

function somar(a, b) {
  return a + b;
}

function subtrair(a, b) {
  return a - b;
}

const PI = 3.14159;

// Exportando várias coisas de uma vez, como um objeto:
module.exports = {
  somar,
  subtrair,
  PI,
};

// Essa é a forma tradicional (CommonJS) de modularizar código no Node.
// Para usar este módulo em outro arquivo, fazemos:
//   const matematica = require("./matematica.cjs");
//   matematica.somar(2, 3);
