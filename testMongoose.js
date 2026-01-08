const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2025');

const rugSchema = new mongoose.Schema({ 
  name: String 
});

rugSchema.methods.show = function () {
  console.log(`${this.name} — в магазине прямо сейчас!`);
};

const Rug = mongoose.model('Carpets', rugSchema);

const blue = new Rug({ name: 'Синий ковёр' });
blue.save().then(() => {
  console.log('Ковёр сохранён!');
  blue.show();  // ← вот здесь сработает наш метод
});