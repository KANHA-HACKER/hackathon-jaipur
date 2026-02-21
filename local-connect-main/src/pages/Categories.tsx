import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { categories } from "@/data/products";

const Categories = () => (
  <div className="container mx-auto px-4 py-8">
    <h1 className="mb-2 text-2xl font-bold text-foreground">All Categories</h1>
    <p className="mb-8 text-sm text-muted-foreground">Browse products by category</p>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {categories.map((cat, i) => (
        <motion.div key={cat.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
          <Link
            to={`/products?category=${cat.id}`}
            className="flex items-center gap-4 rounded-xl border border-border bg-card p-6 shadow-card transition-all hover:shadow-card-hover hover:border-primary/30"
          >
            <span className="text-4xl">{cat.icon}</span>
            <div>
              <h3 className="text-base font-semibold text-foreground">{cat.name}</h3>
              <p className="text-sm text-muted-foreground">{cat.count} products</p>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  </div>
);

export default Categories;
