/* ==================================================================
   01 - ARGUMENTOS DO TERMINAL (process.argv)
   ==================================================================
   Execute com:
       node 01-argumentos-do-terminal.js
       node 01-argumentos-do-terminal.js João 25
   ================================================================== */

// ------------------------------------------------------------------
// 1. O QUE É "process"
// ------------------------------------------------------------------
// "process" é um objeto global do Node.js (não existe no navegador)
// que representa o processo atual em execução. Ele dá acesso a
// informações do ambiente, argumentos, variáveis, etc.

console.log("--- process.argv ---");
console.log(process.argv);

// process.argv é um array assim:
// [0] -> caminho do executável do node
// [1] -> caminho do arquivo .js que está rodando
// [2] em diante -> argumentos que VOCÊ passou no terminal

const argumentosDoUsuario = process.argv.slice(2);
console.log("\nArgumentos passados pelo usuário:", argumentosDoUsuario);

// ------------------------------------------------------------------
// 2. EXEMPLO PRÁTICO: usando os argumentos
// ------------------------------------------------------------------
console.log("\n--- Exemplo prático ---");

const [nome, idade] = argumentosDoUsuario;

if (nome && idade) {
  console.log(`Olá, ${nome}! Você tem ${idade} anos.`);
} else {
  console.log("Dica: rode assim para ver o exemplo completo:");
  console.log("  node 01-argumentos-do-terminal.js João 25");
}

// ------------------------------------------------------------------
// 3. OUTRAS INFORMAÇÕES ÚTEIS DO "process"
// ------------------------------------------------------------------
console.log("\n--- Outras informações do process ---");

console.log("Versão do Node.js:", process.version);
console.log("Sistema operacional:", process.platform);
console.log("Diretório atual:", process.cwd());

// ------------------------------------------------------------------
// 4. VARIÁVEIS DE AMBIENTE (process.env)
// ------------------------------------------------------------------
console.log("\n--- Variáveis de ambiente ---");
// process.env dá acesso às variáveis de ambiente do sistema.
// Muito usado para guardar configurações sensíveis (senhas, chaves de API)
// fora do código-fonte.

console.log("Exemplo (HOME ou USERPROFILE):", process.env.HOME || process.env.USERPROFILE);

// ------------------------------------------------------------------
// 5. ENCERRANDO O PROCESSO MANUALMENTE
// ------------------------------------------------------------------
// process.exit(0) encerra o programa com sucesso.
// process.exit(1) encerra o programa indicando que houve um erro.
// (não vamos executar aqui para não interromper o arquivo)

console.log("\nFim do script. (process.exit() poderia ser chamado aqui)");
