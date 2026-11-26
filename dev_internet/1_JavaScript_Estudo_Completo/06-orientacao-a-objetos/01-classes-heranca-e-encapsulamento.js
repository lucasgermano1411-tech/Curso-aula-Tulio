/* ==================================================================
   01 - CLASSES, HERANÇA E ENCAPSULAMENTO
   ==================================================================
   Execute com: node 01-classes-heranca-e-encapsulamento.js
   ================================================================== */

// ------------------------------------------------------------------
// 1. CRIANDO UMA CLASSE BÁSICA
// ------------------------------------------------------------------
console.log("--- Classe básica ---");

class Animal {
  // O "constructor" é chamado automaticamente ao criar um objeto (new Animal(...))
  constructor(nome, idade) {
    this.nome = nome;
    this.idade = idade;
  }

  // Métodos da classe (sem a palavra "function")
  emitirSom() {
    console.log(`${this.nome} faz um som genérico.`);
  }

  descrever() {
    return `${this.nome} tem ${this.idade} anos.`;
  }
}

const animalGenerico = new Animal("Bicho", 3);
animalGenerico.emitirSom();
console.log(animalGenerico.descrever());

// ------------------------------------------------------------------
// 2. HERANÇA — uma classe "filha" herda de uma classe "pai"
// ------------------------------------------------------------------
console.log("\n--- Herança ---");

class Cachorro extends Animal {
  constructor(nome, idade, raca) {
    super(nome, idade); // chama o constructor da classe pai (Animal)
    this.raca = raca;
  }

  // Sobrescrevendo (override) o método da classe pai
  emitirSom() {
    console.log(`${this.nome} late: Au au!`);
  }

  // Método novo, exclusivo de Cachorro
  buscarBolinha() {
    console.log(`${this.nome} foi buscar a bolinha!`);
  }
}

const rex = new Cachorro("Rex", 2, "Labrador");
rex.emitirSom();          // usa a versão sobrescrita
console.log(rex.descrever()); // herdado de Animal, sem precisar reescrever
rex.buscarBolinha();

console.log("Rex é um Animal?", rex instanceof Animal);   // true
console.log("Rex é um Cachorro?", rex instanceof Cachorro); // true

// ------------------------------------------------------------------
// 3. ENCAPSULAMENTO — campos privados (#) e getters/setters
// ------------------------------------------------------------------
console.log("\n--- Encapsulamento ---");

class ContaBancaria {
  #saldo; // campo PRIVADO: só pode ser acessado de dentro da classe

  constructor(titular, saldoInicial) {
    this.titular = titular;
    this.#saldo = saldoInicial;
  }

  depositar(valor) {
    if (valor <= 0) {
      console.log("Valor de depósito inválido.");
      return;
    }
    this.#saldo += valor;
    console.log(`Depósito de R$ ${valor} realizado.`);
  }

  sacar(valor) {
    if (valor > this.#saldo) {
      console.log("Saldo insuficiente.");
      return;
    }
    this.#saldo -= valor;
    console.log(`Saque de R$ ${valor} realizado.`);
  }

  // getter: permite ler "conta.saldo" como se fosse uma propriedade comum
  get saldo() {
    return this.#saldo;
  }
}

const conta = new ContaBancaria("José", 1000);
conta.depositar(500);
conta.sacar(200);
console.log("Saldo atual:", conta.saldo);
// console.log(conta.#saldo); // ❌ erro! campo privado não pode ser acessado de fora

// ------------------------------------------------------------------
// 4. MÉTODOS E PROPRIEDADES ESTÁTICAS (pertencem à CLASSE, não à instância)
// ------------------------------------------------------------------
console.log("\n--- Static ---");

class Matematica {
  static PI = 3.14159;

  static somar(a, b) {
    return a + b;
  }
}

console.log("PI:", Matematica.PI);
console.log("soma estática:", Matematica.somar(4, 6));
// Não é preciso criar instância (new Matematica()) para usar métodos static.

// ------------------------------------------------------------------
// 5. GETTERS E SETTERS COM VALIDAÇÃO
// ------------------------------------------------------------------
console.log("\n--- Getters e Setters ---");

class Produto {
  constructor(nome, preco) {
    this.nome = nome;
    this._preco = preco; // convenção: "_" indica "uso interno" (não é privado de verdade)
  }

  get preco() {
    return `R$ ${this._preco.toFixed(2)}`;
  }

  set preco(novoValor) {
    if (novoValor < 0) {
      console.log("Preço não pode ser negativo!");
      return;
    }
    this._preco = novoValor;
  }
}

const produto = new Produto("Mouse", 89.9);
console.log(produto.preco);   // usa o getter, formata como texto
produto.preco = 99.9;         // usa o setter
console.log(produto.preco);
produto.preco = -10;          // bloqueado pela validação do setter

// ------------------------------------------------------------------
// 6. POLIMORFISMO (classes diferentes respondendo ao mesmo método)
// ------------------------------------------------------------------
console.log("\n--- Polimorfismo ---");

class Gato extends Animal {
  emitirSom() {
    console.log(`${this.nome} mia: Miau!`);
  }
}

const bichos = [new Cachorro("Bidu", 4, "Vira-lata"), new Gato("Mimi", 2)];
bichos.forEach(bicho => bicho.emitirSom());
// Cada objeto executa SUA PRÓPRIA versão de emitirSom(), mesmo sendo
// chamados da mesma forma. Isso é polimorfismo.
