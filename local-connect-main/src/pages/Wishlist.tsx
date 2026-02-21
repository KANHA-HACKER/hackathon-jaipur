import { Heart } from "lucide-react";
import { Link } from "react-router-dom";

const Wishlist = () => (
  <div className="container mx-auto flex flex-col items-center px-4 py-20 text-center">
    <Heart className="mb-4 h-16 w-16 text-muted-foreground/30" />
    <h2 className="mb-2 text-xl font-bold text-foreground">Your wishlist is empty</h2>
    <p className="mb-6 text-sm text-muted-foreground">Save products you love by clicking the heart icon</p>
    <Link to="/products" className="rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground">
      Browse Products
    </Link>
  </div>
);

export default Wishlist;
