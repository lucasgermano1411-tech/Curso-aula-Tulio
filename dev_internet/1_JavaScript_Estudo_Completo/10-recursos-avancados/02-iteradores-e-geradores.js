/* ==================================================================
   02 - ITERADORES E GERADORES
   ==================================================================
   Execute com: node 02-iteradores-e-geradores.js
   ================================================================== */

// ------------------------------------------------------------------
// 1. O QUE É "ITERÁVEL"?
// ------------------------------------------------------------------
// Um objeto "iterável" é aquele que pode ser percorrido com "for...of".
// Arrays, strings, Map e Set já são iteráveis por padrão.
console.log("--- Iteráveis nativos ---");

for (const letra of "abc") {
  console.log("letra:", letra);
}

// Objetos comuns ({}) NÃO são iteráveis por padrão:
const objetoComum = { a: 1, b: 2 };
try {
  for (const item of objetoComum) {
    console.log(item);
  }
} catch (erro) {
  console.log("Erro esperado:", erro.message);
}

// ------------------------------------------------------------------
// 2. FUNÇÕES GERADORAS (function*)
// ------------------------------------------------------------------
// Uma função geradora pode "pausar" sua execução com "yield" e
// retomar depois, produzindo valores sob demanda.
console.log("\n--- Função geradora básica ---");

function* contarAte3() {
  console.log("início do gerador");
  yield 1;
  console.log("entre o 1 e o 2");
  yield 2;
  console.log("entre o 2 e o 3");
  yield 3;
  console.log("fim do gerador");
}

const gerador = contarAte3();
console.log(gerador.next()); // { value: 1, done: false }
console.log(gerador.next()); // { value: 2, done: false }
console.log(gerador.next()); // { value: 3, done: false }
console.log(gerador.next()); // { value: undefined, done: true }

// ------------------------------------------------------------------
// 3. PERCORRENDO UM GERADOR COM for...of
// ------------------------------------------------------------------
console.log("\n--- for...of em geradores ---");

function* contarAte(numeroMaximo) {
  for (let i = 1; i <= numeroMaximo; i++) {
    yield i;
  }
}

for (const numero of contarAte(5)) {
  console.log("gerado:", numero);
}

// ------------------------------------------------------------------
// 4. GERADOR "INFINITO" (muito usado para criar sequências sob demanda)
// ------------------------------------------------------------------
console.log("\n--- Gerador infinito (controlado manualmente) ---");

function* contadorInfinito() {
  let numero = 1;
  while (true) {
    yield numero;
    numero++;
  }
}

const infinito = contadorInfinito();
console.log(infinito.next().value); // 1
console.log(infinito.next().value); // 2
console.log(infinito.next().value); // 3
// Como o gerador só produz valores quando pedimos (next()), ele nunca
// trava o programa, mesmo tendo um "while (true)" por dentro.

// ------------------------------------------------------------------
// 5. CRIANDO UM OBJETO ITERÁVEL PERSONALIZADO
// ------------------------------------------------------------------
// Para um objeto virar iterável, ele precisa implementar o método
// especial Symbol.iterator, que pode ser um gerador.
console.log("\n--- Objeto iterável personalizado ---");

const faixaDeNumeros = {
  inicio: 1,
  fim: 5,

  [Symbol.iterator]: function* () {
    for (let i = this.inicio; i <= this.fim; i++) {
      yield i;
    }
  },
};

for (const numero of faixaDeNumeros) {
  console.log("da faixa:", numero);
}

// Agora o objeto também funciona com spread:
console.log("como array:", [...faixaDeNumeros]);

// ------------------------------------------------------------------
// 6. yield* — delegando para outro gerador
// ------------------------------------------------------------------
console.log("\n--- yield* (delegação) ---");

function* letrasAB() {
  yield "a";
  yield "b";
}

function* letrasCompletas() {
  yield* letrasAB(); // delega a execução para outro gerador
  yield "c";
  yield "d";
}

console.log([...letrasCompletas()]); // ["a", "b", "c", "d"]
