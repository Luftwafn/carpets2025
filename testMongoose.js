const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2025');


const rug = mongoose.model('Carpets', { name: String });

const blue = new rug({ name: 'blue' });

blue.save().then(() => console.log('Ковёр сохранён!)'));