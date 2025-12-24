const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");

router.post("/login", async (req, res) => {
const { email, password } = req.body;
try {
const user = await User.findOne({ email });
if (!user) return res.status(400).json({ message: "Invalid credentials" });

const matched = await bcrypt.compare(password, user.password);
if (!matched)
  return res.status(400).json({ message: "Invalid credentials" });

const token = jwt.sign({ userId: user._id }, "secret123", {
  expiresIn: "7d",
});

res.json({ token, user });

} catch (err) {
res.status(500).json({ message: "Server error" });
}
});

router.post("/register", async (req, res) => {
const { name, email, password } = req.body;

const exists = await User.findOne({ email });
if (exists) return res.status(400).json({ message: "User exists" });

const hashed = await bcrypt.hash(password, 10);

const user = new User({ name, email, password: hashed });
await user.save();

res.json({ message: "User created" });
});

module.exports = router;
