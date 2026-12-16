const express = require('express')
const app = express();
const port = 3000;

req = {name: 'WalkingCompiler', age: 25, profession: 'Software Developer'};
app.use(express.json());

app.get('/', (req, res) => {
  req.name = 'WalkingCompiler';
  res.send(`Hello World!`);
});

function checkLogin(req, res, next) {
  const isLoggedIn = false;
  if (!isLoggedIn) {
    return res.status(401).send('Please log in to access this page.');
  }
  next();
}
 
app.get('/users/:id', (req, res) => {
  const {id} = req.params;
  res.send(`User ID: ${id}`)
});

app.get('/users', (req, res) => {
  const {name} = req.body;
  res.send(`User, ${name} created`);
});

app.get('/contact', (req, res) => {
  res.send('WalkingCompiler!, This is my contact page.');
});

app.use((req, res) => {
  res.status(404).send('404, Page not found!');
});

app.listen(3000, () => {
  console.log(`Server is running on http://localhost:3000`);
});
