const express = require("express");
const router = express.Router();
const { reviews, products, businesses, users, nextId } = require("../data/db");
const { authenticate } = require("../middleware/auth");

// GET /api/reviews — get reviews (filter by productId or businessId)
router.get("/", (req, res) => {
  let result = [...reviews];
  const { productId, businessId, userId } = req.query;

  if (productId) result = result.filter((r) => r.productId === productId);
  if (businessId) result = result.filter((r) => r.businessId === businessId);
  if (userId) result = result.filter((r) => r.userId === userId);

  const enriched = result.map((r) => {
    const user = users.find((u) => u.id === r.userId);
    const product = products.find((p) => p.id === r.productId);
    return { ...r, userName: user?.name || "Anonymous", productName: product?.name || "" };
  });

  res.json({ success: true, count: enriched.length, reviews: enriched });
});

// GET /api/reviews/my — authenticated user's reviews
router.get("/my", authenticate, (req, res) => {
  const myReviews = reviews
    .filter((r) => r.userId === req.user.id)
    .map((r) => {
      const product = products.find((p) => p.id === r.productId);
      const business = businesses.find((b) => b.id === r.businessId);
      return { ...r, productName: product?.name || "", businessName: business?.name || "" };
    });
  res.json({ success: true, count: myReviews.length, reviews: myReviews });
});

// POST /api/reviews — submit a review
router.post("/", authenticate, (req, res) => {
  const { productId, rating, title, comment } = req.body;
  if (!productId || !rating)
    return res.status(400).json({ success: false, message: "Product ID and rating are required" });
  if (rating < 1 || rating > 5)
    return res.status(400).json({ success: false, message: "Rating must be between 1 and 5" });

  const product = products.find((p) => p.id === productId);
  if (!product) return res.status(404).json({ success: false, message: "Product not found" });

  // Prevent duplicate review
  if (reviews.find((r) => r.userId === req.user.id && r.productId === productId))
    return res.status(409).json({ success: false, message: "You have already reviewed this product" });

  const newReview = {
    id: `r${nextId.review++}`,
    userId: req.user.id,
    productId,
    businessId: product.businessId,
    rating: Number(rating),
    title: title || "",
    comment: comment || "",
    helpful: 0,
    createdAt: new Date().toISOString(),
  };
  reviews.push(newReview);

  // Update product rating
  const productReviews = reviews.filter((r) => r.productId === productId);
  const avgRating = productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length;
  const pIdx = products.findIndex((p) => p.id === productId);
  products[pIdx].rating = Math.round(avgRating * 10) / 10;
  products[pIdx].reviewCount = productReviews.length;

  // Update business rating
  const businessReviews = reviews.filter((r) => r.businessId === product.businessId);
  const bizAvg = businessReviews.reduce((sum, r) => sum + r.rating, 0) / businessReviews.length;
  const bIdx = businesses.findIndex((b) => b.id === product.businessId);
  if (bIdx !== -1) {
    businesses[bIdx].rating = Math.round(bizAvg * 10) / 10;
    businesses[bIdx].reviewCount = businessReviews.length;
  }

  res.status(201).json({ success: true, review: { ...newReview, userName: req.user.name } });
});

// DELETE /api/reviews/:id — delete own review
router.delete("/:id", authenticate, (req, res) => {
  const index = reviews.findIndex((r) => r.id === req.params.id);
  if (index === -1) return res.status(404).json({ success: false, message: "Review not found" });
  if (reviews[index].userId !== req.user.id)
    return res.status(403).json({ success: false, message: "Not authorized" });

  reviews.splice(index, 1);
  res.json({ success: true, message: "Review deleted" });
});

// POST /api/reviews/:id/helpful — mark review as helpful
router.post("/:id/helpful", (req, res) => {
  const review = reviews.find((r) => r.id === req.params.id);
  if (!review) return res.status(404).json({ success: false, message: "Review not found" });
  review.helpful += 1;
  res.json({ success: true, helpful: review.helpful });
});

module.exports = router;
