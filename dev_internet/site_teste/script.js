const botao = document.getElementById("botao");
const mensagem = document.getElementById("mensagem");
const contadorTexto = document.getElementById("contador");

let contador = 0;

botao.addEventListener("click", function () {
  contador++;

  mensagem.textContent = "JavaScript está funcionando!";
  contadorTexto.textContent = "Cliques: " + contador;
});
