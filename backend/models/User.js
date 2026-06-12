const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true,
    unique: true
  },

  mobile: {
    type: String,
    default: ""
  },

  password: {
    type: String,
    required: true
  },

  referralCode: {
    type: String
  },

  referredBy: {
    type: String,
    default: null
  },

  walletBalance: {
    type: Number,
    default: 0
  },

  totalROI: {
    type: Number,
    default: 0
  },

  totalLevelIncome: {
    type: Number,
    default: 0
  },

  status: {
    type: String,
    default: "active"
  }
});

module.exports = mongoose.model("User", UserSchema);