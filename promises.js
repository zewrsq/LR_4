// Промисы: users и todos
const URL = 'https://jsonplaceholder.typicode.com';

// запрос на сервер
function getData(url) {
  return fetch(url).then((res) => res.json());
}

// оставить только нужные поля пользователя
function cutUsers(users) {
  return users.map((user) => ({
    id: user.id,
    name: user.name,
    username: user.username,
    email: user.email,
    phone: user.phone,
  }));
}

// оставить только невыполненные задачи
function filterTodos(todos) {
  return todos.filter((todo) => todo.completed === false);
}

getData(URL + '/users')
  .then((users) => console.log('USERS:', cutUsers(users)))
  .catch((err) => console.log('Ошибка:', err.message));

getData(URL + '/todos')
  .then((todos) => console.log('TODOS:', filterTodos(todos).slice(0, 3)))
  .catch((err) => console.log('Ошибка:', err.message));
