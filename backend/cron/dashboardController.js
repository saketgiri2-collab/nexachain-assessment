const User = require("../models/User");
const Investment = require("../models/Investment");

const getDashboard = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    const investments = await Investment.find({
      user: req.user.id,
      status: "active"
    });

    const totalInvestment = investments.reduce(
      (sum, inv) => sum + inv.amount,
      0
    );

    res.json({
      totalInvestments: totalInvestment,
      totalROI: user.totalROI || 0,
      totalLevelIncome: user.totalLevelIncome || 0,
      walletBalance: user.walletBalance || 0
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  getDashboard
};