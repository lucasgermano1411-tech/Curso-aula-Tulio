/* ==================================================================
   01 - OBJETOS E DESESTRUTURAÇÃO
   ==================================================================
   Execute com: node 01-objetos-e-desestruturacao.js
   ================================================================== */

// ------------------------------------------------------------------
// 1. CRIANDO OBJETOS
// ------------------------------------------------------------------
console.log("--- Criando objetos ---");

const pessoa = {
  nome: "Lucas",
  idade: 28,
  profissao: "Desenvolvedor",
  endereco: {
    cidade: "Belo Horizonte",
    estado: "MG",
  },
  hobbies: ["ler", "programar", "jogar"],
};

console.log(pessoa);

// ------------------------------------------------------------------
// 2. ACESSANDO PROPRIEDADES
// ------------------------------------------------------------------
console.log("\n--- Acesso a propriedades ---");

console.log(pessoa.nome);               // notação de ponto (mais comum)
console.log(pessoa["idade"]);           // notação de colchetes (útil com variáveis)
console.log(pessoa.endereco.cidade);    // acessando objeto aninhado
console.log(pessoa.hobbies[1]);         // acessando item de array dentro do objeto

const propriedade = "profissao";
console.log(pessoa[propriedade]);       // colchetes permitem usar variável como chave

// ------------------------------------------------------------------
// 3. ADICIONANDO, ALTERANDO E REMOVENDO PROPRIEDADES
// ------------------------------------------------------------------
console.log("\n--- Modificando objetos ---");

pessoa.email = "lucas@email.com"; // adiciona nova propriedade
pessoa.idade = 29;                // altera valor existente
delete pessoa.profissao;          // remove a propriedade

console.log(pessoa);

// ------------------------------------------------------------------
// 4. MÉTODOS DENTRO DE OBJETOS
// ------------------------------------------------------------------
console.log("\n--- Métodos em objetos ---");

const calculadora = {
  valorA: 10,
  valorB: 5,
  somar() {              // forma resumida de escrever um método
    return this.valorA + this.valorB;
  },
  subtrair: function () { // forma tradicional, equivalente
    return this.valorA - this.valorB;
  },
};

console.log("soma:", calculadora.somar());
console.log("subtração:", calculadora.subtrair());

// ------------------------------------------------------------------
// 5. VERIFICANDO PROPRIEDADES E PERCORRENDO OBJETOS
// ------------------------------------------------------------------
console.log("\n--- Verificação e iteração ---");

console.log("tem 'nome'?", "nome" in pessoa);
console.log("tem 'sobrenome'?", pessoa.hasOwnProperty("sobrenome"));

console.log("chaves:", Object.keys(pessoa));
console.log("valores:", Object.values(pessoa));
console.log("entradas:", Object.entries(pessoa));

for (const [chave, valor] of Object.entries(pessoa)) {
  console.log(`${chave} =>`, valor);
}

// ------------------------------------------------------------------
// 6. DESESTRUTURAÇÃO DE OBJETOS
// ------------------------------------------------------------------
console.log("\n--- Desestruturação ---");

const produto = { nome: "Teclado", preco: 150, estoque: 20 };

// Em vez de:
// const nomeProduto = produto.nome;
// const precoProduto = produto.preco;

// Fazemos assim:
const { nome: nomeProduto, preco: precoProduto } = produto;
console.log(nomeProduto, precoProduto);

// Se o nome da variável for igual ao da propriedade, pode simplificar:
const { estoque } = produto;
console.log("estoque:", estoque);

// Valor padrão caso a propriedade não exista:
const { desconto = 0 } = produto;
console.log("desconto:", desconto);

// Desestruturação em parâmetros de função (muito comum na prática):
function exibirProduto({ nome, preco }) {
  console.log(`Produto: ${nome} - R$ ${preco}`);
}
exibirProduto(produto);

// ------------------------------------------------------------------
// 7. SPREAD EM OBJETOS (copiar e combinar objetos)
// ------------------------------------------------------------------
console.log("\n--- Spread em objetos ---");

const dadosBasicos = { nome: "Maria", idade: 25 };
const dadosCompletos = { ...dadosBasicos, profissao: "Designer" };
console.log(dadosCompletos);

// Spread também é usado para criar uma CÓPIA (evitando alterar o original):
const copiaProduto = { ...produto, preco: 200 }; // sobrescreve só o "preco"
console.log("produto original:", produto);
console.log("cópia alterada:", copiaProduto);

// ------------------------------------------------------------------
// 8. OBJECT.FREEZE (tornar um objeto imutável)
// ------------------------------------------------------------------
console.log("\n--- Object.freeze ---");

const configuracao = Object.freeze({ tema: "escuro", idioma: "pt-BR" });
configuracao.tema = "claro"; // essa tentativa é ignorada silenciosamente
console.log(configuracao.tema); // continua "escuro"

// ------------------------------------------------------------------
// 9. SHORTHAND (forma resumida de criar objetos)
// ------------------------------------------------------------------
console.log("\n--- Shorthand ---");

const cidade = "Salvador";
const populacao = 2900000;

// Em vez de { cidade: cidade, populacao: populacao }:
const dadosCidade = { cidade, populacao };
console.log(dadosCidade);
