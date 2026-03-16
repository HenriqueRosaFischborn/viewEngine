var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('filmes', { title: 'Filmes' });
});

router.get('/terror', function(req, res, next) {
  res.render('index', { title: 'Terror' });
});

router.get('/acao', function(req, res, next) {
  res.render('index', { title: 'Ação' });
});

module.exports = router;
