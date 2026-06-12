const express = require("express");
const router = express.Router();

const {
  getDirectReferrals
} = require("../controllers/referralController");

const verifyToken = require("../middleware/verifyToken");

router.get("/direct", verifyToken, getDirectReferrals);

module.exports = router;