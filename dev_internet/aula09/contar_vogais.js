// Criamos uma função que recebe um texto
const contarVogais = (str) => {
  // Lista contendo as vogais
  const vogais = ["a", "e", "i", "o", "u"];

  // Começamos com zero vogais encontradas
  let contador = 0;

  // Percorremos cada caractere do texto em letras minúsculas
  for (let char of str.toLowerCase()) {
    // Verificamos se o caractere está na lista de vogais
    if (vogais.includes(char)) {
      // Se estiver, aumentamos o contador
      contador++;
    }
  }

  // Devolvemos a quantidade de vogais encontradas
  return contador;
};

// Testando a função
console.log(contarVogais("Ola, mundo!"));
console.log(contarVogais("JavaScript e incrivel!"));
