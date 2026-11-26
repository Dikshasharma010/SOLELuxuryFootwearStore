
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Product API routes
app.use("/api/products", require("./routes/products"));
// Home route
app.get("/", (req, res) => {
    res.json({
        message: "SOLE Luxury Footwear Store backend is running!"
    });
});

// Health check route
app.get("/api/health", (req, res) => {
    res.json({
        status: "ok",
        message: "SOLE backend is healthy"
    });
});

app.listen(PORT, () => {
    console.log(`SOLE backend running on port ${PORT}`);
});
