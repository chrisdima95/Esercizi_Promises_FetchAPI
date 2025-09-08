function checkNumber(num) {
  return new Promise((resolve, reject) => {
    if (num % 2 === 0) {
      resolve('Numero pari');
    } else {
      reject(new Error('Numero dispari'));
    }
  });
}

checkNumber(4)
  .then((msg) => console.log(msg))
  .catch((err) => console.error(err.message));

checkNumber(3)
  .then((msg) => console.log(msg))
  .catch((err) => console.error(err.message));
