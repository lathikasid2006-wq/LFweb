const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const { protect } = require("../middleware/authMiddleware");

const generateToken = (id, role) => {
    return jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: "30d" });
};

// Profile setup route
router.post("/setup-profile", protect, async (req, res) => {
    try {
        const { contact, idProof } = req.body;
        const user = await User.findById(req.user._id);
        
        if (!user) return res.status(404).json({ error: "User not found" });

        user.contact = contact;
        user.idProof = idProof;
        user.isFirstLogin = false;
        await user.save();

        res.json({ message: "Profile updated successfully", user });
    } catch (err) {
        console.error("Profile Setup Error:", err);
        res.status(500).json({ error: err.message || "Failed to setup profile" });
    }
});

// Signup route
router.post("/signup", async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ error: "User already exists" });
        }

        const user = new User({ name, email, password, role });
        await user.save();

        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            isFirstLogin: user.isFirstLogin,
            token: generateToken(user._id, user.role)
        });
    } catch (err) {
        console.error("Signup Error:", err);
        res.status(500).json({ error: err.message || "Signup failed" });
    }
});

// Login route
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ error: "User not found" });
        }

        const isMatch = await user.matchPassword(password);
        if (!isMatch) {
            return res.status(400).json({ error: "Invalid credentials" });
        }

        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            isFirstLogin: user.isFirstLogin,
            token: generateToken(user._id, user.role)
        });
    } catch (err) {
        console.error("Login Error:", err);
        res.status(500).json({ error: err.message || "Login failed" });
    }
});

module.exports = router;
