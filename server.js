const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());
app.set('view engine', 'ejs');

app.get('/', (req, res) => {
    let arr = ['1,2,3,4']
    res.render('index', { 
        userName: 'WalkingCompiler', 
        num: arr
    });
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});