# Exercícios Práticos

Tente resolver cada exercício sozinho, em um arquivo `.js` separado,
**antes** de olhar qualquer solução nos outros módulos. Depois, execute
com `node nome-do-arquivo.js` para conferir o resultado.

A dificuldade aumenta conforme a trilha de estudo avança. Os números
entre parênteses indicam qual pasta de conteúdo revisar caso trave.

## 🔤 Fundamentos (ref: `01-fundamentos`)

1. Declare três variáveis (`let`) com seu nome, idade e cidade, e
   exiba uma frase usando template string, ex: `"Meu nome é X, tenho Y
   anos e moro em Z."`
2. Crie uma variável com o valor `"10"` (string) e some com o número
   `5`. Depois faça a conversão correta para que o resultado seja `15`
   (número), e não `"105"`.

## 🔀 Controle de fluxo (ref: `02-controle-de-fluxo`)

3. Escreva um programa que receba um número e diga se ele é positivo,
   negativo ou zero, usando `if/else`.
4. Usando `switch`, crie um conversor de nota (0 a 10) para conceito
   (A, B, C, D, F).
5. Use um `for` para exibir todos os números de 1 a 100 que são
   múltiplos de 3 e de 5 ao mesmo tempo.
6. Use `while` para encontrar o primeiro número maior que 1000 que seja
   uma potência de 2 (2, 4, 8, 16, ...).

## 🧩 Funções (ref: `03-funcoes`)

7. Crie uma função `calcularMedia(notas)` que recebe um array de notas
   e retorna a média.
8. Crie uma função `ehPalindromo(texto)` que diga se uma palavra é a
   mesma lida de trás para frente (ex: "arara" é palíndromo).
9. Crie uma função `criarMultiplicador(fator)` que retorna outra função
   capaz de multiplicar qualquer número pelo `fator` (use closures).

## 📋 Arrays e strings (ref: `04-arrays-e-strings`)

10. Dado um array de números, use `filter` + `map` para retornar
    apenas os números pares, já dobrados.
11. Dado um array de objetos `{ nome, idade }`, use `sort` para
    ordenar por idade, do mais novo para o mais velho.
12. Escreva uma função que conte quantas vezes cada palavra aparece em
    uma frase (ex: "o gato e o cachorro e o gato").
13. Inverta uma frase palavra por palavra (ex: "Olá mundo" vira "mundo
    Olá", sem inverter as letras de cada palavra).

## 🧱 Objetos (ref: `05-objetos`)

14. Crie um objeto `carrinhoDeCompras` com um array de produtos
    (`{ nome, preco, quantidade }`) e uma função que calcule o total
    da compra.
15. Use desestruturação para extrair `nome` e `email` de um objeto
    `usuario`, com um valor padrão para `email` caso não exista.

## 🏛️ Orientação a objetos (ref: `06-orientacao-a-objetos`)

16. Crie uma classe `Veiculo` com `marca`, `modelo` e método
    `ligar()`. Crie uma classe `Carro` e uma `Moto` que herdem de
    `Veiculo`, cada uma com seu próprio `ligar()`.
17. Crie uma classe `Funcionario` com um campo privado `#salario` e
    métodos `aumentarSalario(percentual)` e `exibirSalario()`.

## ⏳ Assíncrono (ref: `07-assincrono`)

18. Crie uma função `buscarUsuario(id)` que retorna uma Promise que
    resolve após 1 segundo com um objeto de usuário fake.
19. Usando `async/await`, busque 3 "usuários" diferentes em sequência
    e depois os mesmos 3 em paralelo com `Promise.all`, comparando o
    tempo total de execução de cada abordagem.

## 🖥️ Node e módulos (ref: `08-node-e-modulos`)

20. Crie um módulo `validacoes.cjs` com funções `ehEmailValido(texto)`
    e `ehMaiorDeIdade(idade)`, e use-as em outro arquivo com `require`.

## 🌐 Navegador (ref: `09-javascript-no-navegador`)

21. No `index.html` de exemplo (ou em um novo HTML seu), crie um campo
    de texto e um botão que, ao clicar, mostre na tela quantos
    caracteres foram digitados.
22. Crie uma lista de compras onde cada item pode ser marcado como
    "comprado" (riscando o texto ao clicar nele).

## 🚀 Recursos avançados (ref: `10-recursos-avancados`)

23. Use uma expressão regular para validar se uma string é um CEP no
    formato `00000-000`.
24. Crie um gerador `function* idsUnicos()` que produza IDs sequenciais
    (1, 2, 3, ...) sempre que for chamado, mesmo após várias chamadas
    separadas em partes diferentes do código.

---

💡 **Dica final:** depois de resolver, tente melhorar sua solução —
existe uma forma mais curta usando `map`/`filter`/`reduce`? Dá para
usar desestruturação ou spread para deixar o código mais limpo?
