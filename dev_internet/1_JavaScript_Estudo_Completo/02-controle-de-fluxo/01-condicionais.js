/* ==================================================================
   01 - ESTRUTURAS CONDICIONAIS
   ==================================================================
   Execute com: node 01-condicionais.js
   ================================================================== */

// ------------------------------------------------------------------
// 1. if / else if / else
// ------------------------------------------------------------------
console.log("--- if / else if / else ---");

const nota = 8;

if (nota >= 9) {
  console.log("Conceito A");
} else if (nota >= 7) {
  console.log("Conceito B");
} else if (nota >= 5) {
  console.log("Conceito C");
} else {
  console.log("Reprovado");
}

// ------------------------------------------------------------------
// 2. Condições compostas
// ------------------------------------------------------------------
console.log("\n--- Condições compostas ---");

const idade = 17;
const temAutorizacao = true;

if (idade >= 18 || (idade >= 16 && temAutorizacao)) {
  console.log("Pode entrar no evento");
} else {
  console.log("Não pode entrar no evento");
}

// ------------------------------------------------------------------
// 3. switch / case
// ------------------------------------------------------------------
console.log("\n--- switch / case ---");

const diaDaSemana = 3;
let nomeDoDia;

switch (diaDaSemana) {
  case 1:
    nomeDoDia = "Domingo";
    break;
  case 2:
    nomeDoDia = "Segunda-feira";
    break;
  case 3:
    nomeDoDia = "Terça-feira";
    break;
  case 4:
    nomeDoDia = "Quarta-feira";
    break;
  case 5:
    nomeDoDia = "Quinta-feira";
    break;
  case 6:
    nomeDoDia = "Sexta-feira";
    break;
  case 7:
    nomeDoDia = "Sábado";
    break;
  default:
    nomeDoDia = "Dia inválido";
}

console.log("Dia da semana:", nomeDoDia);

// ATENÇÃO: o "break" é essencial! Sem ele, o código continua
// executando os próximos "case" mesmo que não combinem (fall-through).

// Exemplo de "fall-through" intencional (vários cases com a mesma ação):
console.log("\n--- Fall-through intencional ---");
const mes = 12;
let estacao;

switch (mes) {
  case 12:
  case 1:
  case 2:
    estacao = "Verão";
    break;
  case 3:
  case 4:
  case 5:
    estacao = "Outono";
    break;
  case 6:
  case 7:
  case 8:
    estacao = "Inverno";
    break;
  case 9:
  case 10:
  case 11:
    estacao = "Primavera";
    break;
  default:
    estacao = "Mês inválido";
}
console.log("Estação do mês", mes, ":", estacao);

// ------------------------------------------------------------------
// 4. Operador ternário como alternativa curta ao if/else
// ------------------------------------------------------------------
console.log("\n--- Ternário ---");
const numero = 10;
const paridade = numero % 2 === 0 ? "par" : "ímpar";
console.log(`${numero} é ${paridade}`);

// ------------------------------------------------------------------
// 5. Truthy e Falsy em condições
// ------------------------------------------------------------------
console.log("\n--- Truthy / Falsy ---");
// Valores "falsy" (tratados como falso em condições):
// false, 0, "", null, undefined, NaN
// Todo o resto é "truthy" (tratado como verdadeiro).

const lista = [];
if (lista) {
  console.log("Array vazio ainda é truthy!"); // isso será exibido
}

const textoVazio = "";
if (!textoVazio) {
  console.log("String vazia é falsy");
}
