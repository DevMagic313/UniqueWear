import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import ProductCard from "@/components/ProductCard";
import { getProductBySlug, getRelatedProducts, formatPrice } from "@/lib/data";
import { useStore } from "@/lib/store";
import { Heart, Minus, Plus, Truck, RotateCcw, Shield } from "lucide-react";
import { toast } from "sonner";

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug || "");
  const related = product ? getRelatedProducts(product) : [];
  const { addToCart, toggleWishlist, isInWishlist } = useStore();

  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] || "");
  const [selectedColor, setSelectedColor] = useState(product?.colors[0]?.name || "");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"description" | "details" | "shipping">("description");

  if (!product) {
    return (
      <div className="min-h-screen bg-eros-cream pt-24">
        <Header />
        <div className="px-5 md:px-[70px] py-[50px] text-center">
          <h1 className="font-heading text-4xl text-eros-heading uppercase mb-4">Product Not Found</h1>
          <p className="text-eros-body text-sm mb-8">The product you're looking for doesn't exist or has been removed.</p>
          <Link to="/shop" className="inline-block bg-eros-heading text-white px-8 py-4 font-body font-bold text-xs uppercase tracking-[0.1em] hover:bg-eros-pink transition-colors duration-300">
            Back to Shop
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const wishlisted = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor);
    toast.success(`${product.name} added to cart`);
  };

  return (
    <div className="min-h-screen bg-eros-cream pt-24">
      <Header />
      <div className="px-5 md:px-[70px] py-[50px]">
        <Breadcrumb items={[{ label: "Shop", href: "/shop" }, { label: product.name }]} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Image */}
          <div className={`relative aspect-[450/563] ${product.color} overflow-hidden`}>
            <img src={product.image} alt={product.name} className="absolute inset-0 w-full h-full object-cover" />
            {product.badge && (
              <span className={`absolute top-6 left-6 z-10 px-4 py-1.5 text-xs font-body font-bold uppercase tracking-wider text-white ${
                product.badge === "Sale" ? "bg-red-500" : product.badge === "New" ? "bg-eros-heading" : "bg-eros-pink"
              }`}>
                {product.badge}
              </span>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col">
            <h1 className="font-heading font-medium text-3xl md:text-4xl text-eros-heading uppercase mb-4" style={{ letterSpacing: "-0.02em" }}>
              {product.name}
            </h1>

            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl font-heading text-eros-heading">{formatPrice(product.price)}</span>
              {product.originalPrice && (
                <span className="text-lg text-eros-body line-through">{formatPrice(product.originalPrice)}</span>
              )}
              {product.originalPrice && (
                <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 uppercase">
                  Save {Math.round((1 - product.price / product.originalPrice) * 100)}%
                </span>
              )}
            </div>

            <p className="text-eros-body text-sm leading-relaxed mb-8">{product.description}</p>

            {/* Colors */}
            <div className="mb-6">
              <p className="text-xs font-body font-bold uppercase tracking-[0.1em] text-eros-heading mb-3">
                Color: <span className="font-normal text-eros-body">{selectedColor}</span>
              </p>
              <div className="flex gap-2">
                {product.colors.map(c => (
                  <button
                    key={c.name}
                    onClick={() => setSelectedColor(c.name)}
                    className={`w-8 h-8 rounded-full border-2 transition-all duration-200 ${
                      selectedColor === c.name ? "border-eros-heading scale-110" : "border-transparent hover:border-eros-body/30"
                    }`}
                    style={{ backgroundColor: c.hex }}
                    title={c.name}
                  />
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div className="mb-8">
              <p className="text-xs font-body font-bold uppercase tracking-[0.1em] text-eros-heading mb-3">Size</p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map(s => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`min-w-[44px] h-11 px-4 border text-xs font-body font-bold uppercase tracking-wider transition-all duration-200 ${
                      selectedSize === s
                        ? "border-eros-heading bg-eros-heading text-white"
                        : "border-eros-heading/20 text-eros-heading hover:border-eros-heading"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity + Add to Cart */}
            <div className="flex gap-3 mb-6">
              <div className="flex items-center border border-eros-heading/20">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="w-11 h-11 flex items-center justify-center text-eros-heading hover:bg-eros-heading/5 transition-colors">
                  <Minus size={14} />
                </button>
                <span className="w-11 h-11 flex items-center justify-center text-sm font-body font-bold text-eros-heading">{quantity}</span>
                <button onClick={() => setQuantity(q => q + 1)} className="w-11 h-11 flex items-center justify-center text-eros-heading hover:bg-eros-heading/5 transition-colors">
                  <Plus size={14} />
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-eros-heading text-white font-body font-bold text-xs uppercase tracking-[0.1em] hover:bg-eros-pink transition-colors duration-300"
              >
                Add to Cart
              </button>
              <button
                onClick={() => { toggleWishlist(product.id); toast.success(wishlisted ? "Removed from wishlist" : "Added to wishlist"); }}
                className={`w-11 h-11 border flex items-center justify-center transition-colors duration-300 ${
                  wishlisted ? "border-eros-pink bg-eros-pink text-white" : "border-eros-heading/20 text-eros-heading hover:border-eros-pink hover:text-eros-pink"
                }`}
              >
                <Heart size={18} strokeWidth={1.5} fill={wishlisted ? "currentColor" : "none"} />
              </button>
            </div>

            {/* Stock */}
            <p className={`text-xs font-body font-bold uppercase tracking-wider mb-8 ${product.inStock ? "text-green-600" : "text-red-500"}`}>
              {product.inStock ? "● In Stock" : "● Out of Stock"}
            </p>

            {/* Features */}
            <div className="border-t border-eros-heading/10 pt-6 space-y-3">
              {[
                { icon: Truck, text: "Free shipping on orders over $100" },
                { icon: RotateCcw, text: "30-day free returns" },
                { icon: Shield, text: "2-year quality guarantee" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3 text-xs text-eros-body">
                  <Icon size={16} strokeWidth={1.5} className="text-eros-heading flex-shrink-0" />
                  {text}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-16">
          <div className="flex border-b border-eros-heading/10">
            {(["description", "details", "shipping"] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-4 text-xs font-body font-bold uppercase tracking-[0.1em] transition-colors duration-200 border-b-2 -mb-[1px] ${
                  activeTab === tab ? "border-eros-heading text-eros-heading" : "border-transparent text-eros-body hover:text-eros-heading"
                }`}
              >
                {tab === "details" ? "Specifications" : tab}
              </button>
            ))}
          </div>
          <div className="py-8 text-sm text-eros-body leading-relaxed max-w-3xl">
            {activeTab === "description" && <p>{product.description}</p>}
            {activeTab === "details" && (
              <table className="w-full text-left">
                <tbody className="divide-y divide-eros-heading/10">
                  <tr><td className="py-3 font-bold text-eros-heading w-40">Category</td><td className="py-3 capitalize">{product.category}</td></tr>
                  <tr><td className="py-3 font-bold text-eros-heading">Available Sizes</td><td className="py-3">{product.sizes.join(", ")}</td></tr>
                  <tr><td className="py-3 font-bold text-eros-heading">Colors</td><td className="py-3">{product.colors.map(c => c.name).join(", ")}</td></tr>
                  <tr><td className="py-3 font-bold text-eros-heading">Material</td><td className="py-3">Premium quality blend</td></tr>
                </tbody>
              </table>
            )}
            {activeTab === "shipping" && (
              <div className="space-y-4">
                <p>Free standard shipping on all orders over $100. Standard delivery takes 3-5 business days.</p>
                <p>Express shipping is available at checkout for $12.99 with 1-2 business day delivery.</p>
                <p>We accept returns within 30 days of purchase. Items must be unworn with tags attached.</p>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="font-heading font-medium text-2xl md:text-3xl text-eros-heading uppercase mb-8" style={{ letterSpacing: "-0.02em" }}>
              You May Also Like
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
