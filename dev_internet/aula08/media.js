const nota1 = Number(process.argv[2]);
const nota2 = Number(process.argv[3]);
const nota3 = Number(process.argv[4]);

const media = (nota1 + nota2 + nota3) / 3;

console.log("Média:", media.toFixed(2));

