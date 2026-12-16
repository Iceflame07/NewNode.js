const express = require('express');
const router = express.Router();

router.use((req, res, next) => {
  console.log('Product route accessed');
  next();
});

router.get('/', (req, res) => {
  res.send('All products');
});

module.exports = router;