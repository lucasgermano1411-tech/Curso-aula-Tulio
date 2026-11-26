/* ==================================================================
   01 - TIPOS DE FUNÇÕES
   ==================================================================
   Execute com: node 01-tipos-de-funcoes.js
   ================================================================== */

// ------------------------------------------------------------------
// 1. DECLARAÇÃO DE FUNÇÃO (function declaration)
// ------------------------------------------------------------------
// Pode ser chamada ANTES de ser declarada no código (hoisting).
console.log("--- Declaração de função ---");

console.log(somar(2, 3)); // funciona mesmo chamando antes da definição

function somar(a, b) {
  return a + b;
}

// ------------------------------------------------------------------
// 2. EXPRESSÃO DE FUNÇÃO (function expression)
// ------------------------------------------------------------------
// A função é armazenada em uma variável. NÃO pode ser chamada antes
// da linha onde é definida.
console.log("\n--- Expressão de função ---");

const subtrair = function (a, b) {
  return a - b;
};
console.log(subtrair(10, 4));

// ------------------------------------------------------------------
// 3. ARROW FUNCTION (função de seta) — sintaxe moderna e mais curta
// ------------------------------------------------------------------
console.log("\n--- Arrow functions ---");

const multiplicar = (a, b) => {
  return a * b;
};
console.log(multiplicar(3, 4));

// Quando o corpo tem só um "return", pode-se escrever de forma resumida:
const dividir = (a, b) => a / b;
console.log(dividir(20, 4));

// Com um único parâmetro, os parênteses são opcionais:
const dobrar = numero => numero * 2;
console.log(dobrar(5));

// Sem parâmetros, os parênteses são obrigatórios:
const saudar = () => "Olá!";
console.log(saudar());

// ------------------------------------------------------------------
// 4. DIFERENÇA IMPORTANTE: arrow function não tem o seu próprio "this"
// ------------------------------------------------------------------
// Isso é um tópico mais avançado, mas vale conhecer cedo:
const objeto = {
  nome: "Objeto A",
  metodoNormal: function () {
    console.log("metodoNormal - this.nome:", this.nome); // funciona
  },
  metodoArrow: () => {
    console.log("metodoArrow - this.nome:", this.nome); // undefined aqui
  },
};
console.log("\n--- this em funções normais vs arrow ---");
objeto.metodoNormal();
objeto.metodoArrow();

// ------------------------------------------------------------------
// 5. FUNÇÃO ANÔNIMA COMO ARGUMENTO (muito comum em callbacks)
// ------------------------------------------------------------------
console.log("\n--- Função anônima como argumento ---");

function executarDuasVezes(funcao) {
  funcao();
  funcao();
}

executarDuasVezes(function () {
  console.log("Executando...");
});

// O mesmo exemplo, usando arrow function:
executarDuasVezes(() => console.log("Executando com arrow function..."));

// ------------------------------------------------------------------
// 6. FUNÇÃO IMEDIATAMENTE INVOCADA (IIFE)
// ------------------------------------------------------------------
// Útil para criar um escopo isolado e executar código uma única vez.
console.log("\n--- IIFE ---");

(function () {
  console.log("Essa função roda imediatamente, assim que é definida.");
})();

// ------------------------------------------------------------------
// 7. FUNÇÃO RECURSIVA (chama a si mesma)
// ------------------------------------------------------------------
console.log("\n--- Função recursiva (fatorial) ---");

function fatorial(n) {
  if (n <= 1) {
    return 1; // caso base: evita recursão infinita
  }
  return n * fatorial(n - 1);
}

console.log("fatorial(5):", fatorial(5)); // 5 * 4 * 3 * 2 * 1 = 120
