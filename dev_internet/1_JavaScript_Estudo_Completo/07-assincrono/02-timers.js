/* ==================================================================
   02 - TIMERS: setTimeout E setInterval
   ==================================================================
   Execute com: node 02-timers.js
   ================================================================== */

// ------------------------------------------------------------------
// 1. setTimeout — executa algo UMA VEZ, depois de um tempo (em ms)
// ------------------------------------------------------------------
console.log("--- setTimeout ---");
console.log("1. Início do programa");

setTimeout(() => {
  console.log("3. Isso roda depois de 2 segundos");
}, 2000);

console.log("2. Essa linha roda ANTES do setTimeout, mesmo vindo depois no código");

// Isso acontece porque o JavaScript é "single-threaded" mas não bloqueante:
// o setTimeout agenda a execução para depois, sem travar o resto do código.

// ------------------------------------------------------------------
// 2. CANCELANDO UM setTimeout com clearTimeout
// ------------------------------------------------------------------
console.log("\n--- clearTimeout ---");

const idDoTimeout = setTimeout(() => {
  console.log("Essa mensagem NUNCA deve aparecer, pois será cancelada");
}, 3000);

clearTimeout(idDoTimeout); // cancela o timeout antes dele executar
console.log("Timeout foi cancelado com sucesso.");

// ------------------------------------------------------------------
// 3. setInterval — executa repetidamente, a cada intervalo de tempo
// ------------------------------------------------------------------
console.log("\n--- setInterval ---");

let contagem = 0;
const idDoIntervalo = setInterval(() => {
  contagem++;
  console.log("Execução do intervalo:", contagem);

  if (contagem === 3) {
    clearInterval(idDoIntervalo); // IMPORTANTE: parar o intervalo em algum momento
    console.log("Intervalo encerrado com clearInterval.");
  }
}, 1000);

// ------------------------------------------------------------------
// 4. ORDEM DE EXECUÇÃO: Event Loop (conceito importante)
// ------------------------------------------------------------------
console.log("\n--- Ordem de execução (Event Loop) ---");

console.log("A"); // síncrono: executa imediatamente

setTimeout(() => {
  console.log("B (setTimeout 0ms)"); // mesmo com 0ms, só roda depois do síncrono
}, 0);

Promise.resolve().then(() => {
  console.log("C (Promise)"); // "microtask": roda antes dos setTimeout
});

console.log("D"); // síncrono: executa imediatamente

// Ordem esperada de saída: A, D, C, B
// Resumo do Event Loop:
//   1º) Todo código síncrono roda primeiro, de cima para baixo.
//   2º) Depois rodam as "microtasks" (Promises).
//   3º) Por último rodam as "macrotasks" (setTimeout/setInterval).

// ------------------------------------------------------------------
// 5. CRIANDO UMA PAUSA (sleep/delay) USANDO Promise + setTimeout
// ------------------------------------------------------------------
console.log("\n--- Função de delay com async/await ---");

function esperar(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function exemploComDelay() {
  console.log("Começando...");
  await esperar(1500);
  console.log("1.5 segundos se passaram.");
  await esperar(1500);
  console.log("Mais 1.5 segundos se passaram. Total: 3 segundos.");
}

exemploComDelay();
