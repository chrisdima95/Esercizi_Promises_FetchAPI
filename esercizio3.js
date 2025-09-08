const promessaNumero = new Promise((resolve) => {
  const numero = Math.floor(Math.random() * 10) + 1;
  resolve(numero);
});

promessaNumero
  .then((num) => {
    console.log('Numero:', num);
    return num * num;
  })
  .then((quadrato) => {
    console.log('Quadrato:', quadrato);
  });
