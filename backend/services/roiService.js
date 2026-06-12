const Investment = require("../models/Investment");
const User = require("../models/User");
const ROIHistory = require("../models/ROIHistory");

const calculateDailyROI = async () => {

  const today = new Date();
  today.setHours(0,0,0,0);

  const investments = await Investment.find({
    status: "active"
  });

  for(const inv of investments){

    const alreadyPaid = await ROIHistory.findOne({
      investment: inv._id,
      date: {
        $gte: today
      }
    });

    if(alreadyPaid){
      continue;
    }

    const roi = (inv.amount * inv.dailyROI) / 100;

    await User.findByIdAndUpdate(inv.user,{
      $inc:{
        walletBalance: roi,
        totalROI: roi
      }
    });

    await ROIHistory.create({
      user: inv.user,
      investment: inv._id,
      amount: roi,
      status: "credited"
    });

  }
};

module.exports = { calculateDailyROI };