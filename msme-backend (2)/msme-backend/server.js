const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// ─── Middleware ────────────────────────────────────────────────────────────────
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:3000"],
  credentials: true,
}));
app.use(express.json());
app.use(morgan("dev"));

// ─── Routes ───────────────────────────────────────────────────────────────────
app.use("/api/auth",       require("./routes/auth"));
app.use("/api/products",   require("./routes/products"));
app.use("/api/businesses", require("./routes/businesses"));
app.use("/api/wishlist",   require("./routes/wishlist"));
app.use("/api/reviews",    require("./routes/reviews"));
app.use("/api/messages",   require("./routes/messages"));
app.use("/api/dashboard",  require("./routes/dashboard"));

// ─── Health Check ─────────────────────────────────────────────────────────────
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "🏪 MSME Market API is running",
    version: "1.0.0",
    endpoints: {
      auth:       "/api/auth       (POST /register, POST /login, GET /me, PUT /profile)",
      products:   "/api/products   (GET, GET /:id, POST, PUT /:id, DELETE /:id)",
      businesses: "/api/businesses (GET, GET /:id, POST, PUT /:id, GET /:id/products)",
      wishlist:   "/api/wishlist   (GET, POST /:productId, DELETE /:productId, POST /toggle/:productId)",
      reviews:    "/api/reviews    (GET, GET /my, POST, DELETE /:id, POST /:id/helpful)",
      messages:   "/api/messages   (GET, GET /:id, POST, POST /:id/reply, PUT /:id/read)",
      dashboard:  "/api/dashboard  (GET /buyer, GET /seller)",
    },
  });
});

// ─── 404 handler ──────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.method} ${req.path} not found` });
});

// ─── Global Error Handler ─────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: "Internal server error", error: err.message });
});

// ─── Start Server ─────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 MSME Market API running at http://localhost:${PORT}`);
  console.log(`📖 API Docs: http://localhost:${PORT}/\n`);
});

module.exports = app;
