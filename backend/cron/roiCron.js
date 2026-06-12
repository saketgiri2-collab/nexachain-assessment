const cron = require("node-cron");
const { calculateDailyROI } = require("../services/roiService");

cron.schedule("0 0 * * *", async () => {
  await calculateDailyROI();
  console.log("Daily ROI Executed");
});

module.exports = {};