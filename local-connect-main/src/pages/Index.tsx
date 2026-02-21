import { Link } from "react-router-dom";
import { ArrowRight, TrendingUp, MapPin, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { products, categories } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import heroImage from "@/assets/hero-marketplace.jpg";

const Index = () => {
  const featured = products.filter((p) => p.isFeatured);
  const trending = products.filter((p) => p.isTrending);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden gradient-hero">
        <div className="absolute inset-0 bg-[url('/placeholder.svg')] opacity-5" />
        <div className="container mx-auto px-4 py-20 md:py-28">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-primary-foreground/20 px-3 py-1 text-sm font-medium text-primary-foreground backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5" /> Support Local Businesses
              </span>
              <h1 className="mb-4 text-4xl font-extrabold leading-tight text-primary-foreground md:text-5xl lg:text-6xl">
                Discover Unique Products from{" "}
                <span className="underline decoration-accent/60 decoration-4 underline-offset-4">Local MSMEs</span>
              </h1>
              <p className="mb-8 max-w-lg text-lg text-primary-foreground/80">
                Shop handcrafted goods, organic products, and unique finds directly from small businesses in your community and beyond.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 rounded-xl bg-card px-6 py-3 text-sm font-semibold text-foreground shadow-elevated transition-transform hover:scale-105"
                >
                  Explore Products <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/categories"
                  className="inline-flex items-center gap-2 rounded-xl border border-primary-foreground/30 px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
                >
                  Browse Categories
                </Link>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="hidden lg:block"
            >
              <img
                src={heroImage}
                alt="MSME marketplace products"
                className="rounded-2xl shadow-elevated"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-border bg-card">
        <div className="container mx-auto grid grid-cols-2 gap-4 px-4 py-8 md:grid-cols-4">
          {[
            { value: "10K+", label: "Products" },
            { value: "2.5K+", label: "MSMEs" },
            { value: "50K+", label: "Happy Buyers" },
            { value: "100+", label: "Cities" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold text-primary md:text-3xl">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4 py-16">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Shop by Category</h2>
            <p className="text-sm text-muted-foreground">Find exactly what you're looking for</p>
          </div>
          <Link to="/categories" className="text-sm font-medium text-primary hover:underline">View All</Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                to={`/products?category=${cat.id}`}
                className="flex flex-col items-center gap-2 rounded-xl border border-border bg-card p-4 shadow-card transition-all hover:shadow-card-hover hover:border-primary/30"
              >
                <span className="text-2xl">{cat.icon}</span>
                <span className="text-xs font-medium text-foreground text-center">{cat.name}</span>
                <span className="text-[10px] text-muted-foreground">{cat.count} items</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-muted/50">
        <div className="container mx-auto px-4 py-16">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Featured Products</h2>
              <p className="text-sm text-muted-foreground">Hand-picked for you</p>
            </div>
            <Link to="/products" className="text-sm font-medium text-primary hover:underline">See All</Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Trending */}
      <section className="container mx-auto px-4 py-16">
        <div className="mb-8 flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-primary" />
          <h2 className="text-2xl font-bold text-foreground">Trending Now</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {trending.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </section>

      {/* Local MSME CTA */}
      <section className="container mx-auto px-4 pb-16">
        <div className="overflow-hidden rounded-2xl gradient-hero p-8 md:p-12">
          <div className="flex flex-col items-center text-center">
            <MapPin className="mb-4 h-10 w-10 text-primary-foreground/80" />
            <h2 className="mb-3 text-2xl font-bold text-primary-foreground md:text-3xl">Support Your Local Economy</h2>
            <p className="mb-6 max-w-md text-primary-foreground/80">
              Every purchase from a local MSME strengthens communities and preserves traditional craftsmanship.
            </p>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-xl bg-card px-6 py-3 text-sm font-semibold text-foreground transition-transform hover:scale-105"
            >
              Shop Local <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
