const mongoose = require('mongoose');

const typeSchema = new mongoose.Schema({
  typeName: String,
  subTypes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'SubType' }],
});

const Type = mongoose.model('Type', typeSchema);

module.exports = Type;