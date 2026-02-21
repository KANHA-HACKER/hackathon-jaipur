# 🏪 MSME Market — Backend API

Node.js + Express REST API for the MSME Market application.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server (with auto-reload)
npm run dev

# 3. Or start production server
npm start
```

Server runs at: **http://localhost:5000**

---

## 📁 Project Structure

```
msme-backend/
├── server.js              # Entry point
├── .env                   # Environment variables
├── package.json
├── data/
│   └── db.js              # In-memory database with mock data
├── middleware/
│   └── auth.js            # JWT authentication middleware
└── routes/
    ├── auth.js            # Register, Login, Profile
    ├── products.js        # Product CRUD
    ├── businesses.js      # Business CRUD
    ├── wishlist.js        # Wishlist management
    ├── reviews.js         # Reviews & ratings
    ├── messages.js        # Messaging / inquiries
    └── dashboard.js       # Buyer & Seller dashboards
```

---

## 🔐 Authentication

All protected routes require a Bearer token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

**Demo credentials:**
| Email | Password | Role |
|-------|----------|------|
| user@example.com | password123 | buyer |
| artisan@example.com | password123 | seller |
| kerala@example.com | password123 | seller |

---

## 📡 API Endpoints

### Auth — `/api/auth`
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/register` | ❌ | Register new user |
| POST | `/login` | ❌ | Login and get token |
| GET | `/me` | ✅ | Get current user profile |
| PUT | `/profile` | ✅ | Update name, location, password |

**Login example:**
```json
POST /api/auth/login
{
  "email": "user@example.com",
  "password": "password123"
}
```

---

### Products — `/api/products`
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/` | ❌ | Get all products (with filters) |
| GET | `/categories` | ❌ | List all categories |
| GET | `/:id` | ❌ | Get single product |
| POST | `/` | ✅ Seller | Add new product |
| PUT | `/:id` | ✅ Seller | Update product |
| DELETE | `/:id` | ✅ Seller | Delete product |

**Query params for GET /products:**
- `category` — filter by category (Handicrafts, Organic Food, Apparel, etc.)
- `location` — filter by location string
- `search` — full-text search on name/description/tags
- `minPrice` / `maxPrice` — price range
- `sort` — `price_asc`, `price_desc`, `rating`, `newest`
- `businessId` — products by specific business

---

### Businesses — `/api/businesses`
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/` | ❌ | Get all businesses (with filters) |
| GET | `/nearby?location=` | ❌ | Businesses near a location |
| GET | `/:id` | ❌ | Get business with products & reviews |
| POST | `/` | ✅ Seller | Register a business |
| PUT | `/:id` | ✅ Seller | Update business |
| GET | `/:id/products` | ❌ | Products of a business |

---

### Wishlist — `/api/wishlist`
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/` | ✅ | Get wishlist with full product details |
| POST | `/:productId` | ✅ | Add product to wishlist |
| DELETE | `/:productId` | ✅ | Remove from wishlist |
| POST | `/toggle/:productId` | ✅ | Add if not exists, remove if exists |

---

### Reviews — `/api/reviews`
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/` | ❌ | Get reviews (filter: productId, businessId) |
| GET | `/my` | ✅ | Get current user's reviews |
| POST | `/` | ✅ | Submit a review |
| DELETE | `/:id` | ✅ | Delete own review |
| POST | `/:id/helpful` | ❌ | Mark review as helpful |

---

### Messages — `/api/messages`
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/` | ✅ | Get sent/received messages |
| GET | `/:id` | ✅ | Get message thread |
| POST | `/` | ✅ | Send a message/inquiry |
| POST | `/:id/reply` | ✅ | Reply to a message |
| PUT | `/:id/read` | ✅ | Mark as read |

**Send message example:**
```json
POST /api/messages
{
  "businessId": "b1",
  "subject": "Bulk Order Inquiry",
  "message": "I need 50 units. What's the bulk price?"
}
```

---

### Dashboard — `/api/dashboard`
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/buyer` | ✅ Buyer | Stats, recommendations, nearby MSMEs |
| GET | `/seller` | ✅ Seller | Business stats, products, recent reviews |

---

## 🔄 Connecting to Your React Frontend

In your React app, replace the mock data with API calls:

```js
// src/api/client.js
const BASE_URL = "http://localhost:5000/api";

export const api = {
  get: (path) =>
    fetch(`${BASE_URL}${path}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    }).then((r) => r.json()),

  post: (path, body) =>
    fetch(`${BASE_URL}${path}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify(body),
    }).then((r) => r.json()),
};

// Usage in a component:
// const { products } = await api.get("/products?category=Handicrafts");
```

---

## 🗄️ Production Upgrade Path

The app currently uses **in-memory storage** (data resets on restart). To persist data:

1. **MongoDB** — Install `mongoose`, replace `data/db.js` with Mongoose models
2. **PostgreSQL** — Install `pg` + `sequelize`, define schemas
3. **Firebase** — Drop-in replacement with Firestore

---

## 🛡️ Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | 5000 | Server port |
| `JWT_SECRET` | (set in .env) | Secret for JWT signing — **change in production!** |
| `NODE_ENV` | development | Environment mode |
