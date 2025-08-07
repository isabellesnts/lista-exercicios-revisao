// exercicio 4 lista 4

let teclado = require('prompt-sync')();


let N: number = parseInt(teclado(''));

for (let i = 0; i < N; i++) {
  let n1: number = Number(teclado(''));
  let n2: number = Number(teclado(''));
  let n3: number = Number(teclado(''));

  let media: number = (n1 * 2 + n2 * 3 + n3 * 5) / 10;

  console.log(media);
}
