import { products } from "@/lib/data";
import ProductCard from "@/components/ProductCard";

const TrendingProducts = () => {
  // Use first 6 products for trending
  const trending = products.slice(0, 6);

  return (
    <section className="bg-white py-[50px]">
      <div className="px-5 md:px-[70px]">
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="font-heading font-medium text-[28px] md:text-[36px] lg:text-[42px] tracking-[-0.02em] text-eros-heading uppercase mb-3">
            Trending This Week
          </h2>
          <p className="text-eros-body text-sm max-w-md mx-auto">
            Discover our latest collection of premium clothing and accessories.
          </p>
        </div>

        {/* Products */}
        <div className="overflow-hidden group/marquee">
          <div className="flex gap-5 animate-marquee group-hover/marquee:[animation-play-state:paused]" style={{ width: "fit-content" }}>
            {/* First set */}
            {trending.map((p) => (
              <div key={p.id} className="w-[260px] md:w-[300px] flex-shrink-0">
                <ProductCard product={p} />
              </div>
            ))}
            {/* Second set for infinite scroll */}
            {trending.map((p) => (
              <div key={`dup-${p.id}`} className="w-[260px] md:w-[300px] flex-shrink-0">
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrendingProducts;
