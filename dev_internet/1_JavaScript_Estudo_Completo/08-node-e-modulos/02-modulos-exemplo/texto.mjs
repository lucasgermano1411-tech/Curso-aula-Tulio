/* ==================================================================
   MÓDULO: texto.mjs
   ==================================================================
   Este arquivo demonstra o sistema de módulos "ES Modules" (ESM),
   que é o padrão moderno do JavaScript (o mesmo usado no navegador).

   A extensão ".mjs" força o Node a tratar este arquivo como ES Module.
   ================================================================== */

// "export" é usado na frente de cada coisa que queremos disponibilizar:

export function paraMaiusculas(texto) {
  return texto.toUpperCase();
}

export function inverter(texto) {
  return texto.split("").reverse().join("");
}

// "export default" permite exportar UM valor principal do módulo
// (cada arquivo só pode ter um "export default"):
export default function saudacao(nome) {
  return `Olá, ${nome}! Bem-vindo(a).`;
}

// Para usar este módulo em outro arquivo .mjs, fazemos:
//   import saudacao, { paraMaiusculas, inverter } from "./texto.mjs";
