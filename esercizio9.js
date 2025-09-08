const fetchPosts = fetch('https://jsonplaceholder.typicode.com/posts').then(res => res.json());
const fetchComments = fetch('https://jsonplaceholder.typicode.com/comments').then(res => res.json());

Promise.race([fetchPosts, fetchComments])
  .then(data => {
    console.log('Prima risposta ricevuta:', data);
  })
  .catch(err => {
    console.error('Errore nella fetch:', err);
  });
