const produtos = [
  { nome: "Memoria RAM", preco: 450, categoria: "Hardware" },
  { nome: "SSD sata 1000gb", preco: 850, categoria: "Hardware" },
  { nome: "SSD NVME 500gb", preco: 650, categoria: "Hardware" },
  { nome: "Xbox 360", preco: 850, categoria: "Games" },
  { nome: "Xbox One", preco: 1250, categoria: "Games" },
  { nome: "Xbox Series X", preco: 4500, categoria: "Games" },
];
console.log(produtos);
const nomeProdutos = produtos.map((produto) => produto.nome);
console.log(nomeProdutos);

const filtrarCategoria = produtos.filter(
  (produto) => produto.categoria === "Games",
);
console.log(filtrarCategoria);

const mediaPreco =
  produtos.reduce((acumulador, produto) => acumulador + produto.preco, 0) /
  produtos.length;
console.log(
  `Quantidade de produtos: ${produtos.length} \nMédia de preço: R$ ${mediaPreco.toFixed(2)}`,
);
const copia = [...produtos];
const ObjetosOrdenadosCrescente = copia.sort((a, b) => a.preco - b.preco);
console.log(ObjetosOrdenadosCrescente);
const ObjetosordenadosDecrescente = copia.sort((a, b) => b.preco - a.preco);
console.log(ObjetosordenadosDecrescente);
//---------------------------------------------------------------------------//

produtos.push({ nome: "Maquita", preco: 2500, categoria: "Ferramentas" });
produtos.push({ nome: "Parafusadeira", preco: 350, categoria: "Ferramentas" });
produtos.push({ nome: "Playstation 5", preco: 4500, categoria: "Games" });
const GrupoPorCategoria = produtos.reduce((grupo, produto) => {
  const categoria = produto.categoria;
  if (!grupo[categoria]) {
    grupo[categoria] = [];
  }
  grupo[categoria].push(produto);
  return grupo;
}, {});
console.log(GrupoPorCategoria);
jsonString = JSON.stringify(GrupoPorCategoria, null, 2);
console.log(jsonString);
