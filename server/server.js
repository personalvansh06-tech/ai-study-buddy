const express = require("express");
const cors = require("cors");
require("dotenv").config();






const connectDB = require("./config/db");
const noteRoutes = require("./routes/noteRoutes");
const authRoutes = require("./routes/authRoutes");
const aiRoutes = require("./routes/aiRoutes");
const protect = require("./middleware/authMiddleware");
const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/notes", protect, noteRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/ai", protect, aiRoutes);

app.use((error, req, res, next) => {
    const status = error.name === "ValidationError" || error.name === "CastError"
        ? 400
        : error.status || 500;
    const message = status < 500 ? error.message : "An unexpected server error occurred";

    res.status(status).json({ success: false, message });
});

app.get("/", (req, res) => {
    res.send("AI Study Buddy Backend is Running!");
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();