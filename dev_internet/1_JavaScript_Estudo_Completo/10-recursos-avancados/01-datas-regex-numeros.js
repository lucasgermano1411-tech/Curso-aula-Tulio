/* ==================================================================
   01 - DATAS, EXPRESSÕES REGULARES E NÚMEROS
   ==================================================================
   Execute com: node 01-datas-regex-numeros.js
   ================================================================== */

// ------------------------------------------------------------------
// 1. TRABALHANDO COM DATAS (objeto Date)
// ------------------------------------------------------------------
console.log("--- Date ---");

const agora = new Date();
console.log("data e hora atual:", agora);

const dataEspecifica = new Date(2026, 11, 25); // mês é de 0 a 11! (11 = dezembro)
console.log("data específica:", dataEspecifica);

console.log("ano:", agora.getFullYear());
console.log("mês (0-11):", agora.getMonth());
console.log("dia do mês:", agora.getDate());
console.log("dia da semana (0=domingo):", agora.getDay());
console.log("horas:", agora.getHours());
console.log("minutos:", agora.getMinutes());

// Formatando datas para exibição (usando Intl, recurso nativo do JS):
console.log("\n--- Formatação de datas ---");
const formatador = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "long",
  year: "numeric",
});
console.log("data formatada:", formatador.format(agora));

console.log("toLocaleDateString:", agora.toLocaleDateString("pt-BR"));
console.log("toLocaleTimeString:", agora.toLocaleTimeString("pt-BR"));

// Calculando diferença entre datas (em dias):
const dataFutura = new Date(2027, 0, 1);
const diferencaEmMs = dataFutura - agora; // subtrair datas retorna milissegundos
const diferencaEmDias = Math.ceil(diferencaEmMs / (1000 * 60 * 60 * 24));
console.log("\ndias até 01/01/2027:", diferencaEmDias);

// ------------------------------------------------------------------
// 2. EXPRESSÕES REGULARES (RegExp)
// ------------------------------------------------------------------
console.log("\n--- Expressões regulares ---");

// Testando se um texto segue um padrão (ex: validar e-mail simples)
const padraoEmail = /^[\w.-]+@[\w.-]+\.\w+$/;
console.log("email válido?", padraoEmail.test("contato@exemplo.com")); // true
console.log("email válido?", padraoEmail.test("texto_qualquer"));      // false

// Buscando padrões dentro de um texto
const frase = "Meu telefone é 11987654321 e meu CEP é 01310-100";
const padraoNumeros = /\d+/g; // \d = dígito, + = um ou mais, g = global (todas ocorrências)
console.log("números encontrados:", frase.match(padraoNumeros));

// Substituindo com regex
const textoComEspacos = "JavaScript    é    muito    usado";
const textoLimpo = textoComEspacos.replace(/\s+/g, " "); // troca múltiplos espaços por 1
console.log("texto limpo:", textoLimpo);

// Validando apenas números (ex: campo de CEP)
const padraoApenasNumeros = /^\d+$/;
console.log("'12345' é só números?", padraoApenasNumeros.test("12345"));
console.log("'123a5' é só números?", padraoApenasNumeros.test("123a5"));

// Capturando grupos (ex: separar partes de uma data DD/MM/AAAA)
const padraoData = /(\d{2})\/(\d{2})\/(\d{4})/;
const resultadoData = "25/12/2026".match(padraoData);
console.log("\ndia:", resultadoData[1], "| mês:", resultadoData[2], "| ano:", resultadoData[3]);

// ------------------------------------------------------------------
// 3. TRABALHANDO COM NÚMEROS
// ------------------------------------------------------------------
console.log("\n--- Números ---");

console.log("arredondar:", Math.round(4.7));     // 5
console.log("arredondar p/ cima:", Math.ceil(4.1)); // 5
console.log("arredondar p/ baixo:", Math.floor(4.9)); // 4
console.log("valor absoluto:", Math.abs(-10));    // 10
console.log("potência:", Math.pow(2, 10));        // 1024
console.log("raiz quadrada:", Math.sqrt(81));      // 9
console.log("maior valor:", Math.max(4, 8, 2, 15)); // 15
console.log("menor valor:", Math.min(4, 8, 2, 15)); // 2
console.log("número aleatório 0-1:", Math.random());

// Número aleatório inteiro entre min e max (inclusive):
function numeroAleatorioEntre(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
console.log("aleatório entre 1 e 10:", numeroAleatorioEntre(1, 10));

// Formatando números (casas decimais, separador de milhar):
console.log("\n--- Formatação de números ---");
const valor = 1234567.891;
console.log("toFixed(2):", valor.toFixed(2)); // "1234567.89" (string)
console.log("toLocaleString:", valor.toLocaleString("pt-BR")); // "1.234.567,891"

const formatadorMoeda = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});
console.log("como moeda:", formatadorMoeda.format(valor));

// Verificações úteis:
console.log("\n--- Verificações ---");
console.log("Number.isInteger(5):", Number.isInteger(5));
console.log("Number.isInteger(5.5):", Number.isInteger(5.5));
console.log("isNaN('texto'):", isNaN("texto"));
console.log("parseInt('42px'):", parseInt("42px")); // 42 (ignora o que não é número no final)
console.log("parseFloat('3.14 reais'):", parseFloat("3.14 reais")); // 3.14
