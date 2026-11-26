/* ==================================================================
   SCRIPT.JS — JavaScript rodando no NAVEGADOR
   ==================================================================
   Este arquivo só funciona dentro do index.html (abra-o no navegador).
   Aqui temos acesso ao objeto "document" e "window", que não existem
   quando rodamos JavaScript com Node.js.
   ================================================================== */

console.log("Script carregado! Essa mensagem aparece no Console (F12).");

// ------------------------------------------------------------------
// 1. SELECIONANDO ELEMENTOS DO HTML (DOM = Document Object Model)
// ------------------------------------------------------------------

// getElementById: busca um único elemento pelo atributo "id"
const textoExemplo = document.getElementById("texto-exemplo");
const botaoAlterarTexto = document.getElementById("botao-alterar-texto");

// ------------------------------------------------------------------
// 2. EXEMPLO 1: ALTERANDO TEXTO E ESTILO COM JS
// ------------------------------------------------------------------
botaoAlterarTexto.addEventListener("click", () => {
  textoExemplo.textContent = "O texto foi alterado com sucesso! 🎉";
  textoExemplo.style.color = "#2c7be5";
  textoExemplo.style.fontWeight = "bold";
});

// ------------------------------------------------------------------
// 3. EXEMPLO 2: CONTADOR DE CLIQUES (estado + eventos)
// ------------------------------------------------------------------
const spanContador = document.getElementById("contador");
const botaoIncrementar = document.getElementById("botao-incrementar");
const botaoResetar = document.getElementById("botao-resetar");

let cliques = 0; // variável que guarda o "estado" do contador

function atualizarContadorNaTela() {
  spanContador.textContent = cliques;
}

botaoIncrementar.addEventListener("click", () => {
  cliques++;
  atualizarContadorNaTela();
});

botaoResetar.addEventListener("click", () => {
  cliques = 0;
  atualizarContadorNaTela();
});

// ------------------------------------------------------------------
// 4. EXEMPLO 3: LISTA DE TAREFAS (criando elementos dinamicamente)
// ------------------------------------------------------------------
const inputTarefa = document.getElementById("input-tarefa");
const botaoAdicionarTarefa = document.getElementById("botao-adicionar-tarefa");
const listaTarefas = document.getElementById("lista-tarefas");

function adicionarTarefa() {
  const textoDaTarefa = inputTarefa.value.trim();

  if (textoDaTarefa === "") {
    alert("Digite uma tarefa antes de adicionar!");
    return;
  }

  // Criando um novo elemento <li> dinamicamente:
  const novoItem = document.createElement("li");
  novoItem.textContent = textoDaTarefa;

  // Criando um botão de remover para cada tarefa:
  const botaoRemover = document.createElement("button");
  botaoRemover.textContent = "Remover";
  botaoRemover.style.marginLeft = "10px";
  botaoRemover.addEventListener("click", () => {
    novoItem.remove(); // remove o item da lista (e da tela)
  });

  novoItem.appendChild(botaoRemover);
  listaTarefas.appendChild(novoItem); // adiciona o <li> na <ul>

  inputTarefa.value = ""; // limpa o campo de texto
  inputTarefa.focus();
}

botaoAdicionarTarefa.addEventListener("click", adicionarTarefa);

// Permitir adicionar também pressionando "Enter" no campo de texto:
inputTarefa.addEventListener("keydown", (evento) => {
  if (evento.key === "Enter") {
    adicionarTarefa();
  }
});

// ------------------------------------------------------------------
// 5. EXEMPLO 4: EVENTO "input" EM TEMPO REAL
// ------------------------------------------------------------------
const inputCor = document.getElementById("input-cor");
const caixaCor = document.getElementById("caixa-cor");

inputCor.addEventListener("input", (evento) => {
  const corDigitada = evento.target.value;
  caixaCor.style.backgroundColor = corDigitada;
});

// ------------------------------------------------------------------
// 6. ESPERANDO O CARREGAMENTO COMPLETO DA PÁGINA
// ------------------------------------------------------------------
// "DOMContentLoaded" garante que o HTML já foi totalmente carregado
// antes de tentar manipular elementos (boa prática, mesmo colocando
// o <script> no final do <body>).
document.addEventListener("DOMContentLoaded", () => {
  console.log("A página terminou de carregar! DOM pronto para uso.");
});

/* ------------------------------------------------------------------
   RESUMO DOS PRINCIPAIS CONCEITOS USADOS AQUI
   ------------------------------------------------------------------
   - document.getElementById()   -> seleciona um elemento pelo id
   - elemento.addEventListener() -> escuta eventos (click, input, keydown...)
   - elemento.textContent        -> lê/altera o texto de um elemento
   - elemento.style.propriedade  -> altera o CSS via JavaScript
   - document.createElement()    -> cria um novo elemento HTML
   - elemento.appendChild()      -> insere um elemento dentro de outro
   - elemento.remove()           -> remove um elemento da página
   ------------------------------------------------------------------ */
