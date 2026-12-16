const express = require('express');
const app = express();
const port = 3000;
app.use(express.json());


app.use('/product', require('./routes/product1'));
app.use('/product2', require('./routes/product2'));


app.use('/users', require('./routes/users'));

app.get('/', (req, res) => {
  res.send({"name": "WalkingCompiler", "message": "Hello World!"});
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
