const User = require("../models/User");

const getDirectReferrals = async (req, res) => {
  const referrals = await User.find({
    referredBy: req.user.referralCode
  });

  res.json(referrals);
};

module.exports = {
  getDirectReferrals
};