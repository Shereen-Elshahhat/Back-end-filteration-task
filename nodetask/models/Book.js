const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  price: {
    type: Number,
    required: true,
    min: [0, "Price must be non-negative"]
  },
  author: { type: String },
  stock: {
    type: Number,
    required: true,
    min: [0, "Stock must be non-negative"]
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model("Book", bookSchema);