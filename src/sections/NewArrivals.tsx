import { products } from "@/lib/data";
import ProductCard from "@/components/ProductCard";

const NewArrivals = () => {
  const newProducts = products.filter(p => p.badge === "New").slice(0, 4);

  return (
    <section className="bg-eros-cream py-[50px]">
      <div className="px-5 md:px-[70px]">
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="font-heading font-medium text-[28px] md:text-[36px] lg:text-[42px] tracking-[-0.02em] text-eros-heading uppercase mb-3">
            New Arrivals
          </h2>
          <p className="text-eros-body text-sm max-w-md mx-auto">
            Fresh styles just added to our collection. Shop the latest trends before they're gone.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {newProducts.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewArrivals;
