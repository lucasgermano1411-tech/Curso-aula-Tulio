//Fundamentos de JavaScript
//Exercícios:

let nome = "Lucas Germano";
let idade = 17;
let cidade = "Itabira MG";

console.log(
  `Meu nome é ${nome}, tenho ${idade} anos e moro na cidade de ${cidade}`,
);

console.log(
  `--------------------------------------------------------------------------------------`,
);

let n1 = "10";
let n2 = 5;

console.log(
  `A soma de ${n1} + ${n2} não é ${n1 + n2}, e sim ${Number(n1) + n2}`,
);

console.log(
  `--------------------------------------------------------------------------------------`,
);

let numero1 = -71;

if (numero1 > 0) {
  console.log(`O numero ${numero1} é positivo`);
} else if (numero1 == 0) {
  console.log("O numero é neutro (zero)");
} else {
  console.log(`O numero ${numero1} é negativo`);
}
console.log(
  `--------------------------------------------------------------------------------------`,
);

let nota = 10;

switch (true) {
  case nota >= 0 && nota <= 5.9:
    console.log(`Conceito F`);
    break;

  case nota >= 6 && nota <= 6.9:
    console.log(`Conceito D`);
    break;

  case nota >= 7 && nota <= 7.9:
    console.log(`Conceito C`);
    break;

  case nota >= 8 && nota <= 8.9:
    console.log(`Conceito B`);
    break;

  case nota >= 9 && nota <= 10:
    console.log(`Conceito A`);
    break;

  default:
    console.log(`[Erro!!] Nota invalida`);
}

console.log(
  `-----------------------------------------------------------------------------------`,
);

for (let i = 0; i <= 100; i++) {
  if (i % 3 == 0 && i % 5 == 0) {
    console.log(" OS numeros multiplos de 3 e 5 de 0 a 100 São \n");
    console.log(i);
  }
}
console.log(
  `--------------------------------------------------------------------------------------`,
);

let num = 2;
let contador = 1;
while (num < 1000) {
  num = num * 2;
  contador++;
}
console.log(
  `O numero 2 elevado a ${contador} é a potencia de 2 maior que 1000, sendo igual a ${num}`,
);

console.log(
  `--------------------------------------------------------------------------------------`,
);

const nota1 = [10, 20, 30, 76, 66];

function caucularMedia(nota1) {
  const soma = nota1.reduce((a, b) => a + b, 0);
  const media = soma / nota1.length;

  return media;
}
if (caucularMedia(nota1) >= 60) {
  console.log(`A media das notas  ${nota1} é: `);
  console.log(caucularMedia(nota1));
  console.log("O aluno está aprovado");
} else {
  console.log(`A media das notas  ${nota1} é: `);
  console.log(caucularMedia(nota1));
  console.log("O aluno está REPROVADO");
}
console.log(
  "------------------------------------------------------------------------------",
);

const palavra = "arara";
const ehPalindromo = (palavra) => {
  const letras = palavra.split("");
  const inverter = letras.reverse();
  const juntar = inverter.join("");

  return {
    palavraInvertida: juntar,
    palindromo: palavra === juntar,
  };
};
const resultado = ehPalindromo(palavra);
if (palavra === resultado.palavraInvertida) {
  console.log(resultado.palindromo);
  console.log(`A palavra: ${palavra} é um palindromo.`);
} else {
  console.log(resultado.palindromo);
  console.log(`A palavra: ${palavra} não é um palindromo. `);
}

console.log(
  "-----------------------------------------------------------------------",
);
