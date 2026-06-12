const express = require("express");
const router = express.Router();

const {
  createInvestment,
  getMyInvestments
} = require("../controllers/investmentController");

const verifyToken = require("../middleware/verifyToken");

router.post("/create", verifyToken, createInvestment);
router.get("/my", verifyToken, getMyInvestments);

module.exports = router;