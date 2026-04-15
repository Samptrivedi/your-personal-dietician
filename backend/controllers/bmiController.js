const db = require("../config/db");

// ✅ Calculate BMI
exports.calculateBMI = (req, res) => {
    if (!req.body) {
        return res.status(400).json({ error: "No data received" });
    }

    const { height, weight } = req.body;

    if (!height || !weight) {
        return res.status(400).json({ error: "Invalid input" });
    }

    let bmi = weight / (height * height);
    bmi = bmi.toFixed(2);

    let category = "";

    if (bmi < 18.5) category = "Underweight";
    else if (bmi < 24.9) category = "Normal";
    else if (bmi < 29.9) category = "Overweight";
    else category = "Obese";

    res.json({ bmi, category });
};

// ✅ Save BMI
exports.saveBMI = (req, res) => {
    const { height, weight, bmi, category } = req.body;

    const sql = `
        INSERT INTO bmi_records (height, weight, bmi, category)
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql, [height, weight, bmi, category], (err) => {
        if (err) {
            return res.status(500).json({ error: err });
        }

        res.json({ message: "Saved successfully" });
    });
};

// ✅ Get History
exports.getHistory = (req, res) => {
    db.query("SELECT * FROM bmi_records ORDER BY created_at DESC", (err, result) => {
        if (err) {
            return res.status(500).json({ error: err });
        }

        res.json(result);
    });
};