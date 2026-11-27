const peso = process.argv[2]; // le o peso do usuário a partir dos argumentos da linha de comando
const altura = process.argv[3]; // le a altura do usuário a partir dos argumentos da linha de comando

console.log(`Seu peso é ${peso} kg e sua altura é ${altura} m`); // exibe o peso e a altura do usuário no console
function caucularIMC(peso, altura) {
  // função que calcula o IMC a partir do peso e altura
  const imc = peso / (altura * altura);
  return imc;
}
const imc = caucularIMC(peso, altura); // chama a função caucularIMC e armazena o resultado na variável imc
if (imc < 18.5) {
  console.log(`Seu IMC é ${Math.round(imc)} e voce esta abaixo do peso ideal`); // exibe o resultado do IMC e a classificação do peso do usuário no console
} else if (imc >= 18.5 && imc < 25) {
  console.log(`Seu IMC é ${Math.round(imc)} e voce esta com o peso ideal`);
} else if (imc >= 25 && imc < 30) {
  console.log(`Seu IMC é ${Math.round(imc)} e voce esta acima do peso ideal`);
} else if (imc >= 30) {
  console.log(`Seu IMC é ${Math.round(imc)} e voce esta obeso`);
}
