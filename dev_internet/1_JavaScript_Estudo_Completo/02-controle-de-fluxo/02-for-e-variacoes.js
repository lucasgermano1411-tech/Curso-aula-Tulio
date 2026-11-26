/* ==================================================================
   02 - FOR E SUAS VARIAÇÕES
   ==================================================================
   Execute com: node 02-for-e-variacoes.js
   ================================================================== */

// ------------------------------------------------------------------
// 1. FOR CLÁSSICO
// ------------------------------------------------------------------
console.log("--- for clássico ---");
// Estrutura: for (inicialização; condição; incremento) { ... }
for (let i = 0; i < 5; i++) {
  console.log("i =", i);
}

// Contando de forma regressiva:
console.log("\n--- for regressivo ---");
for (let i = 5; i > 0; i--) {
  console.log("contagem regressiva:", i);
}

// Pulando de 2 em 2:
console.log("\n--- for com passo 2 ---");
for (let i = 0; i <= 10; i += 2) {
  console.log("par:", i);
}

// ------------------------------------------------------------------
// 2. FOR...OF (percorre valores de um array, string, etc.)
// ------------------------------------------------------------------
console.log("\n--- for...of (arrays) ---");
const frutas = ["maçã", "banana", "uva"];
for (const fruta of frutas) {
  console.log("fruta:", fruta);
}

console.log("\n--- for...of (strings) ---");
for (const letra of "JS") {
  console.log("letra:", letra);
}

// ------------------------------------------------------------------
// 3. FOR...IN (percorre as CHAVES de um objeto)
// ------------------------------------------------------------------
console.log("\n--- for...in (objetos) ---");
const pessoa = { nome: "Carlos", idade: 30, cidade: "Recife" };
for (const chave in pessoa) {
  console.log(`${chave}: ${pessoa[chave]}`);
}

// Dica: para arrays, prefira "for...of" ou métodos como forEach/map.
// "for...in" é mais indicado para objetos.

// ------------------------------------------------------------------
// 4. BREAK E CONTINUE
// ------------------------------------------------------------------
console.log("\n--- break ---");
for (let i = 0; i < 10; i++) {
  if (i === 5) {
    break; // interrompe o loop completamente
  }
  console.log("break - i:", i);
}

console.log("\n--- continue ---");
for (let i = 0; i < 10; i++) {
  if (i % 2 !== 0) {
    continue; // pula para a próxima iteração, ignorando o resto do bloco
  }
  console.log("continue - par:", i);
}

// ------------------------------------------------------------------
// 5. LOOPS ANINHADOS (loop dentro de loop)
// ------------------------------------------------------------------
console.log("\n--- loops aninhados (tabuada) ---");
for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= 3; j++) {
    console.log(`${i} x ${j} = ${i * j}`);
  }
}

// ------------------------------------------------------------------
// 6. ALTERNATIVAS COM MÉTODOS DE ARRAY (forEach)
// ------------------------------------------------------------------
console.log("\n--- forEach (alternativa moderna ao for) ---");
frutas.forEach((fruta, indice) => {
  console.log(`[${indice}] ${fruta}`);
});
