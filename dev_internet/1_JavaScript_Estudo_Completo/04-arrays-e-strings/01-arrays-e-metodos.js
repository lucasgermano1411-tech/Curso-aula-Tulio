/* ==================================================================
   01 - ARRAYS E SEUS MÉTODOS
   ==================================================================
   Execute com: node 01-arrays-e-metodos.js
   ================================================================== */

// ------------------------------------------------------------------
// 1. CRIANDO E ACESSANDO ARRAYS
// ------------------------------------------------------------------
console.log("--- Criação e acesso ---");

const numeros = [10, 20, 30, 40, 50];
console.log(numeros);// [10, 20, 30, 40, 50]
console.log("primeiro:", numeros[0]);// 10
console.log("último:", numeros[numeros.length - 1]);// 50
console.log("tamanho:", numeros.length);// 5  

// ------------------------------------------------------------------
// 2. ADICIONANDO E REMOVENDO ITENS
// ------------------------------------------------------------------
console.log("\n--- push, pop, shift, unshift ---");

const frutas = ["maçã", "banana"];
frutas.push("laranja");       // adiciona no FINAL
console.log("após push:", frutas);

frutas.pop();                 // remove do FINAL
console.log("após pop:", frutas);

frutas.unshift("morango");    // adiciona no INÍCIO
console.log("após unshift:", frutas);

frutas.shift();               // remove do INÍCIO
console.log("após shift:", frutas);

// ------------------------------------------------------------------
// 3. splice (remover/inserir em qualquer posição) e slice (copiar parte)
// ------------------------------------------------------------------
console.log("\n--- splice e slice ---");

const letras = ["a", "b", "c", "d", "e"];

// slice(inicio, fim) -> NÃO modifica o array original, retorna uma cópia
const parte = letras.slice(1, 3);
console.log("slice(1,3):", parte);        // ["b", "c"]
console.log("array original após slice:", letras);

// splice(posição, quantidadeARemover, itensParaInserir) -> MODIFICA o original
const copiaLetras = ["a", "b", "c", "d", "e"];
copiaLetras.splice(1, 2, "X", "Y", "Z");
console.log("após splice:", copiaLetras); // ["a", "X", "Y", "Z", "d", "e"]

// ------------------------------------------------------------------
// 4. forEach — executa uma função para cada item (não retorna nada)
// ------------------------------------------------------------------
console.log("\n--- forEach ---");
numeros.forEach((numero, indice) => {
  console.log(`índice ${indice}: ${numero}`);
});

// ------------------------------------------------------------------
// 5. map — cria um NOVO array transformando cada item
// ------------------------------------------------------------------
console.log("\n--- map ---");
const dobrados = numeros.map(numero => numero * 2);
console.log("original:", numeros);
console.log("dobrados:", dobrados);

// ------------------------------------------------------------------
// 6. filter — cria um NOVO array só com os itens que passam no teste
// ------------------------------------------------------------------
console.log("\n--- filter ---");
const maioresQue20 = numeros.filter(numero => numero > 20);
console.log("maiores que 20:", maioresQue20);

// ------------------------------------------------------------------
// 7. reduce — "reduz" o array a um único valor (soma, total, etc.)
// ------------------------------------------------------------------
console.log("\n--- reduce ---");
const soma = numeros.reduce((acumulador, atual) => acumulador + atual, 0);
console.log("soma total:", soma);

const maiorValor = numeros.reduce((maior, atual) => (atual > maior ? atual : maior));
console.log("maior valor:", maiorValor);

// ------------------------------------------------------------------
// 8. find e findIndex — encontrar um item específico
// ------------------------------------------------------------------
console.log("\n--- find e findIndex ---");
const encontrado = numeros.find(numero => numero > 25);
console.log("primeiro número > 25:", encontrado);

const posicao = numeros.findIndex(numero => numero > 25);
console.log("posição desse número:", posicao);

// ------------------------------------------------------------------
// 9. some e every — testes booleanos sobre o array
// ------------------------------------------------------------------
console.log("\n--- some e every ---");
console.log("algum é maior que 45?", numeros.some(n => n > 45));  // true
console.log("todos são maiores que 5?", numeros.every(n => n > 5)); // true
console.log("todos são maiores que 15?", numeros.every(n => n > 15)); // false

// ------------------------------------------------------------------
// 10. includes, indexOf e sort
// ------------------------------------------------------------------
console.log("\n--- includes, indexOf, sort ---");
console.log("inclui 30?", numeros.includes(30));
console.log("posição do 30:", numeros.indexOf(30));

const bagunçados = [5, 3, 8, 1, 9];
const crescente = [...bagunçados].sort((a, b) => a - b); // (a,b)=>a-b garante ordem numérica
const decrescente = [...bagunçados].sort((a, b) => b - a);
console.log("original:", bagunçados);
console.log("crescente:", crescente);
console.log("decrescente:", decrescente);
// Atenção: sort() sem comparador ordena como TEXTO, o que pode gerar
// resultados estranhos com números (ex: [10, 2, 1] viraria [1, 10, 2]).

// ------------------------------------------------------------------
// 11. ESPALHAMENTO (spread) E DESESTRUTURAÇÃO DE ARRAYS
// ------------------------------------------------------------------
console.log("\n--- spread e desestruturação ---");

const arrayA = [1, 2, 3];
const arrayB = [4, 5, 6];
const unidos = [...arrayA, ...arrayB]; // junta os dois arrays em um novo
console.log("arrays unidos:", unidos);

const [primeiro, segundo, ...resto] = unidos;
console.log("primeiro:", primeiro, "| segundo:", segundo, "| resto:", resto);

// ------------------------------------------------------------------
// 12. ARRAYS MULTIDIMENSIONAIS (array dentro de array)
// ------------------------------------------------------------------
console.log("\n--- Arrays multidimensionais ---");
const matriz = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];
console.log("elemento [1][2]:", matriz[1][2]); // 6

for (const linha of matriz) {
  console.log(linha.join(" | "));
}
