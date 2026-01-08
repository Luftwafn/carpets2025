var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

/* Страница Серого*/
router.get('/grey', function(req, res, next) {
    res.send("<h1>Страница серого ковра</h1>")
});
/* Страница Белого */
router.get('/white', function(req, res, next) {
    res.send("<h1>Страница белого ковра</h1>")
});

/* Страница Синего */
router.get('/blue', function(req, res, next) {
    res.send("<h1>Страница синего ковра</h1>")
});
module.exports = router;
