const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: String,
  image: String,
  status: {
    type: String,
    enum: ["active","draft","inactive"],
    default: "active",
  },
  price: Number,
  description: String,
  inventory: Number,
  
},
  {timestamps: true},

);

module.exports = mongoose.model("Product", productSchema);