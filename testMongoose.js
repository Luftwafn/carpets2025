const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2025');


var Carpets = require('./models/carpet.js').Carpets



var carpets = new Carpets({
   title: "Синий ковёр",
   nick: "blue",

})
carpets.save();
