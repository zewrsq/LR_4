
const https = require('https');

const URL = 'https://jsonplaceholder.typicode.com';

function getData(url, callback) {
  https.get(url, (res) => {
    let text = '';
    res.on('data', (part) => {
      text += part;
    });
    res.on('end', () => {
      callback(JSON.parse(text));
    });
  });
}


function sortPosts(posts) {
  return posts.sort((a, b) => b.title.length - a.title.length);
}

function sortComments(comments) {
  return comments.sort((a, b) => a.name.localeCompare(b.name));
}

getData(URL + '/posts', (posts) => {
  console.log('POSTS:', sortPosts(posts).slice(0, 3));
});

getData(URL + '/comments', (comments) => {
  console.log('COMMENTS:', sortComments(comments).slice(0, 3));
});
