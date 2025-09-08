function createPost(title, body) {
  fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, body, userId: 1 })
  })
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(err => console.error(err));
}

createPost('(Giovanni 8:31, 32', 'Se rimanete nella mia parola, siete realmente miei discepoli, e conoscerete la verità, e la verità vi renderà liberi');
