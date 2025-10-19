const mongoose = require("mongoose");

const aiInsightsSchema = new mongoose.Schema({
  userEmail: {
    type: String,
    required: true,
  },
  reportTitle: {
    type: String,
    required: true,
  },
  prompt: {
    type: String,
    required: true,
  },
  aiResponse: {
    type: String,
    required: true,
  },
  uploadDate: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("AiInsight", aiInsightsSchema);
