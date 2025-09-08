function fetchUser(id) {
  fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
    .then(response => {
      if (response.status !== 200) {
        throw new Error('Utente non trovato');
      }
      return response.json();
    })
    .then(user => console.log(user.name))
    .catch(err => console.error(err.message));
}

fetchUser(1);
fetchUser(999); // Per testare errore
