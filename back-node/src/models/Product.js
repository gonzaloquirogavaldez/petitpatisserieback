const { Schema, model } = require("mongoose");

const productoSchema = new Schema({
  title: { type: String, required: true },
  ephitet: { type: String },
  imgDirectory: { type: String },
  prize: { type: Number, required: true }, // Cambiado de Types.Decimal128 a Number
  amount: { type: Number }, // Cambiado de Types.Decimal128 a Number
  isPromotion: { type: Boolean}, // Cambiado de Types.Boolean a Boolean
  category: [{ type: Schema.Types.ObjectId, ref: 'Category' , required: true }], // Cambiado de mongoose.Schema.Category.ObjectId a Schema.Types.ObjectId
  tipo: [{ type: String }],
  subType: [{ type: String }],
  stock: { type: Number },
  favorite: { type: Boolean },
  stars: { type: Number }, // Cambiado de starts a stars
  origins: { type: String },
  cookTime: { type: String },
});


module.exports = model("Product", productoSchema);