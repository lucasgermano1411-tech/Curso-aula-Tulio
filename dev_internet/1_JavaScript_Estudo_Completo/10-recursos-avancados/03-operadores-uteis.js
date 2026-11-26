/* ==================================================================
   03 - OPERADORES E RECURSOS MODERNOS ÚTEIS
   ==================================================================
   Execute com: node 03-operadores-uteis.js
   ================================================================== */

// ------------------------------------------------------------------
// 1. SPREAD (...) — "espalhar" elementos
// ------------------------------------------------------------------
console.log("--- Spread ---");

// Em arrays:
const numerosA = [1, 2, 3];
const numerosB = [4, 5, 6];
console.log([...numerosA, ...numerosB]); // [1,2,3,4,5,6]
console.log(Math.max(...numerosA));      // passa itens do array como argumentos

// Em objetos:
const base = { a: 1, b: 2 };
const estendido = { ...base, c: 3 };
console.log(estendido);

// Copiando (evitando alterar o original):
const original = [1, 2, 3];
const copia = [...original];
copia.push(4);
console.log("original:", original, "| cópia:", copia);

// ------------------------------------------------------------------
// 2. REST (...) — "juntar" elementos restantes
// ------------------------------------------------------------------
console.log("\n--- Rest ---");

const [primeiro, ...restantes] = [10, 20, 30, 40];
console.log("primeiro:", primeiro, "| restantes:", restantes);

function exemploRest(a, b, ...outros) {
  console.log("a:", a, "| b:", b, "| outros:", outros);
}
exemploRest(1, 2, 3, 4, 5);

// ------------------------------------------------------------------
// 3. OPTIONAL CHAINING (?.) — acessar propriedades com segurança
// ------------------------------------------------------------------
console.log("\n--- Optional chaining ---");

const usuario = {
  nome: "Carla",
  endereco: { cidade: "Curitiba" },
};

console.log(usuario?.endereco?.cidade);    // "Curitiba"
console.log(usuario?.contato?.telefone);   // undefined, sem gerar erro

// Funciona também com chamadas de função:
const objetoSemMetodo = {};
console.log(objetoSemMetodo.metodoQueNaoExiste?.()); // undefined, sem quebrar

// ------------------------------------------------------------------
// 4. NULLISH COALESCING (??) — valor padrão só para null/undefined
// ------------------------------------------------------------------
console.log("\n--- Nullish coalescing ---");

function configurarVolume(valor) {
  const volumeFinal = valor ?? 50; // só usa 50 se "valor" for null/undefined
  console.log("volume configurado:", volumeFinal);
}
configurarVolume(0);         // 0 (não é substituído, diferente de usar ||)
configurarVolume(undefined); // 50
configurarVolume(null);      // 50

// ------------------------------------------------------------------
// 5. DESESTRUTURAÇÃO COM RENOMEAÇÃO E VALORES PADRÃO
// ------------------------------------------------------------------
console.log("\n--- Desestruturação avançada ---");

const config = { tema: "escuro" };
const { tema: temaEscolhido = "claro", idioma = "pt-BR" } = config;
console.log("tema:", temaEscolhido, "| idioma:", idioma);

// Desestruturação aninhada:
const resposta = {
  dados: { usuario: { nome: "Davi" } },
};
const { dados: { usuario: { nome } } } = resposta;
console.log("nome extraído:", nome);

// ------------------------------------------------------------------
// 6. OPERADOR DE ATRIBUIÇÃO LÓGICA (??=, ||=, &&=)
// ------------------------------------------------------------------
console.log("\n--- Atribuição lógica ---");

let configuracao = { som: undefined };
configuracao.som ??= true; // só atribui se for null/undefined
console.log("som:", configuracao.som);

let visitas = 0;
visitas ||= 1; // atribui se o valor atual for "falsy" (0, "", null...)
console.log("visitas:", visitas);

let autenticado = true;
autenticado &&= false; // só atribui se o valor atual for "truthy"
console.log("autenticado:", autenticado);

// ------------------------------------------------------------------
// 7. Array.from E Object.fromEntries
// ------------------------------------------------------------------
console.log("\n--- Array.from e Object.fromEntries ---");

// Criando um array de 5 posições com valores calculados:
const quadrados = Array.from({ length: 5 }, (_, indice) => indice * indice);
console.log("quadrados:", quadrados);

// Convertendo pares [chave, valor] em objeto:
const pares = [["nome", "Elisa"], ["idade", 22]];
console.log(Object.fromEntries(pares));

// ------------------------------------------------------------------
// 8. STRUCTUREDCLONE — cópia profunda nativa (Node 17+ / navegadores modernos)
// ------------------------------------------------------------------
console.log("\n--- structuredClone ---");

const objetoOriginal = { nome: "Fábio", endereco: { cidade: "Natal" } };
const clone = structuredClone(objetoOriginal);
clone.endereco.cidade = "Fortaleza";

console.log("original:", objetoOriginal.endereco.cidade); // não muda
console.log("clone:", clone.endereco.cidade);              // mudou só o clone
