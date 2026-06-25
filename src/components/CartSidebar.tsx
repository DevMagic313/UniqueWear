import { Link } from "react-router-dom";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { useStore } from "@/lib/store";
import { formatPrice } from "@/lib/data";

export default function CartSidebar() {
  const { cart, cartTotal, cartCount, cartSidebarOpen, setCartSidebarOpen, removeFromCart, updateQuantity } = useStore();

  if (!cartSidebarOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/40 z-[60] transition-opacity" onClick={() => setCartSidebarOpen(false)} />

      {/* Sidebar */}
      <div className="fixed top-0 right-0 h-full w-full max-w-[420px] bg-white z-[70] flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-eros-heading/10">
          <div className="flex items-center gap-2">
            <ShoppingBag size={18} strokeWidth={1.5} />
            <h2 className="font-heading text-lg uppercase">Cart ({cartCount})</h2>
          </div>
          <button onClick={() => setCartSidebarOpen(false)} className="text-eros-heading hover:text-eros-pink transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag size={48} strokeWidth={1} className="text-eros-body/30 mb-4" />
              <p className="text-eros-body text-sm mb-6">Your cart is empty</p>
              <button
                onClick={() => setCartSidebarOpen(false)}
                className="text-xs font-body font-bold uppercase tracking-[0.1em] text-eros-heading underline hover:text-eros-pink transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {cart.map((item) => (
                <div key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`} className="flex gap-4">
                  <Link to={`/product/${item.product.slug}`} onClick={() => setCartSidebarOpen(false)} className="flex-shrink-0">
                    <div className={`w-20 h-24 ${item.product.color} overflow-hidden`}>
                      <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                    </div>
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/product/${item.product.slug}`}
                      onClick={() => setCartSidebarOpen(false)}
                      className="font-body text-xs text-eros-heading uppercase tracking-wide hover:text-eros-pink transition-colors block truncate"
                    >
                      {item.product.name}
                    </Link>
                    <p className="text-[11px] text-eros-body mt-0.5">
                      {item.selectedSize} / {item.selectedColor}
                    </p>
                    <p className="text-sm font-medium text-eros-heading mt-1">{formatPrice(item.product.price)}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex items-center border border-eros-heading/20">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
                          className="w-7 h-7 flex items-center justify-center hover:bg-eros-heading/5 transition-colors"
                        >
                          <Minus size={10} />
                        </button>
                        <span className="w-7 h-7 flex items-center justify-center text-[11px] font-bold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center hover:bg-eros-heading/5 transition-colors"
                        >
                          <Plus size={10} />
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.product.id, item.selectedSize, item.selectedColor)}
                        className="text-[11px] text-eros-body underline hover:text-red-500 transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-eros-heading/10 px-6 py-5 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="font-body font-bold uppercase tracking-wider text-eros-heading">Subtotal</span>
              <span className="font-heading text-lg text-eros-heading">{formatPrice(cartTotal)}</span>
            </div>
            <p className="text-[11px] text-eros-body">Shipping & taxes calculated at checkout</p>
            <Link
              to="/cart"
              onClick={() => setCartSidebarOpen(false)}
              className="block w-full py-3.5 text-center text-xs font-body font-bold uppercase tracking-[0.1em] border border-eros-heading text-eros-heading hover:bg-eros-heading hover:text-white transition-colors duration-300"
            >
              View Cart
            </Link>
            <Link
              to="/checkout"
              onClick={() => setCartSidebarOpen(false)}
              className="block w-full py-3.5 text-center text-xs font-body font-bold uppercase tracking-[0.1em] bg-eros-heading text-white hover:bg-eros-pink transition-colors duration-300"
            >
              Checkout
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
