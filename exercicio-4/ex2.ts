// exercicio 2 lista 4

let teclado = require('prompt-sync')();


let N: number = 5;
let valores: number[] = [14, 123, 10, -25, 32];

let dentro: number = 0;
let fora: number = 0;

for (let i = 0; i < N; i++) {
  let X: number = valores[i];

  if (X >= 10 && X <= 20) {
    dentro++;
  } else {
    fora++;
  }
}

console.log(`${dentro} in`);
console.log(`${fora} out`);