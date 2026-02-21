const jwt = require("jsonwebtoken");
const { users } = require("../data/db");

const JWT_SECRET = process.env.JWT_SECRET || "msme_market_secret_key_2024";

const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ success: false, message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = users.find((u) => u.id === decoded.id);
    if (!user) return res.status(401).json({ success: false, message: "User not found" });
    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: "Invalid or expired token" });
  }
};

const requireSeller = (req, res, next) => {
  if (req.user.role !== "seller") {
    return res.status(403).json({ success: false, message: "Seller access required" });
  }
  next();
};

const requireBuyer = (req, res, next) => {
  if (req.user.role !== "buyer") {
    return res.status(403).json({ success: false, message: "Buyer access required" });
  }
  next();
};

module.exports = { authenticate, requireSeller, requireBuyer, JWT_SECRET };
