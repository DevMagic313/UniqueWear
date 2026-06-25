import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import ProductCard from "@/components/ProductCard";
import { useStore } from "@/lib/store";
import { products } from "@/lib/data";
import { Heart } from "lucide-react";

export default function Wishlist() {
  const { wishlist } = useStore();
  const wishlistedProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="min-h-screen bg-eros-cream pt-24">
      <Header />
      <div className="px-5 md:px-[70px] py-[50px] min-h-[60vh]">
        <Breadcrumb items={[{ label: "Wishlist" }]} />
        <h1 className="font-heading font-medium text-4xl text-eros-heading uppercase mb-10" style={{ letterSpacing: "-0.02em" }}>My Wishlist</h1>

        {wishlistedProducts.length === 0 ? (
          <div className="bg-white p-12 border border-eros-heading/10 text-center max-w-4xl mx-auto">
            <Heart size={48} strokeWidth={1} className="text-eros-body/30 mx-auto mb-4" />
            <p className="text-eros-body text-sm mb-6">Your wishlist is currently empty.</p>
            <Link to="/shop" className="inline-block bg-eros-heading text-white px-8 py-4 font-body font-bold text-xs uppercase tracking-[0.1em] hover:bg-eros-pink transition-colors duration-300">
              Discover Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {wishlistedProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
