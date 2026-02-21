const express = require("express");
const router = express.Router();
const { products, businesses, nextId } = require("../data/db");
const { authenticate, requireSeller } = require("../middleware/auth");

// GET /api/products — public, with filters
router.get("/", (req, res) => {
  let result = [...products];
  const { category, location, search, minPrice, maxPrice, sort, businessId } = req.query;

  if (category && category !== "All")
    result = result.filter((p) => p.category.toLowerCase() === category.toLowerCase());
  if (location)
    result = result.filter((p) => p.location.toLowerCase().includes(location.toLowerCase()));
  if (search)
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase()) ||
        p.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))
    );
  if (minPrice) result = result.filter((p) => p.price >= Number(minPrice));
  if (maxPrice) result = result.filter((p) => p.price <= Number(maxPrice));
  if (businessId) result = result.filter((p) => p.businessId === businessId);

  if (sort === "price_asc") result.sort((a, b) => a.price - b.price);
  else if (sort === "price_desc") result.sort((a, b) => b.price - a.price);
  else if (sort === "rating") result.sort((a, b) => b.rating - a.rating);
  else if (sort === "newest") result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  res.json({ success: true, count: result.length, products: result });
});

// GET /api/products/categories — list all unique categories
router.get("/categories", (req, res) => {
  const cats = [...new Set(products.map((p) => p.category))];
  res.json({ success: true, categories: cats });
});

// GET /api/products/:id
router.get("/:id", (req, res) => {
  const product = products.find((p) => p.id === req.params.id);
  if (!product) return res.status(404).json({ success: false, message: "Product not found" });

  const business = businesses.find((b) => b.id === product.businessId);
  res.json({ success: true, product: { ...product, business } });
});

// POST /api/products — seller only
router.post("/", authenticate, requireSeller, (req, res) => {
  const { name, description, category, price, originalPrice, unit, bulkOrder, emoji, tags } = req.body;
  if (!name || !category || !price)
    return res.status(400).json({ success: false, message: "Name, category and price are required" });

  const business = businesses.find((b) => b.ownerId === req.user.id);
  if (!business)
    return res.status(403).json({ success: false, message: "You don't have a registered business" });

  const newProduct = {
    id: `p${nextId.product++}`,
    businessId: business.id,
    name,
    description: description || "",
    category,
    price: Number(price),
    originalPrice: originalPrice ? Number(originalPrice) : null,
    unit: unit || "piece",
    bulkOrder: bulkOrder || { available: false },
    rating: 0,
    reviewCount: 0,
    location: business.location,
    verified: business.verified,
    inStock: true,
    emoji: emoji || "📦",
    tags: tags || [],
    createdAt: new Date().toISOString(),
  };

  products.push(newProduct);
  // Update product count on business
  const bizIndex = businesses.findIndex((b) => b.id === business.id);
  businesses[bizIndex].productCount += 1;

  res.status(201).json({ success: true, product: newProduct });
});

// PUT /api/products/:id — seller only
router.put("/:id", authenticate, requireSeller, (req, res) => {
  const index = products.findIndex((p) => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ success: false, message: "Product not found" });

  const business = businesses.find((b) => b.ownerId === req.user.id);
  if (!business || products[index].businessId !== business.id)
    return res.status(403).json({ success: false, message: "Not authorized to edit this product" });

  const allowed = ["name", "description", "category", "price", "originalPrice", "unit", "bulkOrder", "emoji", "tags", "inStock"];
  allowed.forEach((key) => {
    if (req.body[key] !== undefined) products[index][key] = req.body[key];
  });

  res.json({ success: true, product: products[index] });
});

// DELETE /api/products/:id — seller only
router.delete("/:id", authenticate, requireSeller, (req, res) => {
  const index = products.findIndex((p) => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ success: false, message: "Product not found" });

  const business = businesses.find((b) => b.ownerId === req.user.id);
  if (!business || products[index].businessId !== business.id)
    return res.status(403).json({ success: false, message: "Not authorized" });

  products.splice(index, 1);
  res.json({ success: true, message: "Product deleted" });
});

module.exports = router;
