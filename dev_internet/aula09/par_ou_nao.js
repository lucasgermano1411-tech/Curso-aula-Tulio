// função que verifica se um número é par ou ímpar
const par = (a) => {
  // verifica se o resto da divisão do número por 2 é igual a 0 retorna true se for par e false se for ímpar
  if (a % 2 === 0) {
    return true;
  } else {
    return false;
  }
};
// chama a função par e passa o número digitado pelo usuário como argumento, exibe o resultado no console
console.log("o resultado é par? :", par(process.argv[2]));
