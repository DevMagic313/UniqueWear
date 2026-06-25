import { Link } from "react-router-dom";
import { ShoppingBag, Heart, Search } from "lucide-react";
import { useStore } from "@/lib/store";

const FloatingActions = () => {
  const { cartCount, wishlistCount, setCartSidebarOpen, setSearchOpen } = useStore();

  return (
    <div className="fixed right-0 top-1/2 -translate-y-1/2 z-40 flex flex-col">
      <button
        onClick={() => setCartSidebarOpen(true)}
        className="relative w-12 h-12 bg-eros-pink hover:bg-[#AB1268] flex items-center justify-center text-white transition-colors duration-300 group"
        aria-label="Cart"
      >
        <ShoppingBag size={18} strokeWidth={1.5} />
        {cartCount > 0 && (
          <span className="absolute top-1 right-1 bg-white text-eros-pink text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
            {cartCount}
          </span>
        )}
      </button>

      <Link
        to="/wishlist"
        className="relative w-12 h-12 bg-eros-heading hover:bg-[#111111] flex items-center justify-center text-white transition-colors duration-300"
        aria-label="Wishlist"
      >
        <Heart size={18} strokeWidth={1.5} />
        {wishlistCount > 0 && (
          <span className="absolute top-1 right-1 bg-eros-pink text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
            {wishlistCount}
          </span>
        )}
      </Link>

      <button
        onClick={() => setSearchOpen(true)}
        className="w-12 h-12 bg-white border border-eros-heading/10 hover:bg-eros-cream flex items-center justify-center text-eros-heading transition-colors duration-300"
        aria-label="Search"
      >
        <Search size={18} strokeWidth={1.5} />
      </button>
    </div>
  );
};

export default FloatingActions;
