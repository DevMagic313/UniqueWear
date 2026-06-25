import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { X, Search } from "lucide-react";
import { useStore } from "@/lib/store";
import { products, formatPrice } from "@/lib/data";

export default function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useStore();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const results = query.length >= 2
    ? products.filter(p => p.name.toLowerCase().includes(query.toLowerCase()) || p.category.includes(query.toLowerCase()))
    : [];

  useEffect(() => {
    if (searchOpen) {
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [searchOpen]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") setSearchOpen(false); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [setSearchOpen]);

  if (!searchOpen) return null;

  return (
    <div className="fixed inset-0 z-[80] bg-white/98 backdrop-blur-sm flex flex-col">
      <div className="flex items-center justify-between px-5 md:px-[70px] py-6 border-b border-eros-heading/10">
        <span className="font-heading text-lg uppercase">Search</span>
        <button onClick={() => setSearchOpen(false)} className="text-eros-heading hover:text-eros-pink transition-colors">
          <X size={22} />
        </button>
      </div>

      <div className="px-5 md:px-[70px] py-8">
        <div className="relative max-w-2xl mx-auto">
          <Search size={18} className="absolute left-0 top-1/2 -translate-y-1/2 text-eros-body" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search products..."
            className="w-full pl-8 pr-4 py-4 border-b-2 border-eros-heading bg-transparent text-lg font-body text-eros-heading outline-none placeholder:text-eros-body/50"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 md:px-[70px] pb-8">
        {query.length >= 2 && results.length === 0 && (
          <div className="text-center py-16">
            <p className="text-eros-body text-sm">No products found for "{query}"</p>
          </div>
        )}

        {results.length > 0 && (
          <div className="max-w-2xl mx-auto">
            <p className="text-xs text-eros-body font-bold uppercase tracking-wider mb-6">{results.length} result{results.length !== 1 ? "s" : ""}</p>
            <div className="space-y-4">
              {results.slice(0, 8).map(p => (
                <Link
                  key={p.id}
                  to={`/product/${p.slug}`}
                  onClick={() => setSearchOpen(false)}
                  className="flex items-center gap-4 p-3 hover:bg-eros-heading/5 transition-colors group"
                >
                  <div className={`w-16 h-20 ${p.color} overflow-hidden flex-shrink-0`}>
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h3 className="font-body text-sm text-eros-heading uppercase tracking-wide group-hover:text-eros-pink transition-colors">{p.name}</h3>
                    <p className="text-sm text-eros-body mt-0.5">{formatPrice(p.price)}</p>
                  </div>
                </Link>
              ))}
            </div>
            {results.length > 8 && (
              <Link
                to={`/shop?search=${encodeURIComponent(query)}`}
                onClick={() => setSearchOpen(false)}
                className="block mt-6 text-center text-xs font-body font-bold uppercase tracking-[0.1em] text-eros-heading underline hover:text-eros-pink"
              >
                View all {results.length} results
              </Link>
            )}
          </div>
        )}

        {query.length < 2 && (
          <div className="max-w-2xl mx-auto">
            <p className="text-xs text-eros-body font-bold uppercase tracking-wider mb-6">Popular Searches</p>
            <div className="flex flex-wrap gap-2">
              {["Jacket", "Dress", "Sneakers", "Hoodie", "Accessories"].map(term => (
                <button
                  key={term}
                  onClick={() => setQuery(term)}
                  className="px-4 py-2 border border-eros-heading/20 text-xs font-body text-eros-heading hover:border-eros-heading transition-colors"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
