// exercicio 1 lista 1


let teclado = require(`prompt-sync`)();

let entrada = parseInt(teclado(`Digite o primeiro número inteiro: `));
let a = parseInt(teclado, 10);

let entrada2 = parseInt(teclado(`Digite o segundo número inteiro: `));
let b = parseInt(teclado, 10);

let soma = a + b;
console.log(`A soma de ${a} e ${b} é: ${soma}`);

