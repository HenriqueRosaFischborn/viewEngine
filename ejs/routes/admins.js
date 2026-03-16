var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('admins', { title: 'Admins' });
});

router.get('/plus', function(req, res, next) {
  res.render('index', { title: 'Plus' });
});

router.get('/premium', function(req, res, next) {
  res.render('index', { title: 'Premium' });
});

module.exports = router;
