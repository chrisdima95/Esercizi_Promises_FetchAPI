const promessa = new Promise((resolve) => {
  setTimeout(() => resolve('Operazione completata'), 2000);
});

promessa.then((msg) => console.log(msg));
