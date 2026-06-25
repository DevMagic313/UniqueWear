import { Link } from "react-router-dom";
import promoBg from "@/assets/images/promo.png";

const PromoBanner = () => (
  <section className="relative min-h-[400px] md:min-h-[500px] flex items-center overflow-hidden">
    <img src={promoBg} alt="Promo" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
    <div className="absolute inset-0 bg-black/30" />
    <div className="relative z-10 px-5 md:px-[70px] py-[11.3vw]">
      <p className="text-white/80 text-xs font-body font-bold uppercase tracking-[0.1em] mb-4">
        New Collection Arrival
      </p>
      <h2 className="text-white font-heading font-medium uppercase text-2xl md:text-4xl lg:text-5xl max-w-lg leading-tight mb-6" style={{ letterSpacing: "-0.02em" }}>
        Discover Your Unique Style
      </h2>
      <Link
        to="/shop"
        className="inline-block border border-white text-white font-body font-bold text-xs uppercase tracking-[0.1em] px-8 py-4 hover:bg-white hover:text-eros-heading transition-colors duration-300"
      >
        View Details
      </Link>
    </div>
  </section>
);

export default PromoBanner;
