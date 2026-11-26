/* ==================================================================
   02 - PARÂMETROS, RETORNO E ESCOPO
   ==================================================================
   Execute com: node 02-parametros-retorno-e-escopo.js
   ================================================================== */

// ------------------------------------------------------------------
// 1. PARÂMETROS PADRÃO (valores default)
// ------------------------------------------------------------------
console.log("--- Parâmetros padrão ---");

function saudacao(nome = "visitante") {
  return `Olá, ${nome}!`;
}

console.log(saudacao("Pedro")); // usa o valor informado
console.log(saudacao());       // usa o valor padrão "visitante"

// ------------------------------------------------------------------
// 2. REST PARAMETERS (receber uma quantidade indefinida de argumentos)
// ------------------------------------------------------------------
console.log("\n--- Rest parameters ---");

function somarTodos(...numeros) {
  // "numeros" vira um array com todos os argumentos passados
  return numeros.reduce((total, atual) => total + atual, 0);
}

console.log(somarTodos(1, 2, 3));       // 6
console.log(somarTodos(1, 2, 3, 4, 5)); // 15

// ------------------------------------------------------------------
// 3. RETORNO DE FUNÇÕES
// ------------------------------------------------------------------
console.log("\n--- Retorno ---");

function verificarIdade(idade) {
  if (idade < 0) {
    return "Idade inválida"; // o "return" encerra a função imediatamente
  }
  if (idade < 18) {
    return "Menor de idade";
  }
  return "Maior de idade";
}

console.log(verificarIdade(-5));
console.log(verificarIdade(15));
console.log(verificarIdade(25));

// Uma função sem "return" explícito retorna "undefined":
function semRetorno() {
  console.log("Essa função não retorna nada explicitamente.");
}
console.log("retorno de semRetorno():", semRetorno());

// Retornando múltiplos valores usando um objeto:
function calcularRetangulo(largura, altura) {
  return {
    area: largura * altura,
    perimetro: 2 * (largura + altura),
  };
}
const resultado = calcularRetangulo(5, 3);
console.log("área:", resultado.area, "| perímetro:", resultado.perimetro);

// ------------------------------------------------------------------
// 4. ESCOPO DE VARIÁVEIS: global, de função e de bloco
// ------------------------------------------------------------------
console.log("\n--- Escopo ---");

const variavelGlobal = "Eu sou global";

function mostrarEscopo() {
  const variavelLocal = "Eu sou local à função";
  console.log(variavelGlobal); // ✅ acessível, pois é global
  console.log(variavelLocal);  // ✅ acessível, está no mesmo escopo
}
mostrarEscopo();
// console.log(variavelLocal); // ❌ erro! variavelLocal não existe aqui fora

// Escopo de bloco (let/const respeitam chaves {}, var não respeita):
if (true) {
  let presoNoBloco = "só existo dentro deste if";
  var escapaDoBloco = "existo fora do if também (comportamento de var)";
  console.log(presoNoBloco);
}
// console.log(presoNoBloco); // ❌ erro! "let" não escapa do bloco
console.log(escapaDoBloco);   // ✅ funciona, só por isso "var" é desencorajado

// ------------------------------------------------------------------
// 5. CLOSURES (função que "lembra" do escopo onde foi criada)
// ------------------------------------------------------------------
console.log("\n--- Closures ---");

function criarContador() {
  let contagem = 0; // essa variável fica "presa" dentro da closure

  return function () {
    contagem++;
    return contagem;
  };
}

const contador1 = criarContador();
console.log(contador1()); // 1
console.log(contador1()); // 2
console.log(contador1()); // 3

const contador2 = criarContador(); // cria um novo contador, independente
console.log(contador2()); // 1 (não é afetado pelo contador1)

// ------------------------------------------------------------------
// 6. FUNÇÕES COMO VALORES (first-class functions)
// ------------------------------------------------------------------
console.log("\n--- Funções como valores ---");

function aplicarOperacao(a, b, operacao) {
  return operacao(a, b);
}

const resultadoSoma = aplicarOperacao(5, 3, (x, y) => x + y);
const resultadoMultiplicacao = aplicarOperacao(5, 3, (x, y) => x * y);

console.log("soma:", resultadoSoma);
console.log("multiplicação:", resultadoMultiplicacao);
