import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import { useStore } from "@/lib/store";
import { formatPrice } from "@/lib/data";
import { Minus, Plus, X, ShoppingBag } from "lucide-react";

export default function Cart() {
  const { cart, cartTotal, removeFromCart, updateQuantity, clearCart } = useStore();

  return (
    <div className="min-h-screen bg-eros-cream pt-24">
      <Header />
      <div className="px-5 md:px-[70px] py-[50px]">
        <Breadcrumb items={[{ label: "Cart" }]} />
        <h1 className="font-heading font-medium text-4xl text-eros-heading uppercase mb-10" style={{ letterSpacing: "-0.02em" }}>Shopping Cart</h1>

        {cart.length === 0 ? (
          <div className="bg-white p-12 border border-eros-heading/10 text-center">
            <ShoppingBag size={48} strokeWidth={1} className="text-eros-body/30 mx-auto mb-4" />
            <p className="text-eros-body text-sm mb-6">Your cart is currently empty.</p>
            <Link to="/shop" className="inline-block bg-eros-heading text-white px-8 py-4 font-body font-bold text-xs uppercase tracking-[0.1em] hover:bg-eros-pink transition-colors duration-300">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              {/* Header row */}
              <div className="hidden md:grid grid-cols-[2fr_1fr_1fr_1fr_auto] gap-4 pb-4 border-b border-eros-heading/10 text-xs font-body font-bold uppercase tracking-wider text-eros-heading">
                <span>Product</span><span>Price</span><span>Quantity</span><span>Total</span><span className="w-8" />
              </div>

              {/* Cart items */}
              {cart.map(item => (
                <div key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`} className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr_auto] gap-4 py-6 border-b border-eros-heading/10 items-center">
                  <div className="flex gap-4 items-center">
                    <Link to={`/product/${item.product.slug}`} className="flex-shrink-0">
                      <div className={`w-20 h-24 ${item.product.color} overflow-hidden`}>
                        <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                      </div>
                    </Link>
                    <div>
                      <Link to={`/product/${item.product.slug}`} className="font-body text-sm text-eros-heading uppercase tracking-wide hover:text-eros-pink transition-colors">
                        {item.product.name}
                      </Link>
                      <p className="text-xs text-eros-body mt-0.5">{item.selectedSize} / {item.selectedColor}</p>
                    </div>
                  </div>
                  <span className="text-sm text-eros-heading">{formatPrice(item.product.price)}</span>
                  <div className="flex items-center border border-eros-heading/20 w-fit">
                    <button onClick={() => updateQuantity(item.product.id, item.selectedSize, item.selectedColor, item.quantity - 1)} className="w-9 h-9 flex items-center justify-center hover:bg-eros-heading/5">
                      <Minus size={12} />
                    </button>
                    <span className="w-9 h-9 flex items-center justify-center text-xs font-bold">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.product.id, item.selectedSize, item.selectedColor, item.quantity + 1)} className="w-9 h-9 flex items-center justify-center hover:bg-eros-heading/5">
                      <Plus size={12} />
                    </button>
                  </div>
                  <span className="text-sm font-medium text-eros-heading">{formatPrice(item.product.price * item.quantity)}</span>
                  <button onClick={() => removeFromCart(item.product.id, item.selectedSize, item.selectedColor)} className="w-8 h-8 flex items-center justify-center text-eros-body hover:text-red-500 transition-colors">
                    <X size={16} />
                  </button>
                </div>
              ))}

              <button onClick={clearCart} className="mt-4 text-xs font-body text-eros-body underline hover:text-red-500 transition-colors">
                Clear Cart
              </button>
            </div>

            {/* Summary */}
            <div>
              <div className="bg-white p-6 border border-eros-heading/10 sticky top-28">
                <h2 className="font-heading text-xl uppercase mb-6">Cart Totals</h2>
                <div className="space-y-3 border-b border-eros-heading/10 pb-4 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-eros-body">Subtotal</span>
                    <span className="text-eros-heading">{formatPrice(cartTotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-eros-body">Shipping</span>
                    <span className="text-eros-heading">{cartTotal >= 100 ? "Free" : "$9.99"}</span>
                  </div>
                </div>
                <div className="flex justify-between mb-6">
                  <span className="font-body font-bold text-sm uppercase text-eros-heading">Total</span>
                  <span className="font-heading text-xl text-eros-heading">{formatPrice(cartTotal >= 100 ? cartTotal : cartTotal + 9.99)}</span>
                </div>
                <Link to="/checkout" className="block w-full py-4 text-center bg-eros-heading text-white font-body font-bold text-xs uppercase tracking-[0.1em] hover:bg-eros-pink transition-colors duration-300">
                  Proceed to Checkout
                </Link>
                <Link to="/shop" className="block w-full py-3 text-center text-xs font-body text-eros-body underline hover:text-eros-heading transition-colors mt-3">
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
