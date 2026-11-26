/* ==================================================================
   03 - WHILE E DO...WHILE
   ==================================================================
   Execute com: node 03-while-e-do-while.js
   ================================================================== */

// ------------------------------------------------------------------
// 1. WHILE (repete ENQUANTO a condição for verdadeira)
// ------------------------------------------------------------------
console.log("--- while ---");

let contador = 0;
while (contador < 5) {
  console.log("contador:", contador);
  contador++; // IMPORTANTE: sem isso, o loop nunca termina (loop infinito)
}

// ------------------------------------------------------------------
// 2. DO...WHILE (executa o bloco PELO MENOS UMA VEZ,
//    e só depois verifica a condição)
// ------------------------------------------------------------------
console.log("\n--- do...while ---");

let numero = 10;
do {
  console.log("Esse bloco roda ao menos uma vez. numero =", numero);
  numero++;
} while (numero < 5); // a condição é falsa, mas o bloco já rodou 1 vez antes

// Diferença na prática:
console.log("\n--- Comparando while vs do...while com condição falsa ---");

let x = 100;
while (x < 10) {
  console.log("while: isso nunca aparece, pois a condição já começa falsa");
}

let y = 100;
do {
  console.log("do...while: isso aparece 1 vez mesmo com condição falsa. y =", y);
} while (y < 10);

// ------------------------------------------------------------------
// 3. EXEMPLO PRÁTICO: validação de entrada simulada
// ------------------------------------------------------------------
console.log("\n--- Exemplo prático ---");

const senhasTentadas = ["123", "abc", "senhaCerta"];
let tentativa = 0;
let acertou = false;

while (tentativa < senhasTentadas.length && !acertou) {
  const senhaAtual = senhasTentadas[tentativa];
  console.log(`Tentando senha: "${senhaAtual}"`);

  if (senhaAtual === "senhaCerta") {
    acertou = true;
    console.log("Senha correta! Acesso liberado.");
  }

  tentativa++;
}

if (!acertou) {
  console.log("Nenhuma tentativa funcionou.");
}

// ------------------------------------------------------------------
// 4. CUIDADO COM LOOPS INFINITOS
// ------------------------------------------------------------------
// Sempre garanta que a condição do while vai, em algum momento,
// se tornar falsa. Caso contrário, o programa trava.
//
// Exemplo de loop infinito (NÃO EXECUTE sem motivo):
//
// while (true) {
//   console.log("isso nunca para sozinho!");
// }
//
// Loops "while (true)" só são seguros quando existe um "break" interno
// controlado por alguma condição dentro do bloco.

console.log("\n--- while(true) com break controlado ---");
let tentativasRestantes = 3;
while (true) {
  console.log("tentativas restantes:", tentativasRestantes);
  tentativasRestantes--;
  if (tentativasRestantes === 0) {
    console.log("Encerrando o loop com break.");
    break;
  }
}
