/* ==================================================================
   USANDO O MÓDULO ES MODULES (import)
   ==================================================================
   Execute com: node usando-esmodules.mjs
   ================================================================== */

import saudacao, { paraMaiusculas, inverter } from "./texto.mjs";

console.log("--- Usando import (ES Modules) ---");
console.log(saudacao("Beatriz"));              // usa o "export default"
console.log(paraMaiusculas("javascript"));     // usa export nomeado
console.log(inverter("javascript"));           // usa export nomeado

/* ------------------------------------------------------------------
   RESUMO: COMMONJS vs ES MODULES
   ------------------------------------------------------------------
   CommonJS (.cjs ou padrão em projetos sem "type":"module"):
     - Exporta com: module.exports = {...}
     - Importa com: const modulo = require("./arquivo.cjs")
     - É o sistema clássico e mais usado historicamente no Node.js.

   ES Modules (.mjs ou com "type":"module" no package.json):
     - Exporta com: export function / export default
     - Importa com: import algo from "./arquivo.mjs"
     - É o sistema moderno e padrão do JavaScript (igual no navegador).
     - Recomendado para projetos novos.
   ------------------------------------------------------------------ */
