const express = require('express');
const router = express.Router();

router.use((req, res, next) => {
  console.log('product route accessed');
  next();
});

router.get('/', (req, res) => {
  res.json({name: "phone", price: 1000});
});

module.exports = router;