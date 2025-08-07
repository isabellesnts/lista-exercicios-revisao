// exercicio 1 lista 3

let teclado = require('prompt-sync')();

let senha = 0;

while (senha !== 2002) {
  senha = parseInt(teclado(`Digite a senha: `));

  if (senha !== 2002) {
    console.log(`Senha Invalida`);
  } else {
    console.log(`Acesso Permitido`);
  }
}
