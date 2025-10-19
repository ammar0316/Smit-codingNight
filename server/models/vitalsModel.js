const mongoose = require("mongoose");

const vitalsSchema = new mongoose.Schema({
  userEmail: { type: String, required: true }, // To associate vitals with a user
  bp: { type: String, default: "" },
  sugar: { type: Number, default: null },
  weight: { type: Number, default: null },
  temperature: { type: Number, default: null },
  date: { type: Date, default: Date.now }, // Record timestamp
});

module.exports = mongoose.model("Vitals", vitalsSchema);
