const mongoose = require("mongoose");

const ItemSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  category: { type: String, enum: ["food", "clothes", "shoes"], required: true },
  condition: { type: String, default: "New" },
  location: { type: String, required: true },
  expiry: Date,
  image: {
  type: String, // store the file path
  default: null,
},
  priority: { type: Boolean, default: false },
  donor: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  claimedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
  status: { type: String, enum: ["available", "claimed"], default: "available" }
}, { timestamps: true });


module.exports = mongoose.model("Item", ItemSchema);
