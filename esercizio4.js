const operazione1 = new Promise((resolve) => setTimeout(() => resolve('Operazione 1 completata'), 1000));
const operazione2 = new Promise((resolve) => setTimeout(() => resolve('Operazione 2 completata'), 2000));
const operazione3 = new Promise((resolve) => setTimeout(() => resolve('Operazione 3 completata'), 1500));

Promise.all([operazione1, operazione2, operazione3])
  .then((risultati) => {
    risultati.forEach((r, i) => console.log(`Risultato ${i + 1}: ${r}`));
  });
 