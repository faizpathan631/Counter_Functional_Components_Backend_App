var express = require('express');
var router = express.Router();

let counter = 0;

router.get('/counter', (req, res) => {
  res.json({ value: counter });
});

router.post('/increment', (req, res) => {
  counter++;
  res.json({ value: counter });
});

router.post('/reset', (req, res) => {
  counter = 0;
  res.json({ value: counter });
});

module.exports = router;
