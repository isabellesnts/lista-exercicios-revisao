// exercicio 1 lista 4

let teclado = require('prompt-sync')();

let X: number = parseInt(teclado(`Digite o valor de X : `));
let i = 1;

while (i <= X) {
  if (i % 2 !== 0) {
    console.log(i);
  }
  i = i + 1;
}
