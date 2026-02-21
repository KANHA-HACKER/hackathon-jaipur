import { Link } from "react-router-dom";
import { Store } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border bg-card">
    <div className="container mx-auto px-4 py-12">
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="mb-4 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-hero">
              <Store className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold text-foreground">MSMEmart</span>
          </Link>
          <p className="text-sm text-muted-foreground">
            Empowering local businesses by connecting them with conscious buyers worldwide.
          </p>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold text-foreground">Shop</h4>
          <div className="flex flex-col gap-2">
            <Link to="/products" className="text-sm text-muted-foreground hover:text-foreground">All Products</Link>
            <Link to="/categories" className="text-sm text-muted-foreground hover:text-foreground">Categories</Link>
            <Link to="/products" className="text-sm text-muted-foreground hover:text-foreground">Trending</Link>
          </div>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold text-foreground">Account</h4>
          <div className="flex flex-col gap-2">
            <Link to="/dashboard" className="text-sm text-muted-foreground hover:text-foreground">Dashboard</Link>
            <Link to="/cart" className="text-sm text-muted-foreground hover:text-foreground">Cart</Link>
            <Link to="/wishlist" className="text-sm text-muted-foreground hover:text-foreground">Wishlist</Link>
          </div>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold text-foreground">Support</h4>
          <div className="flex flex-col gap-2">
            <span className="text-sm text-muted-foreground">Help Center</span>
            <span className="text-sm text-muted-foreground">Contact Us</span>
            <span className="text-sm text-muted-foreground">Privacy Policy</span>
          </div>
        </div>
      </div>
      <div className="mt-8 border-t border-border pt-6 text-center text-xs text-muted-foreground">
        © 2026 MSMEmart. All rights reserved. Supporting local businesses everywhere.
      </div>
    </div>
  </footer>
);

export default Footer;
