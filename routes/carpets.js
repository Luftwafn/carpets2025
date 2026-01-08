var express = require('express');
var router = express.Router();
var Carpets = require('../models/carpet').Carpets;
var checkAuth = require("../middlewares/checkAuth.js");
/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('Новый маршрутизатор, для маршрутов, начинающихся с carpets');
});
/* Страница пуховиков */
router.get("/:nick", checkAuth, async function(req, res, next) {
   var carpets = await Carpets.find({nick: req.params.nick});
   console.log(carpets)
   if(!carpets.length) return next(new Error("Нет такого ковра в нашем магазине"))
       var carpet = carpets[0];
       res.render('carpet', {
           title: carpet.title,
           picture: carpet.avatar,
           desc: carpet.desc
       })
});
module.exports = router;