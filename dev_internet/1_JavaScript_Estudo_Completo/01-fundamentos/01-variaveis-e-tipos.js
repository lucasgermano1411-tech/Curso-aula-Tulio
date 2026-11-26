/* ==================================================================
   01 - VARIÁVEIS E TIPOS DE DADOS
   ==================================================================
   Execute com: node 01-variaveis-e-tipos.js
   ================================================================== */

// ------------------------------------------------------------------
// 1. DECLARAÇÃO DE VARIÁVEIS: var, let e const
// ------------------------------------------------------------------

// "let" declara uma variável que PODE ser reatribuída depois.
let idade = 25;
idade = 26; // ok, "let" permite mudar o valor
console.log("idade (let):", idade);

// "const" declara uma variável que NÃO pode ser reatribuída.
const nome = "Maria";
// nome = "Joana"; // ❌ Isso geraria erro: Assignment to constant variable.
console.log("nome (const):", nome);

// "var" é a forma antiga de declarar variáveis (antes de 2015).
// Hoje em dia evite usar "var": prefira sempre "let" ou "const".
var cidade = "São Paulo";
console.log("cidade (var - evitar usar):", cidade);

// Regra prática do dia a dia:
//   - Use "const" por padrão (a maioria dos valores não muda).
//   - Use "let" somente quando o valor realmente vai mudar depois.
//   - Praticamente nunca use "var" em código novo.

// ------------------------------------------------------------------
// 2. TIPOS PRIMITIVOS
// ------------------------------------------------------------------

const umTexto = "Olá, mundo!";        // string
const umNumero = 42;                   // number (inteiros e decimais usam o mesmo tipo)
const umDecimal = 3.14;                // number também
const umBooleano = true;               // boolean (true ou false)
const naoDefinido = undefined;         // undefined (variável declarada sem valor)
const valorNulo = null;                // null (ausência intencional de valor)
const umSimbolo = Symbol("id");        // symbol (valor único, usado como identificador)
const numeroGrande = 9007199254740993n; // bigint (números inteiros muito grandes)

console.log("\n--- Tipos primitivos ---");
console.log(typeof umTexto);     // "string"
console.log(typeof umNumero);    // "number"
console.log(typeof umBooleano);  // "boolean"
console.log(typeof naoDefinido); // "undefined"
console.log(typeof valorNulo);   // "object" (isso é uma peculiaridade histórica do JS!)
console.log(typeof umSimbolo);   // "symbol"
console.log(typeof numeroGrande);// "bigint"

// ------------------------------------------------------------------
// 3. TIPO DE REFERÊNCIA: object (inclui arrays e funções)
// ------------------------------------------------------------------

const umObjeto = { chave: "valor" };
const umArray = [1, 2, 3];
const umaFuncao = function () {};

console.log("\n--- Tipos de referência ---");
console.log(typeof umObjeto);  // "object"
console.log(typeof umArray);   // "object" (arrays são um tipo especial de objeto)
console.log(typeof umaFuncao); // "function"
console.log(Array.isArray(umArray)); // true -> forma correta de checar se é array

// ------------------------------------------------------------------
// 4. CONVERSÃO DE TIPOS (type coercion)
// ------------------------------------------------------------------

console.log("\n--- Conversão de tipos ---");
console.log("5" + 3);     // "53"  -> string + number vira concatenação
console.log("5" - 3);     // 2     -> aqui o JS converte "5" para número
console.log(Number("10"));// 10    -> conversão explícita de string para número
console.log(String(10));  // "10"  -> conversão explícita de número para string
console.log(Boolean(0));  // false -> 0, "", null, undefined, NaN são "falsy"
console.log(Boolean(1));  // true  -> qualquer outro valor é "truthy"

// ------------------------------------------------------------------
// 5. COMPARAÇÃO: == (frouxa) vs === (estrita)
// ------------------------------------------------------------------

console.log("\n--- Igualdade ---");
console.log(5 == "5");  // true  -> compara só o VALOR, convertendo tipos
console.log(5 === "5"); // false -> compara VALOR e TIPO (recomendado usar sempre)

// Regra prática: use sempre === e !== no seu código, evite == e !=.

// ------------------------------------------------------------------
// 6. TEMPLATE STRINGS (strings com variáveis dentro)
// ------------------------------------------------------------------

const produto = "Notebook";
const preco = 3500;
console.log("\n--- Template strings ---");
console.log(`O produto ${produto} custa R$ ${preco.toFixed(2)}`);
// Usa crases (`) em vez de aspas, e ${} para inserir valores dentro do texto.
