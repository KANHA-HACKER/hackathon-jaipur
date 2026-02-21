export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  images: string[];
  category: string;
  rating: number;
  reviewCount: number;
  seller: {
    name: string;
    location: string;
    rating: number;
  };
  tags: string[];
  inStock: boolean;
  isLocal: boolean;
  isTrending?: boolean;
  isFeatured?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export const categories = [
  { id: "handicrafts", name: "Handicrafts", icon: "🎨", count: 124 },
  { id: "textiles", name: "Textiles & Apparel", icon: "👗", count: 89 },
  { id: "food", name: "Food & Beverages", icon: "🍯", count: 156 },
  { id: "beauty", name: "Beauty & Wellness", icon: "🌿", count: 67 },
  { id: "home", name: "Home & Living", icon: "🏠", count: 93 },
  { id: "electronics", name: "Electronics", icon: "💡", count: 45 },
  { id: "stationery", name: "Stationery & Art", icon: "✏️", count: 38 },
  { id: "jewelry", name: "Jewelry & Accessories", icon: "💎", count: 72 },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Handwoven Silk Scarf",
    description: "Beautiful handwoven silk scarf crafted by local artisans using traditional techniques passed down through generations. Each piece is unique with intricate patterns that showcase the rich cultural heritage of the region.",
    price: 45.99,
    originalPrice: 59.99,
    images: ["/placeholder.svg"],
    category: "textiles",
    rating: 4.8,
    reviewCount: 124,
    seller: { name: "Artisan Weaves Co.", location: "Varanasi, India", rating: 4.9 },
    tags: ["Handmade", "Silk", "Traditional"],
    inStock: true,
    isLocal: true,
    isFeatured: true,
  },
  {
    id: "2",
    name: "Organic Honey Collection",
    description: "Pure organic honey sourced from local beekeepers. This collection includes wildflower, acacia, and forest honey varieties. No additives, no preservatives — just pure golden goodness.",
    price: 28.50,
    images: ["/placeholder.svg"],
    category: "food",
    rating: 4.9,
    reviewCount: 256,
    seller: { name: "Nature's Gold Farm", location: "Shimla, India", rating: 4.8 },
    tags: ["Organic", "Natural", "Local"],
    inStock: true,
    isLocal: true,
    isTrending: true,
    isFeatured: true,
  },
  {
    id: "3",
    name: "Hand-painted Ceramic Vase",
    description: "Exquisite hand-painted ceramic vase featuring traditional floral motifs. Perfect for home décor or as a unique gift. Each piece is individually crafted and painted by skilled artisans.",
    price: 65.00,
    originalPrice: 80.00,
    images: ["/placeholder.svg"],
    category: "handicrafts",
    rating: 4.7,
    reviewCount: 89,
    seller: { name: "Clay Creations Studio", location: "Jaipur, India", rating: 4.6 },
    tags: ["Handmade", "Ceramic", "Art"],
    inStock: true,
    isLocal: true,
    isFeatured: true,
  },
  {
    id: "4",
    name: "Natural Herbal Skincare Kit",
    description: "Complete skincare regimen made from 100% natural and organic ingredients. Includes face wash, toner, moisturizer, and face mask. Gentle on all skin types.",
    price: 52.00,
    images: ["/placeholder.svg"],
    category: "beauty",
    rating: 4.6,
    reviewCount: 167,
    seller: { name: "Green Glow Naturals", location: "Kerala, India", rating: 4.7 },
    tags: ["Organic", "Skincare", "Natural"],
    inStock: true,
    isLocal: false,
    isTrending: true,
  },
  {
    id: "5",
    name: "Bamboo Desk Organizer",
    description: "Eco-friendly bamboo desk organizer with multiple compartments for pens, cards, phone, and accessories. Sustainably sourced and beautifully finished.",
    price: 34.99,
    images: ["/placeholder.svg"],
    category: "home",
    rating: 4.5,
    reviewCount: 73,
    seller: { name: "EcoCraft Works", location: "Assam, India", rating: 4.4 },
    tags: ["Eco-friendly", "Bamboo", "Office"],
    inStock: true,
    isLocal: true,
    isTrending: true,
  },
  {
    id: "6",
    name: "Silver Filigree Earrings",
    description: "Delicate silver filigree earrings handcrafted using ancient metalworking techniques. Lightweight and elegant, perfect for everyday wear or special occasions.",
    price: 38.00,
    originalPrice: 48.00,
    images: ["/placeholder.svg"],
    category: "jewelry",
    rating: 4.8,
    reviewCount: 201,
    seller: { name: "Silver Moon Jewelry", location: "Cuttack, India", rating: 4.9 },
    tags: ["Handmade", "Silver", "Traditional"],
    inStock: true,
    isLocal: true,
    isFeatured: true,
  },
  {
    id: "7",
    name: "Handmade Paper Journal",
    description: "Beautiful journal made from recycled handmade paper with a leather cover. Contains 200 pages of acid-free paper perfect for writing or sketching.",
    price: 22.00,
    images: ["/placeholder.svg"],
    category: "stationery",
    rating: 4.4,
    reviewCount: 56,
    seller: { name: "Paper Trail Studio", location: "Pondicherry, India", rating: 4.5 },
    tags: ["Recycled", "Handmade", "Eco-friendly"],
    inStock: true,
    isLocal: false,
  },
  {
    id: "8",
    name: "Smart LED Solar Lamp",
    description: "Solar-powered LED lamp with USB charging port. Perfect for rural areas and outdoor use. Features 3 brightness modes and lasts up to 12 hours on full charge.",
    price: 19.99,
    originalPrice: 29.99,
    images: ["/placeholder.svg"],
    category: "electronics",
    rating: 4.3,
    reviewCount: 312,
    seller: { name: "SunTech Solutions", location: "Pune, India", rating: 4.2 },
    tags: ["Solar", "LED", "Sustainable"],
    inStock: true,
    isLocal: false,
    isTrending: true,
  },
];
