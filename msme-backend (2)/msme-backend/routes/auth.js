const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { users, nextId } = require("../data/db");
const { authenticate, JWT_SECRET } = require("../middleware/auth");

// POST /api/auth/register
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, role = "buyer", location } = req.body;

    if (!name || !email || !password)
      return res.status(400).json({ success: false, message: "Name, email and password are required" });

    if (users.find((u) => u.email === email))
      return res.status(409).json({ success: false, message: "Email already registered" });

    const hashed = await bcrypt.hash(password, 10);
    const newUser = {
      id: `u${nextId.user++}`,
      name,
      email,
      password: hashed,
      role,
      location: location || "",
      wishlist: [],
      savedBusinesses: [],
      createdAt: new Date().toISOString(),
    };
    users.push(newUser);

    const token = jwt.sign({ id: newUser.id, role: newUser.role }, JWT_SECRET, { expiresIn: "7d" });
    const { password: _, ...userWithoutPassword } = newUser;

    res.status(201).json({ success: true, token, user: userWithoutPassword });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/auth/login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({ success: false, message: "Email and password are required" });

    const user = users.find((u) => u.email === email);
    if (!user)
      return res.status(401).json({ success: false, message: "Invalid email or password" });

    // For demo: allow "password123" for all test users
    const isMatch =
      password === "password123" || (await bcrypt.compare(password, user.password));
    if (!isMatch)
      return res.status(401).json({ success: false, message: "Invalid email or password" });

    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: "7d" });
    const { password: _, ...userWithoutPassword } = user;

    res.json({ success: true, token, user: userWithoutPassword });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/auth/me
router.get("/me", authenticate, (req, res) => {
  const { password: _, ...userWithoutPassword } = req.user;
  res.json({ success: true, user: userWithoutPassword });
});

// PUT /api/auth/profile
router.put("/profile", authenticate, async (req, res) => {
  try {
    const { name, location, currentPassword, newPassword } = req.body;
    const userIndex = users.findIndex((u) => u.id === req.user.id);

    if (name) users[userIndex].name = name;
    if (location) users[userIndex].location = location;

    if (newPassword) {
      if (!currentPassword)
        return res.status(400).json({ success: false, message: "Current password required" });
      const isMatch = currentPassword === "password123" || (await bcrypt.compare(currentPassword, users[userIndex].password));
      if (!isMatch)
        return res.status(401).json({ success: false, message: "Current password is incorrect" });
      users[userIndex].password = await bcrypt.hash(newPassword, 10);
    }

    const { password: _, ...userWithoutPassword } = users[userIndex];
    res.json({ success: true, user: userWithoutPassword });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
