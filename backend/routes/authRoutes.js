import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = express.Router();

// Helper function to generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

// ------------------ GET REGISTER (Test purpose) ------------------
router.get("/register", (req, res) => {
  res.send("Register route is working. Use POST to register a user.");
});

// ------------------ REGISTER ------------------
router.post("/register", async (req, res) => {
  try {
    console.log("Request Body:", req.body); // <-- Check JSON body from Postman

    const { fullName, email, password } = req.body || {};

    if (!fullName || !email || !password) {
      return res.status(400).json({ msg: "Please provide fullName, email, and password" });
    }

    // Check if user already exists
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ msg: "User already exists" });

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    user = new User({ fullName, email, password: hashedPassword });
    await user.save();

    // Return token and user info (excluding password)
    res.status(201).json({
      token: generateToken(user._id),
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
      },
    });
  } catch (error) {
    res.status(500).json({ error: "Server error: " + error.message });
  }
});

// ------------------ GET LOGIN (Test purpose) ------------------
router.get("/login", (req, res) => {
  res.send("Login route is working. Use POST to login a user.");
});

// ------------------ LOGIN ------------------
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({ msg: "Please provide email and password" });
    }

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });

    res.json({
      token: generateToken(user._id),
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
      },
    });
  } catch (error) {
    res.status(500).json({ error: "Server error: " + error.message });
  }
});

// ------------------ GET USER PROFILE ------------------
router.get("/profile/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    if (!user) return res.status(404).json({ msg: "User not found" });

    res.json(user);
  } catch (error) {
    res.status(500).json({ error: "Server error: " + error.message });
  }
});

export default router;
