import { useParams, Link } from "react-router-dom";
import { Star, Heart, ShoppingCart, MapPin, ArrowLeft, MessageCircle, Truck, Shield, RotateCcw } from "lucide-react";
import { motion } from "framer-motion";
import { products } from "@/data/products";
import { useCart } from "@/contexts/CartContext";
import { useState } from "react";
import { toast } from "sonner";
import ProductCard from "@/components/ProductCard";

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const { addToCart } = useCart();
  const [wishlisted, setWishlisted] = useState(false);

  if (!product) {
    return (
      <div className="container mx-auto flex flex-col items-center px-4 py-20 text-center">
        <h2 className="mb-2 text-xl font-bold text-foreground">Product not found</h2>
        <Link to="/products" className="text-sm text-primary hover:underline">Back to products</Link>
      </div>
    );
  }

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product);
    toast.success(`${product.name} added to cart`);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Link to="/products" className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Back to products
      </Link>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="overflow-hidden rounded-2xl border border-border bg-muted aspect-square"
        >
          <img src={product.images[0]} alt={product.name} className="h-full w-full object-cover" />
        </motion.div>

        {/* Details */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
          <div className="mb-3 flex flex-wrap gap-2">
            {product.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                {tag}
              </span>
            ))}
            {product.isLocal && (
              <span className="flex items-center gap-1 rounded-full gradient-badge px-2.5 py-0.5 text-[11px] font-semibold text-secondary-foreground">
                <MapPin className="h-3 w-3" /> Local MSME
              </span>
            )}
          </div>

          <h1 className="mb-2 text-2xl font-bold text-foreground md:text-3xl">{product.name}</h1>

          <div className="mb-4 flex items-center gap-3">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${i < Math.floor(product.rating) ? "fill-accent text-accent" : "text-muted"}`}
                />
              ))}
            </div>
            <span className="text-sm font-medium text-foreground">{product.rating}</span>
            <span className="text-sm text-muted-foreground">({product.reviewCount} reviews)</span>
          </div>

          <div className="mb-6 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-foreground">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="text-lg text-muted-foreground line-through">${product.originalPrice.toFixed(2)}</span>
            )}
          </div>

          <p className="mb-6 text-sm leading-relaxed text-muted-foreground">{product.description}</p>

          {/* Seller */}
          <div className="mb-6 rounded-xl border border-border bg-muted/50 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-foreground">{product.seller.name}</p>
                <p className="flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="h-3 w-3" /> {product.seller.location}
                </p>
              </div>
              <div className="flex items-center gap-1 text-sm">
                <Star className="h-3.5 w-3.5 fill-accent text-accent" />
                <span className="font-medium text-foreground">{product.seller.rating}</span>
              </div>
            </div>
            <button className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-border bg-card py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted">
              <MessageCircle className="h-3.5 w-3.5" /> Contact Seller
            </button>
          </div>

          {/* Actions */}
          <div className="mb-6 flex gap-3">
            <button
              onClick={handleAddToCart}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <ShoppingCart className="h-4 w-4" /> Add to Cart
            </button>
            <button
              onClick={() => {
                setWishlisted(!wishlisted);
                toast.success(wishlisted ? "Removed from wishlist" : "Added to wishlist");
              }}
              className={`flex items-center justify-center rounded-xl border px-4 transition-colors ${
                wishlisted ? "border-destructive bg-destructive/10 text-destructive" : "border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              <Heart className={`h-5 w-5 ${wishlisted ? "fill-destructive" : ""}`} />
            </button>
          </div>

          {/* Benefits */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: Truck, label: "Free Shipping" },
              { icon: Shield, label: "Secure Payment" },
              { icon: RotateCcw, label: "Easy Returns" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex flex-col items-center gap-1.5 rounded-lg border border-border bg-card p-3 text-center">
                <Icon className="h-4 w-4 text-primary" />
                <span className="text-[11px] font-medium text-muted-foreground">{label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 text-xl font-bold text-foreground">You May Also Like</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetail;
