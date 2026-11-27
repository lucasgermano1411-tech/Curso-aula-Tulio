for (let i = 1; i <= 10; i++) {
  // Loop externo para percorrer os números de 1 a 10 so termina apoz o loop do interno terminar
  console.log(`Tabuada do ${i}:`);
  for (let j = 1; j <= 10; j++) {
    // Loop interno para percorrer os multiplicadores de 1 a 10
    console.log(`${i} x ${j} = ${i * j}`); // Exibe o resultado da multiplicação
  }
  console.log(""); // Adiciona uma linha em branco entre as tabuadas
}
