// async/await: posts, comments, users, todos
const URL = 'https://jsonplaceholder.typicode.com';

// запрос на сервер
async function getData(url) {
  const res = await fetch(url);
  return res.json();
}

function sortPosts(posts) {
  return posts.sort((a, b) => b.title.length - a.title.length);
}

function sortComments(comments) {
  return comments.sort((a, b) => a.name.localeCompare(b.name));
}

function cutUsers(users) {
  return users.map((user) => ({
    id: user.id,
    name: user.name,
    username: user.username,
    email: user.email,
    phone: user.phone,
  }));
}

function filterTodos(todos) {
  return todos.filter((todo) => todo.completed === false);
}

async function main() {
  try {
    const posts = await getData(URL + '/posts');
    console.log('POSTS:', sortPosts(posts).slice(0, 3));

    const comments = await getData(URL + '/comments');
    console.log('COMMENTS:', sortComments(comments).slice(0, 3));

    const users = await getData(URL + '/users');
    console.log('USERS:', cutUsers(users));

    const todos = await getData(URL + '/todos');
    console.log('TODOS:', filterTodos(todos).slice(0, 3));
  } catch (err) {
    console.log('Ошибка:', err.message);
  }
}

main();
