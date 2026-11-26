/* ==================================================================
   01 - PROMISES E ASYNC/AWAIT
   ==================================================================
   Execute com: node 01-promises-async-await.js
   ================================================================== */

// ------------------------------------------------------------------
// 1. O PROBLEMA: CÓDIGO ASSÍNCRONO COM CALLBACKS
// ------------------------------------------------------------------
console.log("--- Callback tradicional ---");

function buscarDadosComCallback(callback) {
  setTimeout(() => {
    callback("Dados recebidos (via callback)");
  }, 1000);
}

buscarDadosComCallback((resultado) => {
  console.log(resultado);
});
// Se encadearmos muitos callbacks, o código vira um "callback hell"
// (aninhamento difícil de ler). As Promises resolvem esse problema.

// ------------------------------------------------------------------
// 2. CRIANDO UMA PROMISE
// ------------------------------------------------------------------
console.log("\n--- Criando uma Promise ---");

function buscarDadosComPromise() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const sucesso = true; // simula se a operação deu certo ou não

      if (sucesso) {
        resolve("Dados recebidos (via Promise)"); // chama o ".then"
      } else {
        reject("Erro ao buscar dados"); // chama o ".catch"
      }
    }, 1000);
  });
}

buscarDadosComPromise()
  .then((resultado) => {
    console.log(resultado);
  })
  .catch((erro) => {
    console.log("Erro:", erro);
  })
  .finally(() => {
    console.log("Busca finalizada (sucesso ou erro).");
  });

// ------------------------------------------------------------------
// 3. ENCADEANDO PROMISES (.then em sequência)
// ------------------------------------------------------------------
console.log("\n--- Encadeando promises ---");

function dobrar(numero) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(numero * 2), 500);
  });
}

dobrar(5)
  .then((resultado) => {
    console.log("Primeiro dobro:", resultado); // 10
    return dobrar(resultado);
  })
  .then((resultado) => {
    console.log("Segundo dobro:", resultado); // 20
    return dobrar(resultado);
  })
  .then((resultado) => {
    console.log("Terceiro dobro:", resultado); // 40
  });

// ------------------------------------------------------------------
// 4. ASYNC/AWAIT — forma moderna de escrever código assíncrono
//    (faz o mesmo que .then, mas parece código síncrono/sequencial)
// ------------------------------------------------------------------
console.log("\n--- async/await ---");

// Toda função que usa "await" dentro precisa ser declarada como "async"
async function exemploAsyncAwait() {
  console.log("Buscando dados...");
  const resultado = await buscarDadosComPromise(); // "pausa" aqui até resolver
  console.log("Resultado:", resultado);
  console.log("Continua depois que a Promise terminou.");
}

exemploAsyncAwait();

// ------------------------------------------------------------------
// 5. TRATAMENTO DE ERRO COM TRY/CATCH EM ASYNC/AWAIT
// ------------------------------------------------------------------
console.log("\n--- try/catch com async/await ---");

function tarefaComErro() {
  return new Promise((resolve, reject) => {
    setTimeout(() => reject("Algo deu errado!"), 800);
  });
}

async function executarComTratamentoDeErro() {
  try {
    const resultado = await tarefaComErro();
    console.log(resultado); // essa linha não roda, pois a Promise rejeita
  } catch (erro) {
    console.log("Erro capturado:", erro);
  } finally {
    console.log("Bloco finally sempre executa.");
  }
}

executarComTratamentoDeErro();

// ------------------------------------------------------------------
// 6. Promise.all — executar várias Promises em PARALELO
// ------------------------------------------------------------------
console.log("\n--- Promise.all ---");

async function exemploPromiseAll() {
  const inicio = Date.now();

  const [resultado1, resultado2, resultado3] = await Promise.all([
    dobrar(1),
    dobrar(2),
    dobrar(3),
  ]);

  console.log("Resultados:", resultado1, resultado2, resultado3);
  console.log("Tempo total aproximado (ms):", Date.now() - inicio);
  // Promise.all roda tudo ao mesmo tempo, então é bem mais rápido
  // do que esperar uma Promise de cada vez.
}

exemploPromiseAll();

// ------------------------------------------------------------------
// RESUMO
// ------------------------------------------------------------------
// - Promise: objeto que representa um valor que estará disponível
//   no futuro (pode dar certo = resolve, ou errado = reject).
// - .then() / .catch() / .finally(): forma "clássica" de lidar com Promises.
// - async/await: forma moderna e mais legível de trabalhar com Promises.
// - Sempre use try/catch dentro de funções async para tratar erros.
