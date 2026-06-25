import { Link } from "react-router-dom";
import catWomen from "@/assets/images/cat-women.png";
import catMen from "@/assets/images/cat-men.png";
import catAccessories from "@/assets/images/cat-accessories.png";

const categories = [
  { name: "For Women", slug: "women", image: catWomen },
  { name: "For Men", slug: "men", image: catMen },
  { name: "Accessories", slug: "accessories", image: catAccessories },
];

const Categories = () => (
  <section className="px-5 md:px-[70px] py-[50px] bg-eros-cream">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {categories.map((cat) => (
        <Link key={cat.name} to={`/shop?category=${cat.slug}`} className="group relative overflow-hidden block" style={{ aspectRatio: "650/572" }}>
          <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />
          <div className="absolute bottom-6 left-6">
            <h6 className="text-white font-heading text-lg font-medium uppercase">{cat.name}</h6>
            <span className="text-white/0 group-hover:text-white/80 text-sm font-body transition-colors duration-300 mt-1 block">
              Shop Now →
            </span>
          </div>
        </Link>
      ))}
    </div>
  </section>
);

export default Categories;
