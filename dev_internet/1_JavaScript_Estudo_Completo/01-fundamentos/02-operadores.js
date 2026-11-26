/* ==================================================================
   02 - OPERADORES
   ==================================================================
   Execute com: node 02-operadores.js
   ================================================================== */

// ------------------------------------------------------------------
// 1. OPERADORES ARITMÉTICOS
// ------------------------------------------------------------------
console.log("--- Aritméticos ---");
console.log(10 + 3);  // 13  -> soma
console.log(10 - 3);  // 7   -> subtração
console.log(10 * 3);  // 30  -> multiplicação
console.log(10 / 3);  // 3.333... -> divisão
console.log(10 % 3);  // 1   -> resto da divisão (módulo)
console.log(10 ** 2); // 100 -> exponenciação (10 elevado a 2)

let contador = 1;
contador++;           // equivale a contador = contador + 1
console.log("contador após ++:", contador);
contador--;           // equivale a contador = contador - 1
console.log("contador após --:", contador);

// ------------------------------------------------------------------
// 2. OPERADORES DE ATRIBUIÇÃO
// ------------------------------------------------------------------
console.log("\n--- Atribuição ---");
let saldo = 100;
saldo += 50; // saldo = saldo + 50
console.log("saldo += 50:", saldo);
saldo -= 30; // saldo = saldo - 30
console.log("saldo -= 30:", saldo);
saldo *= 2;  // saldo = saldo * 2
console.log("saldo *= 2:", saldo);
saldo /= 4;  // saldo = saldo / 4
console.log("saldo /= 4:", saldo);

// ------------------------------------------------------------------
// 3. OPERADORES DE COMPARAÇÃO
// ------------------------------------------------------------------
console.log("\n--- Comparação ---");
console.log(5 > 3);   // true
console.log(5 < 3);   // false
console.log(5 >= 5);  // true
console.log(5 <= 4);  // false
console.log(5 === 5); // true  -> igual em valor e tipo
console.log(5 !== "5"); // true -> diferente em tipo

// ------------------------------------------------------------------
// 4. OPERADORES LÓGICOS
// ------------------------------------------------------------------
console.log("\n--- Lógicos ---");
console.log(true && false); // false -> E (os dois precisam ser verdadeiros)
console.log(true || false); // true  -> OU (basta um ser verdadeiro)
console.log(!true);         // false -> NÃO (inverte o valor)

// Exemplo prático:
const idade = 20;
const temCarteira = true;
const podeDirigir = idade >= 18 && temCarteira;
console.log("pode dirigir:", podeDirigir);

// ------------------------------------------------------------------
// 5. OPERADOR TERNÁRIO (if/else resumido em uma linha)
// ------------------------------------------------------------------
console.log("\n--- Ternário ---");
const nota = 7;
const resultado = nota >= 6 ? "Aprovado" : "Reprovado";
console.log(`Nota ${nota}: ${resultado}`);
// Estrutura: condição ? valorSeVerdadeiro : valorSeFalso

// ------------------------------------------------------------------
// 6. OPERADOR DE COALESCÊNCIA NULA (??)
// ------------------------------------------------------------------
console.log("\n--- Nullish coalescing (??) ---");
let configuracaoUsuario = null;
let volume = configuracaoUsuario ?? 50; // usa 50 só se for null ou undefined
console.log("volume:", volume);

// Diferença importante para o operador ||:
let quantidade = 0;
console.log("quantidade || 10:", quantidade || 10); // 10 -> pois 0 é "falsy"
console.log("quantidade ?? 10:", quantidade ?? 10); // 0  -> pois 0 não é null/undefined

// ------------------------------------------------------------------
// 7. OPTIONAL CHAINING (?.)
// ------------------------------------------------------------------
console.log("\n--- Optional chaining (?.) ---");
const usuario = { nome: "Ana", endereco: null };
console.log(usuario.endereco?.rua); // undefined, sem gerar erro de "cannot read property"
// Sem o "?.", a linha acima quebraria o programa pois endereco é null.

// ------------------------------------------------------------------
// 8. PRECEDÊNCIA DE OPERADORES (ordem de execução)
// ------------------------------------------------------------------
console.log("\n--- Precedência ---");
console.log(2 + 3 * 4);   // 14 -> multiplicação acontece antes da soma
console.log((2 + 3) * 4); // 20 -> parênteses alteram a ordem de execução
