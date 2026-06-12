const Investment = require("../models/Investment");

const createInvestment = async (req, res) => {
  try {
    const { amount, plan, dailyROI } = req.body;

    const investment = await Investment.create({
      user: req.user.id,
      amount,
      plan,
      dailyROI,
      startDate: new Date(),
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
    });

    res.status(201).json(investment);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const getMyInvestments = async (req, res) => {
  try {
    const investments = await Investment.find({
      user: req.user.id
    });

    res.json(investments);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  createInvestment,
  getMyInvestments
};