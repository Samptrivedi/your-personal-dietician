const express = require("express");
const router = express.Router();

// ✅ IMPORTANT (match folder name: controller OR controllers)
const {
    calculateBMI,
    saveBMI,
    getHistory
} = require("../controllers/bmiController");  // ← change if needed

router.post("/bmi", calculateBMI);
router.post("/bmi/save", saveBMI);
router.get("/bmi/history", getHistory);

module.exports = router;