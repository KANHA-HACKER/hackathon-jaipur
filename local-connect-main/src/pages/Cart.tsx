import { Link } from "react-router-dom";
import { Minus, Plus, Trash2, ArrowLeft, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/contexts/CartContext";
import { useState } from "react";

const Cart = () => {
  const { items, updateQuantity, removeFromCart, clearCart, totalPrice } = useCart();
  const [showCheckout, setShowCheckout] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const shipping = totalPrice > 50 ? 0 : 5.99;
  const tax = totalPrice * 0.08;
  const grandTotal = totalPrice + shipping + tax;

  if (orderPlaced) {
    return (
      <div className="container mx-auto flex flex-col items-center px-4 py-20 text-center">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-success/10">
          <ShoppingBag className="h-10 w-10 text-success" />
        </motion.div>
        <h2 className="mb-2 text-2xl font-bold text-foreground">Order Confirmed!</h2>
        <p className="mb-6 text-muted-foreground">Thank you for supporting local MSMEs. Your order #MSM-2026-001 is being processed.</p>
        <Link to="/products" className="rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground">
          Continue Shopping
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container mx-auto flex flex-col items-center px-4 py-20 text-center">
        <ShoppingBag className="mb-4 h-16 w-16 text-muted-foreground/30" />
        <h2 className="mb-2 text-xl font-bold text-foreground">Your cart is empty</h2>
        <p className="mb-6 text-sm text-muted-foreground">Discover amazing products from local MSMEs</p>
        <Link to="/products" className="rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Link to="/products" className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Continue Shopping
      </Link>
      <h1 className="mb-6 text-2xl font-bold text-foreground">Shopping Cart ({items.length})</h1>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Items */}
        <div className="lg:col-span-2 space-y-3">
          <AnimatePresence>
            {items.map((item) => (
              <motion.div
                key={item.product.id}
                layout
                exit={{ opacity: 0, x: -100 }}
                className="flex gap-4 rounded-xl border border-border bg-card p-4 shadow-card"
              >
                <img src={item.product.images[0]} alt={item.product.name} className="h-20 w-20 rounded-lg bg-muted object-cover" />
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <Link to={`/product/${item.product.id}`} className="text-sm font-semibold text-foreground hover:text-primary">
                      {item.product.name}
                    </Link>
                    <p className="text-xs text-muted-foreground">{item.product.seller.name}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="flex h-7 w-7 items-center justify-center rounded-md border border-border bg-card text-muted-foreground hover:text-foreground"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-6 text-center text-sm font-medium text-foreground">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="flex h-7 w-7 items-center justify-center rounded-md border border-border bg-card text-muted-foreground hover:text-foreground"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-foreground">${(item.product.price * item.quantity).toFixed(2)}</span>
                      <button onClick={() => removeFromCart(item.product.id)} className="text-muted-foreground hover:text-destructive">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Summary */}
        <div className="rounded-xl border border-border bg-card p-6 shadow-card h-fit sticky top-24">
          <h3 className="mb-4 text-lg font-bold text-foreground">Order Summary</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-muted-foreground"><span>Subtotal</span><span>${totalPrice.toFixed(2)}</span></div>
            <div className="flex justify-between text-muted-foreground"><span>Shipping</span><span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span></div>
            <div className="flex justify-between text-muted-foreground"><span>Tax</span><span>${tax.toFixed(2)}</span></div>
            <div className="border-t border-border pt-2">
              <div className="flex justify-between text-base font-bold text-foreground"><span>Total</span><span>${grandTotal.toFixed(2)}</span></div>
            </div>
          </div>
          {shipping === 0 && (
            <p className="mt-2 text-xs text-success font-medium">🎉 You qualify for free shipping!</p>
          )}
          <button
            onClick={() => {
              clearCart();
              setOrderPlaced(true);
            }}
            className="mt-4 w-full rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            Place Order
          </button>
          <button onClick={clearCart} className="mt-2 w-full text-xs text-muted-foreground hover:text-destructive">
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
