const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send({ name: 'WalkingCompiler!', message: 'Subscribe to my YouTube channel!' });

});

app.get('/about', (req, res) => {
  res.send({ name: 'WalkingCompiler!', message: 'I am a software developer and content creator.' });
});

app.listen(3000, () => {
  console.log(`Server is running on http://localhost:3000`);
});