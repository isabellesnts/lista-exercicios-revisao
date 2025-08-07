// exercicio 3 lista 2

let teclado = require('prompt-sync')();

let A = parseInt(teclado(`Digite o valor de A: `) );
let B = parseInt(teclado(`Digite o valor de B: `) );

if (A % B === 0 || B % A === 0) {
  console.log(`Sao Multiplos`);
} else {
  console.log(`Nao sao Multiplos`);
}
