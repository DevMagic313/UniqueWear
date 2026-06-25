import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { useStore } from "@/lib/store";
import type { Product } from "@/lib/data";
import { formatPrice } from "@/lib/data";
import { toast } from "sonner";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const wishlisted = isInWishlist(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, product.sizes[0], product.colors[0].name);
    toast.success(`${product.name} added to cart`);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
    toast.success(wishlisted ? `${product.name} removed from wishlist` : `${product.name} added to wishlist`);
  };

  return (
    <Link to={`/product/${product.slug}`} className="group cursor-pointer block">
      <div className={`relative aspect-[450/563] ${product.color} overflow-hidden mb-4`}>
        {product.image && (
          <img
            src={product.image}
            alt={product.name}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />
        )}

        {/* Badge */}
        {product.badge && (
          <span className={`absolute top-4 left-4 z-10 px-3 py-1 text-[10px] font-body font-bold uppercase tracking-wider text-white ${
            product.badge === "Sale" ? "bg-red-500" : product.badge === "New" ? "bg-eros-heading" : "bg-eros-pink"
          }`}>
            {product.badge}
          </span>
        )}

        {/* Wishlist heart */}
        <button
          onClick={handleToggleWishlist}
          className={`absolute top-4 right-4 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300 ${
            wishlisted ? "bg-eros-pink text-white" : "bg-white/80 hover:bg-white text-eros-heading hover:text-eros-pink"
          }`}
        >
          <Heart size={16} strokeWidth={1.5} fill={wishlisted ? "currentColor" : "none"} />
        </button>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />

        {/* Hover buttons */}
        <div className="absolute bottom-0 left-0 right-0 flex translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <span className="flex-1 py-3.5 text-xs font-body font-bold uppercase tracking-wider bg-white text-eros-heading text-center">
            Quick View
          </span>
          <button
            onClick={handleAddToCart}
            className="flex-1 py-3.5 text-xs font-body font-bold uppercase tracking-wider bg-eros-heading text-white hover:bg-eros-pink transition-colors duration-300"
          >
            Add to Cart
          </button>
        </div>
      </div>

      <h3 className="font-body text-sm text-eros-heading font-normal uppercase tracking-wide">{product.name}</h3>
      <div className="flex items-center gap-2 mt-1">
        <span className="text-eros-heading text-sm font-medium">{formatPrice(product.price)}</span>
        {product.originalPrice && (
          <span className="text-eros-body text-sm line-through">{formatPrice(product.originalPrice)}</span>
        )}
      </div>
    </Link>
  );
}
