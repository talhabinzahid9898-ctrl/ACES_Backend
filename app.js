"use strict";

require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { connectDB } = require("./Config/db");

const authRoutes = require("./Routes/authRoutes");
const authenticateAdmin = require("./Middleware/authMiddleware");
const healthRoutes = require("./Routes/healthRoutes");
const serviceRoutes = require("./Routes/serviceRoute");
const teamRoutes = require("./Routes/teamRoutes");
const blogRoutes = require("./Routes/blogRoutes");
const dashboardRoutes = require("./Routes/dashboardRoutes");
const projectRoutes = require("./Routes/projectRoutes");
const contactRoutes = require("./Routes/contactRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({ origin: "https://verdant-salmiakki-3cb05c.netlify.app", credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API routes
app.use("/api", healthRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/teams", teamRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/project", projectRoutes);
app.use("/api/contact", contactRoutes);

app.get("/api/auth/me", authenticateAdmin, (req, res) => {
    res.json({ success: true, admin: req.admin });
});

app.get("/api", (req, res) => {
    res.json({ success: true, message: "ACES API is running" });
});

app.use("/api", (req, res) => {
    res.status(404).json({ success: false, message: "API route not found" });
});

// Runs only on your computer, not on Netlify
if (require.main === module) {
    const path = require("path");

    app.use(express.static(path.join(__dirname, "../Frontend/html")));
    app.use("/admin", express.static(path.join(__dirname, "../Frontend/Admin_Pannel"), { index: "login.html" }));

    connectDB()
        .then(() => app.listen(PORT, () => console.log(`http://localhost:${PORT}`)))
        .catch(err => console.error("Server could not start:", err));
}
module.exports = app;