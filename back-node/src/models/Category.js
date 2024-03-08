const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
  name: String,
  types: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Type' }],
});

const Category = mongoose.model('Category', categorySchema);

module.exports = Category;