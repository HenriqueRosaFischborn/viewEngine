var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('restaurante', { title: 'Restaurante' });
});

router.get('/bebidas', function(req, res, next) {
  res.render('index', { title: 'Bebidas' });
});

router.get('/comidas', function(req, res, next) {
  res.render('index', { title: 'Comidas' });
});

module.exports = router;
