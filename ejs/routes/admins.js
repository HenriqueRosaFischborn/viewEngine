var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('admins', { title: 'Admins' });
});

module.exports = router;
