var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

/* Страница blue */
router.get('/blue', function(req, res, next) {
    res.render('carpet', {
        title: "Синий ковёр",
        picture: "images/blue.jpg",
        desc: "Синий ковер добавляет глубину и прохладу интерьеру. Успокаивает, напоминает о море и небе. Отлично смотрится в спальне или гостиной. Гармонирует с белой и серой мебелью."
    });
});
/* Страница grey */
router.get('/grey', function(req, res, next) {
    res.render('carpet', {
        title: "Серый ковёр",
        picture: "images/grey.jpg",
        desc: "Серый ковер универсален и практичен. Он скрывает пыль и пятна, идеально вписывается в минимализм. Создаёт спокойную, нейтральную атмосферу в комнате. Подходит к любым цветам стен."
    });
});
/* Страница white */
router.get('/white', function(req, res, next) {
    res.render('carpet', {
        title: "Белый ковёр",
        picture: "images/white.jpg",
        desc: "Белый ковер визуально расширяет пространство, делает комнату светлее и элегантнее. Требует тщательного ухода, подчёркивает чистоту. Идеален для скандинавского стиля и современных интерьеров."
    });
});

module.exports = router;