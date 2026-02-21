const express = require("express");
const router = express.Router();
const { businesses, products, reviews, users, nextId } = require("../data/db");
const { authenticate, requireSeller } = require("../middleware/auth");

// GET /api/businesses — public with filters
router.get("/", (req, res) => {
  let result = [...businesses];
  const { category, location, search, sort } = req.query;

  if (category && category !== "All")
    result = result.filter((b) => b.category.toLowerCase() === category.toLowerCase());
  if (location)
    result = result.filter((b) => b.location.toLowerCase().includes(location.toLowerCase()));
  if (search)
    result = result.filter(
      (b) =>
        b.name.toLowerCase().includes(search.toLowerCase()) ||
        b.description.toLowerCase().includes(search.toLowerCase()) ||
        b.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))
    );

  if (sort === "rating") result.sort((a, b) => b.rating - a.rating);
  else if (sort === "growth") result.sort((a, b) => b.growthScore - a.growthScore);
  else if (sort === "products") result.sort((a, b) => b.productCount - a.productCount);

  res.json({ success: true, count: result.length, businesses: result });
});

// GET /api/businesses/nearby — businesses near a location
router.get("/nearby", (req, res) => {
  const { location } = req.query;
  if (!location) return res.status(400).json({ success: false, message: "Location required" });

  // Simple string match for demo; in production use geo queries
  const result = businesses.filter((b) =>
    b.location.toLowerCase().includes(location.toLowerCase()) ||
    location.toLowerCase().includes(b.location.toLowerCase().split(",")[1]?.trim() || "")
  );

  res.json({ success: true, businesses: result });
});

// GET /api/businesses/:id
router.get("/:id", (req, res) => {
  const business = businesses.find((b) => b.id === req.params.id);
  if (!business) return res.status(404).json({ success: false, message: "Business not found" });

  const bizProducts = products.filter((p) => p.businessId === business.id);
  const bizReviews = reviews.filter((r) => r.businessId === business.id).map((r) => {
    const user = users.find((u) => u.id === r.userId);
    return { ...r, userName: user?.name || "Anonymous" };
  });

  res.json({ success: true, business: { ...business, products: bizProducts, reviews: bizReviews } });
});

// POST /api/businesses — seller registers a business
router.post("/", authenticate, requireSeller, (req, res) => {
  if (businesses.find((b) => b.ownerId === req.user.id))
    return res.status(409).json({ success: false, message: "You already have a registered business" });

  const { name, description, location, category, phone, email, website, logo, tags, established } = req.body;
  if (!name || !location || !category)
    return res.status(400).json({ success: false, message: "Name, location and category are required" });

  const newBusiness = {
    id: `b${nextId.business++}`,
    ownerId: req.user.id,
    name,
    description: description || "",
    location,
    category,
    verified: false,
    rating: 0,
    reviewCount: 0,
    productCount: 0,
    growthScore: 0,
    logo: logo || "🏪",
    established: established || new Date().getFullYear().toString(),
    phone: phone || "",
    email: email || req.user.email,
    website: website || "",
    tags: tags || [],
    coordinates: { lat: 0, lng: 0 },
    createdAt: new Date().toISOString(),
  };

  businesses.push(newBusiness);
  res.status(201).json({ success: true, business: newBusiness });
});

// PUT /api/businesses/:id — seller updates their business
router.put("/:id", authenticate, requireSeller, (req, res) => {
  const index = businesses.findIndex((b) => b.id === req.params.id);
  if (index === -1) return res.status(404).json({ success: false, message: "Business not found" });
  if (businesses[index].ownerId !== req.user.id)
    return res.status(403).json({ success: false, message: "Not authorized" });

  const allowed = ["name", "description", "location", "category", "phone", "email", "website", "logo", "tags", "established"];
  allowed.forEach((key) => {
    if (req.body[key] !== undefined) businesses[index][key] = req.body[key];
  });

  res.json({ success: true, business: businesses[index] });
});

// GET /api/businesses/:id/products
router.get("/:id/products", (req, res) => {
  const business = businesses.find((b) => b.id === req.params.id);
  if (!business) return res.status(404).json({ success: false, message: "Business not found" });

  const bizProducts = products.filter((p) => p.businessId === req.params.id);
  res.json({ success: true, count: bizProducts.length, products: bizProducts });
});

module.exports = router;
