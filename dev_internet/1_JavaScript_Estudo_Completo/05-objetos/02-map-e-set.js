/* ==================================================================
   02 - MAP E SET
   ==================================================================
   Execute com: node 02-map-e-set.js
   ================================================================== */

// ------------------------------------------------------------------
// 1. MAP — como um objeto, mas com chaves de QUALQUER tipo
// ------------------------------------------------------------------
console.log("--- Map ---");

const mapa = new Map();

mapa.set("nome", "Fernanda");  // chave string
mapa.set(1, "um");             // chave número
mapa.set(true, "verdadeiro");  // chave booleana

console.log(mapa.get("nome")); // "Fernanda"
console.log(mapa.get(1));      // "um"
console.log("tamanho:", mapa.size);
console.log("tem 'nome'?", mapa.has("nome"));

mapa.delete(1);
console.log("após delete, tamanho:", mapa.size);

// Criando um Map já com valores iniciais:
const estoque = new Map([
  ["maçã", 50],
  ["banana", 30],
  ["uva", 20],
]);

console.log("\n--- Percorrendo um Map ---");
for (const [produto, quantidade] of estoque) {
  console.log(`${produto}: ${quantidade} unidades`);
}

// Diferença importante entre Map e objeto comum ({}):
//   - Map mantém a ORDEM de inserção de forma garantida.
//   - Map aceita qualquer tipo de dado como chave (até objetos e funções).
//   - Map tem .size, enquanto objetos precisam de Object.keys(obj).length.

// ------------------------------------------------------------------
// 2. SET — coleção de valores ÚNICOS (sem repetição)
// ------------------------------------------------------------------
console.log("\n--- Set ---");

const numerosUnicos = new Set();
numerosUnicos.add(1);
numerosUnicos.add(2);
numerosUnicos.add(2); // ignorado, pois o 2 já existe
numerosUnicos.add(3);

console.log(numerosUnicos);       // Set(3) {1, 2, 3}
console.log("tamanho:", numerosUnicos.size);
console.log("tem o 2?", numerosUnicos.has(2));

numerosUnicos.delete(2);
console.log("após remover o 2:", numerosUnicos);

// ------------------------------------------------------------------
// 3. USO PRÁTICO: remover duplicados de um array com Set
// ------------------------------------------------------------------
console.log("\n--- Removendo duplicados de um array ---");

const comDuplicados = [1, 2, 2, 3, 4, 4, 4, 5];
const semDuplicados = [...new Set(comDuplicados)];
console.log("com duplicados:", comDuplicados);
console.log("sem duplicados:", semDuplicados);

// ------------------------------------------------------------------
// 4. PERCORRENDO UM SET
// ------------------------------------------------------------------
console.log("\n--- Percorrendo um Set ---");

const cores = new Set(["azul", "verde", "amarelo"]);
for (const cor of cores) {
  console.log("cor:", cor);
}
cores.forEach(cor => console.log("forEach - cor:", cor));

// ------------------------------------------------------------------
// 5. CONVERTENDO ENTRE MAP/SET E ARRAY/OBJETO
// ------------------------------------------------------------------
console.log("\n--- Conversões ---");

// Map -> array de pares [chave, valor]
const arrayDoMapa = [...estoque];
console.log("Map como array:", arrayDoMapa);

// Array -> Map
const mapaDeArray = new Map([["a", 1], ["b", 2]]);
console.log("Map a partir de array:", mapaDeArray);

// Objeto -> Map
const objetoComum = { x: 10, y: 20 };
const mapaDeObjeto = new Map(Object.entries(objetoComum));
console.log("Map a partir de objeto:", mapaDeObjeto);

// Map -> Objeto
const objetoDeMapa = Object.fromEntries(mapaDeObjeto);
console.log("objeto a partir de Map:", objetoDeMapa);
