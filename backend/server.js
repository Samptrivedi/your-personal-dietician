const express = require("express");
const cors = require("cors");

const bmiRoutes = require("./routes/bmiRoutes");

const app = express();

// ✅ VERY IMPORTANT (Fix req.body issue)
app.use(express.json());

// ✅ VERY IMPORTANT (Fix frontend connection)
app.use(cors());

// Routes
app.use("/", bmiRoutes);

// Server
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});