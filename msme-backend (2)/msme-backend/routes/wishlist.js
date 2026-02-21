const express = require("express");
const router = express.Router();
const { users, products } = require("../data/db");
const { authenticate } = require("../middleware/auth");

// GET /api/wishlist — get current user's wishlist with full product details
router.get("/", authenticate, (req, res) => {
  const userIndex = users.findIndex((u) => u.id === req.user.id);
  const wishlistIds = users[userIndex].wishlist || [];
  const wishlistProducts = wishlistIds.map((id) => products.find((p) => p.id === id)).filter(Boolean);

  res.json({ success: true, count: wishlistProducts.length, wishlist: wishlistProducts });
});

// POST /api/wishlist/:productId — add to wishlist
router.post("/:productId", authenticate, (req, res) => {
  const userIndex = users.findIndex((u) => u.id === req.user.id);
  const { productId } = req.params;

  const product = products.find((p) => p.id === productId);
  if (!product) return res.status(404).json({ success: false, message: "Product not found" });

  if (users[userIndex].wishlist.includes(productId))
    return res.status(409).json({ success: false, message: "Product already in wishlist" });

  users[userIndex].wishlist.push(productId);
  res.json({ success: true, message: "Added to wishlist", wishlistCount: users[userIndex].wishlist.length });
});

// DELETE /api/wishlist/:productId — remove from wishlist
router.delete("/:productId", authenticate, (req, res) => {
  const userIndex = users.findIndex((u) => u.id === req.user.id);
  const { productId } = req.params;

  const idx = users[userIndex].wishlist.indexOf(productId);
  if (idx === -1) return res.status(404).json({ success: false, message: "Product not in wishlist" });

  users[userIndex].wishlist.splice(idx, 1);
  res.json({ success: true, message: "Removed from wishlist", wishlistCount: users[userIndex].wishlist.length });
});

// POST /api/wishlist/toggle/:productId — add if not exists, remove if exists
router.post("/toggle/:productId", authenticate, (req, res) => {
  const userIndex = users.findIndex((u) => u.id === req.user.id);
  const { productId } = req.params;

  const product = products.find((p) => p.id === productId);
  if (!product) return res.status(404).json({ success: false, message: "Product not found" });

  const idx = users[userIndex].wishlist.indexOf(productId);
  let action;
  if (idx === -1) {
    users[userIndex].wishlist.push(productId);
    action = "added";
  } else {
    users[userIndex].wishlist.splice(idx, 1);
    action = "removed";
  }

  res.json({
    success: true,
    action,
    inWishlist: action === "added",
    wishlistCount: users[userIndex].wishlist.length,
  });
});

module.exports = router;
