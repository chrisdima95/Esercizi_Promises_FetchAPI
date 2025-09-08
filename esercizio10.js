fetch('https://jsonplaceholder.typicode.com/users/1')
  .then(response => response.json())
  .then(user => {
    console.log('Nome utente:', user.name);
    return fetch(`https://jsonplaceholder.typicode.com/posts?userId=${user.id}`);
  })
  .then(response => response.json())
  .then(posts => {
    posts.forEach(post => console.log('Titolo post:', post.title));
  })
  .catch(err => console.error('Errore:', err));
