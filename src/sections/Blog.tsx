import { Link } from "react-router-dom";
import blog1 from "@/assets/images/blog1.png";
import blog2 from "@/assets/images/blog2.png";

const posts = [
  { image: blog1, cat: "Fashion", date: "May 21, 2024", title: "Summer Styling Tips: Minimalist Wardrobe", offset: "pt-[3.3vw]" },
  { image: blog2, cat: "Style", date: "May 21, 2024", title: "Elevate Your Look with Essential Accessories", offset: "pt-[9.5vw]" },
];

const Blog = () => (
  <section className="bg-eros-cream px-5 md:px-[70px] py-[50px]">
    {/* Header */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
      <div className="max-w-[430px]">
        <p className="text-xs font-body font-bold uppercase tracking-[0.1em] text-eros-heading mb-2">Blog</p>
        <h2 className="font-heading font-medium text-2xl md:text-3xl text-eros-heading uppercase" style={{ letterSpacing: "-0.02em" }}>
          Check Our Recent Articles
        </h2>
      </div>
      <div className="pt-[35px]">
        <p className="text-eros-body text-sm leading-relaxed mb-4">
          Stay up to date with the latest fashion trends, styling tips, and new arrivals from UniqueWear. We share insights to help you build the perfect wardrobe.
        </p>
        <p className="text-eros-body text-sm leading-relaxed">
          Explore our editorials and discover how to effortlessly combine our pieces for any occasion.
        </p>
      </div>
    </div>

    {/* Posts */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {posts.map((post, i) => (
        <div key={i} className={`${post.offset}`}>
          <Link to={`/shop`} className="block group">
            <div className="overflow-hidden mb-4">
              <img src={post.image} alt={post.title} className="w-full object-cover group-hover:scale-105 transition-transform duration-700" style={{ aspectRatio: "650/900" }} loading="lazy" />
            </div>
            <div className="flex items-center gap-2 text-xs text-eros-body mb-2">
              <span className="font-body font-bold uppercase text-eros-heading">— {post.cat}</span>
              <span>·</span>
              <span>{post.date}</span>
            </div>
            <h4 className="font-heading font-medium text-lg md:text-xl text-eros-heading uppercase group-hover:text-eros-pink transition-colors duration-300" style={{ letterSpacing: "-0.02em" }}>
              {post.title}
            </h4>
          </Link>
        </div>
      ))}
    </div>
  </section>
);

export default Blog;
