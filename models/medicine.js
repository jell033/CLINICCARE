const mongoose = require("mongoose");

const medicineSchema = new mongoose.Schema({
  name: String,
  type: String,
  quantity: Number,
  expiryDate: String,
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Medicine", medicineSchema);
