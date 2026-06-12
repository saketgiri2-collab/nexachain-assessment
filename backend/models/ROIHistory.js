const mongoose = require("mongoose");

const roiHistorySchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  investment: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Investment"
  },
  amount: Number,
  date: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    default: "credited"
  }
});

module.exports = mongoose.model(
  "ROIHistory",
  roiHistorySchema
);