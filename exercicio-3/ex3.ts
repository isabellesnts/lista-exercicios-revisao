// exercicio 3 lista 3

let teclado = require('prompt-sync')();

let alcool = 0;
let gasolina = 0;
let diesel = 0;
let codigo = parseInt(teclado(`Digite o código (1-Álcool, 2-Gasolina, 3-Diesel, 4-Fim): `));

while (codigo !== 4) {
  if (codigo === 1) {
    alcool += 1;
  } else if (codigo === 2) {
    gasolina += 1;
  } else if (codigo === 3) {
    diesel += 1;
  }
  
  codigo = parseInt(teclado(`Digite o código (1-Álcool, 2-Gasolina, 3-Diesel, 4-Fim): `));

console.log(`MUITO OBRIGADO`);
console.log(`Alcool: ` + alcool);
console.log(`Gasolina:`  + gasolina);
console.log(`Diesel: ` + diesel);
