/* ==================================================================
   02 - STRINGS (TEXTOS)
   ==================================================================
   Execute com: node 02-strings.js
   ================================================================== */

// ------------------------------------------------------------------
// 1. CRIANDO STRINGS
// ------------------------------------------------------------------
console.log("--- Criando strings ---");

const aspasSimples = 'Olá';
const aspasDuplas = "Mundo";
const template = `${aspasSimples}, ${aspasDuplas}!`; // template string (crases)
console.log(template);

// Template strings permitem múltiplas linhas facilmente:
const textoMultilinha = `Linha 1
Linha 2
Linha 3`;
console.log(textoMultilinha);

// ------------------------------------------------------------------
// 2. PROPRIEDADES E ACESSO A CARACTERES
// ------------------------------------------------------------------
console.log("\n--- Acesso a caracteres ---");

const frase = "JavaScript é incrível";
console.log("tamanho:", frase.length);
console.log("primeiro caractere:", frase[0]);
console.log("caractere com charAt:", frase.charAt(4));

// ------------------------------------------------------------------
// 3. MÉTODOS DE BUSCA
// ------------------------------------------------------------------
console.log("\n--- Busca ---");

console.log("inclui 'Script'?", frase.includes("Script"));
console.log("posição de 'é':", frase.indexOf("é"));
console.log("começa com 'Java'?", frase.startsWith("Java"));
console.log("termina com 'vel'?", frase.endsWith("vel"));

// ------------------------------------------------------------------
// 4. TRANSFORMAÇÃO DE TEXTO
// ------------------------------------------------------------------
console.log("\n--- Transformações ---");

console.log("maiúsculas:", frase.toUpperCase());
console.log("minúsculas:", frase.toLowerCase());

const comEspacos = "   texto com espaços nas bordas   ";
console.log(`trim: "${comEspacos.trim()}"`);           // remove espaços dos 2 lados
console.log(`trimStart: "${comEspacos.trimStart()}"`); // remove só do início
console.log(`trimEnd: "${comEspacos.trimEnd()}"`);     // remove só do final

// ------------------------------------------------------------------
// 5. EXTRAÇÃO DE PARTES DO TEXTO
// ------------------------------------------------------------------
console.log("\n--- Extração ---");

console.log("slice(0,10):", frase.slice(0, 10));
console.log("slice(-9):", frase.slice(-9)); // índice negativo conta do final
console.log("substring(0,10):", frase.substring(0, 10));

// ------------------------------------------------------------------
// 6. SUBSTITUIÇÃO
// ------------------------------------------------------------------
console.log("\n--- Substituição ---");

console.log(frase.replace("incrível", "poderoso"));       // troca só a 1ª ocorrência
const repetido = "gato gato gato";
console.log(repetido.replace("gato", "cão"));              // só troca a primeira
console.log(repetido.replaceAll("gato", "cão"));           // troca todas

// ------------------------------------------------------------------
// 7. DIVIDIR E JUNTAR
// ------------------------------------------------------------------
console.log("\n--- split e join ---");

const csv = "maçã,banana,uva,pera";
const arrayDeFrutas = csv.split(","); // transforma string em array
console.log(arrayDeFrutas);

const juntarComTraco = arrayDeFrutas.join(" - "); // transforma array em string
console.log(juntarComTraco);

// ------------------------------------------------------------------
// 8. REPETIÇÃO E PREENCHIMENTO (padding)
// ------------------------------------------------------------------
console.log("\n--- repeat e padding ---");

console.log("ab".repeat(3)); // "ababab"

console.log("5".padStart(3, "0")); // "005" - útil para formatar números (ex: 005)
console.log("5".padEnd(3, "-"));   // "5--"

// ------------------------------------------------------------------
// 9. CONCATENAÇÃO
// ------------------------------------------------------------------
console.log("\n--- Concatenação ---");

const nome = "Ana";
const sobrenome = "Souza";

console.log(nome + " " + sobrenome);          // concatenação com +
console.log(nome.concat(" ", sobrenome));     // concatenação com método
console.log(`${nome} ${sobrenome}`);          // template string (forma recomendada)

// ------------------------------------------------------------------
// 10. STRINGS SÃO IMUTÁVEIS
// ------------------------------------------------------------------
console.log("\n--- Imutabilidade ---");

let palavra = "casa";
// palavra[0] = "C"; // ❌ isso NÃO altera a string (strings não mudam por índice)
palavra = "C" + palavra.slice(1); // forma correta de "alterar" um caractere
console.log(palavra); // "Casa"
