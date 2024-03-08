const mongoose = require('mongoose');

const subTypeSchema = new mongoose.Schema({
  subTypeName: String,
});

const SubType = mongoose.model('SubType', subTypeSchema);

module.exports = SubType;