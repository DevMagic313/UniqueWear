import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import ProductCard from "@/components/ProductCard";
import { products, categories as configCategories } from "@/lib/data";
import { Filter, X, ChevronDown } from "lucide-react";

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Read state from URL
  const activeCategory = searchParams.get("category") || "all";
  const sortBy = searchParams.get("sort") || "newest";
  const searchQuery = searchParams.get("search") || "";

  // Update URL helper
  const updateParams = (key: string, value: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (value === "all" || value === "newest" || value === "") {
      newParams.delete(key);
    } else {
      newParams.set(key, value);
    }
    setSearchParams(newParams);
  };

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (activeCategory !== "all") {
      result = result.filter(p => p.category === activeCategory);
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => p.name.toLowerCase().includes(q) || p.category.includes(q));
    }

    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;
      case "name":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "newest":
      default:
        // Assume default order is newest, or prioritize "New" badge
        result.sort((a, b) => {
          if (a.badge === "New" && b.badge !== "New") return -1;
          if (b.badge === "New" && a.badge !== "New") return 1;
          return 0;
        });
        break;
    }

    return result;
  }, [activeCategory, sortBy, searchQuery]);

  // Sidebar component for reuse in mobile drawer and desktop sidebar
  const SidebarContent = () => (
    <div className="space-y-10">
      <div>
        <h3 className="font-heading text-xl uppercase mb-4">Categories</h3>
        <ul className="space-y-3">
          <li>
            <button
              onClick={() => { updateParams("category", "all"); setIsMobileFilterOpen(false); }}
              className={`text-sm hover:text-eros-pink transition-colors ${activeCategory === "all" ? "font-bold text-eros-pink" : "text-eros-body"}`}
            >
              All Categories
            </button>
          </li>
          {configCategories.map(cat => (
            <li key={cat.slug}>
              <button
                onClick={() => { updateParams("category", cat.slug); setIsMobileFilterOpen(false); }}
                className={`text-sm hover:text-eros-pink transition-colors ${activeCategory === cat.slug ? "font-bold text-eros-pink" : "text-eros-body"}`}
              >
                {cat.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
      
      <div>
        <h3 className="font-heading text-xl uppercase mb-4">Price</h3>
        <ul className="space-y-3">
          <li><button className="text-sm text-eros-body hover:text-eros-pink transition-colors">Under $50</button></li>
          <li><button className="text-sm text-eros-body hover:text-eros-pink transition-colors">$50 - $100</button></li>
          <li><button className="text-sm text-eros-body hover:text-eros-pink transition-colors">$100 - $150</button></li>
          <li><button className="text-sm text-eros-body hover:text-eros-pink transition-colors">Over $150</button></li>
        </ul>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-eros-cream pt-24">
      <Header />
      <div className="px-5 md:px-[70px] py-[50px]">
        <Breadcrumb items={[{ label: "Shop" }]} />
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
          <div>
            <h1 className="font-heading font-medium text-4xl text-eros-heading uppercase mb-2" style={{ letterSpacing: "-0.02em" }}>
              {searchQuery ? `Search: ${searchQuery}` : activeCategory === "all" ? "Shop All" : configCategories.find(c => c.slug === activeCategory)?.name}
            </h1>
            <p className="text-sm text-eros-body">Showing {filteredProducts.length} results</p>
          </div>
          
          <div className="flex items-center gap-4 w-full md:w-auto">
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="md:hidden flex items-center gap-2 border border-eros-heading/20 px-4 py-2 text-sm font-body font-bold uppercase tracking-wider flex-1 justify-center"
            >
              <Filter size={16} /> Filters
            </button>
            
            <div className="relative flex-1 md:flex-initial">
              <select
                value={sortBy}
                onChange={(e) => updateParams("sort", e.target.value)}
                className="w-full md:w-[200px] appearance-none border border-eros-heading/20 bg-transparent px-4 py-2 text-sm font-body font-bold uppercase tracking-wider outline-none cursor-pointer"
              >
                <option value="newest">Sort by Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name: A to Z</option>
              </select>
              <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        <div className="flex gap-10">
          {/* Desktop Sidebar */}
          <aside className="hidden md:block w-[240px] flex-shrink-0">
            <SidebarContent />
          </aside>

          {/* Product Grid */}
          <div className="flex-1 min-w-0">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-20 bg-white border border-eros-heading/10">
                <p className="text-eros-body text-lg mb-4">No products found.</p>
                <button
                  onClick={() => { setSearchParams(new URLSearchParams()); }}
                  className="text-sm font-body font-bold uppercase tracking-[0.1em] text-eros-heading underline hover:text-eros-pink"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setIsMobileFilterOpen(false)} />
          <div className="relative w-[300px] max-w-[80vw] h-full bg-white p-6 overflow-y-auto">
            <div className="flex justify-between items-center mb-8">
              <h2 className="font-heading text-xl uppercase">Filters</h2>
              <button onClick={() => setIsMobileFilterOpen(false)}><X size={20} /></button>
            </div>
            <SidebarContent />
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
