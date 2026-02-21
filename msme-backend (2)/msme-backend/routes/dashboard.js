const express = require("express");
const router = express.Router();
const { users, products, businesses, reviews, messages } = require("../data/db");
const { authenticate } = require("../middleware/auth");

// GET /api/dashboard/buyer — buyer dashboard stats
router.get("/buyer", authenticate, (req, res) => {
  const user = users.find((u) => u.id === req.user.id);

  const wishlistItems = user.wishlist?.length || 0;
  const savedBusinesses = user.savedBusinesses?.length || 0;
  const reviewsGiven = reviews.filter((r) => r.userId === req.user.id).length;
  const inquiriesSent = messages.filter((m) => m.senderId === req.user.id).length;

  // AI recommendations — top rated products not in wishlist
  const wishlistSet = new Set(user.wishlist || []);
  const recommendations = products
    .filter((p) => !wishlistSet.has(p.id))
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);

  // Nearby businesses — simple location match
  const userState = user.location?.split(",")[1]?.trim() || user.location || "";
  const nearby = businesses.filter(
    (b) =>
      b.location.toLowerCase().includes(userState.toLowerCase()) ||
      userState.toLowerCase().includes(b.location.toLowerCase().split(",")[0])
  ).slice(0, 4);

  res.json({
    success: true,
    stats: {
      wishlistItems,
      savedBusinesses,
      reviewsGiven,
      inquiriesSent,
    },
    recommendations,
    nearbyBusinesses: nearby,
    userLocation: user.location,
  });
});

// GET /api/dashboard/seller — seller dashboard stats
router.get("/seller", authenticate, (req, res) => {
  const business = businesses.find((b) => b.ownerId === req.user.id);
  if (!business)
    return res.status(404).json({ success: false, message: "No business found for this seller" });

  const bizProducts = products.filter((p) => p.businessId === business.id);
  const bizReviews = reviews.filter((r) => r.businessId === business.id);
  const inquiriesReceived = messages.filter((m) => m.receiverId === req.user.id).length;
  const unread = messages.filter((m) => m.receiverId === req.user.id && !m.read).length;

  const recentOrders = []; // placeholder — connect to real order system

  res.json({
    success: true,
    business,
    stats: {
      totalProducts: bizProducts.length,
      totalReviews: bizReviews.length,
      averageRating: business.rating,
      inquiriesReceived,
      unreadMessages: unread,
      growthScore: business.growthScore,
    },
    products: bizProducts,
    recentReviews: bizReviews.slice(-3).reverse(),
    recentOrders,
  });
});

module.exports = router;
