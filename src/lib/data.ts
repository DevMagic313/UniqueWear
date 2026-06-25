import prod1 from "@/assets/images/prod1.png";
import prod2 from "@/assets/images/prod2.png";
import prod3 from "@/assets/images/prod3.png";
import prod4 from "@/assets/images/prod4.png";
import prod5 from "@/assets/images/prod5.png";
import prod6 from "@/assets/images/prod6.png";
import prod7 from "@/assets/images/prod7.png";

export type Product = {
  id: number;
  slug: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  color: string;
  category: "women" | "men" | "accessories";
  badge?: "New" | "Sale" | "Bestseller";
  sizes: string[];
  colors: { name: string; hex: string }[];
  description: string;
  inStock: boolean;
};

export const products: Product[] = [
  {
    id: 1, slug: "classic-white-tee", name: "Classic White Tee", price: 74, image: prod1,
    color: "bg-[#e8c8b8]", category: "men", badge: "Bestseller", sizes: ["S", "M", "L", "XL"],
    colors: [{ name: "White", hex: "#FFFFFF" }, { name: "Black", hex: "#222222" }],
    description: "A wardrobe essential crafted from 100% organic cotton. This classic white tee features a relaxed fit, reinforced collar, and premium stitching that keeps its shape wash after wash.",
    inStock: true,
  },
  {
    id: 2, slug: "denim-jacket", name: "Denim Jacket", price: 55, originalPrice: 85, image: prod2,
    color: "bg-[#9b7fbf]", category: "men", badge: "Sale", sizes: ["S", "M", "L", "XL"],
    colors: [{ name: "Indigo", hex: "#3F51B5" }, { name: "Light Wash", hex: "#90CAF9" }],
    description: "A timeless denim jacket cut from heavyweight 12oz selvedge denim. Features brass button closures, dual chest pockets, and a tailored silhouette that works over any outfit.",
    inStock: true,
  },
  {
    id: 3, slug: "summer-dress", name: "Summer Dress", price: 64, image: prod3,
    color: "bg-[#e8ddd4]", category: "women", badge: "New", sizes: ["XS", "S", "M", "L"],
    colors: [{ name: "Ivory", hex: "#FFFFF0" }, { name: "Blush", hex: "#FFB6C1" }],
    description: "A flowing summer dress in lightweight linen blend. Features a flattering A-line cut, adjustable waist tie, and subtle pleating that moves beautifully in the breeze.",
    inStock: true,
  },
  {
    id: 4, slug: "minimalist-hoodie", name: "Minimalist Hoodie", price: 94, image: prod4,
    color: "bg-[#f0b4b4]", category: "men", sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [{ name: "Charcoal", hex: "#333333" }, { name: "Oatmeal", hex: "#D4C5A9" }, { name: "Sage", hex: "#9CAF88" }],
    description: "Ultra-soft French terry hoodie with a minimalist aesthetic. Features a kangaroo pocket, ribbed cuffs, and a double-lined hood for everyday comfort and understated style.",
    inStock: true,
  },
  {
    id: 5, slug: "leather-sneakers", name: "Leather Sneakers", price: 129, image: prod5,
    color: "bg-[#f5c6d0]", category: "accessories", badge: "Bestseller", sizes: ["38", "39", "40", "41", "42", "43", "44"],
    colors: [{ name: "White", hex: "#FFFFFF" }, { name: "Black", hex: "#222222" }],
    description: "Handcrafted leather sneakers with a cushioned insole and vulcanized rubber outsole. Premium full-grain leather upper develops a unique patina with wear.",
    inStock: true,
  },
  {
    id: 6, slug: "leather-handbag", name: "Leather Handbag", price: 49, originalPrice: 79, image: prod6,
    color: "bg-[#ebc4c4]", category: "accessories", badge: "Sale", sizes: ["One Size"],
    colors: [{ name: "Tan", hex: "#D2B48C" }, { name: "Black", hex: "#222222" }],
    description: "A structured leather handbag with gold-tone hardware. Features interior zip pocket, magnetic snap closure, and an adjustable crossbody strap for versatile styling.",
    inStock: true,
  },
  {
    id: 7, slug: "winter-coat", name: "Winter Coat", price: 199, image: prod7,
    color: "bg-[#dcdcdc]", category: "women", badge: "New", sizes: ["XS", "S", "M", "L", "XL"],
    colors: [{ name: "Camel", hex: "#C19A6B" }, { name: "Charcoal", hex: "#333333" }],
    description: "A luxurious double-breasted winter coat in Italian wool blend. Features a classic notch lapel, back vent, and satin lining for effortless warmth and sophistication.",
    inStock: true,
  },
  {
    id: 8, slug: "stylish-sunglasses", name: "Stylish Sunglasses", price: 89, image: prod1,
    color: "bg-[#e8c8b8]", category: "accessories", sizes: ["One Size"],
    colors: [{ name: "Tortoise", hex: "#8B4513" }, { name: "Black", hex: "#222222" }],
    description: "Acetate frame sunglasses with polarized UV400 lenses. Features spring hinges for a comfortable fit and a timeless silhouette inspired by vintage eyewear.",
    inStock: true,
  },
  {
    id: 9, slug: "tailored-chinos", name: "Tailored Chinos", price: 79, image: prod2,
    color: "bg-[#9b7fbf]", category: "men", badge: "New", sizes: ["28", "30", "32", "34", "36"],
    colors: [{ name: "Navy", hex: "#1B2A4A" }, { name: "Khaki", hex: "#C3B091" }, { name: "Olive", hex: "#556B2F" }],
    description: "Impeccably tailored chinos in stretch cotton twill. Features a mid-rise waist, tapered leg, and clean front for a polished look from office to evening.",
    inStock: true,
  },
  {
    id: 10, slug: "premium-boots", name: "Premium Boots", price: 159, originalPrice: 199, image: prod3,
    color: "bg-[#e8ddd4]", category: "accessories", badge: "Sale", sizes: ["38", "39", "40", "41", "42", "43"],
    colors: [{ name: "Cognac", hex: "#834333" }, { name: "Black", hex: "#222222" }],
    description: "Full-grain leather Chelsea boots with a Goodyear-welted sole. Features elastic side panels, pull tab, and a stacked leather heel for timeless rugged elegance.",
    inStock: true,
  },
  {
    id: 11, slug: "wool-scarf", name: "Wool Scarf", price: 39, image: prod4,
    color: "bg-[#f0b4b4]", category: "accessories", badge: "Bestseller", sizes: ["One Size"],
    colors: [{ name: "Camel", hex: "#C19A6B" }, { name: "Grey", hex: "#808080" }, { name: "Burgundy", hex: "#800020" }],
    description: "A sumptuously soft merino wool scarf with hand-finished fringe edges. Lightweight yet warm, perfect for layering through the cooler seasons.",
    inStock: true,
  },
  {
    id: 12, slug: "knit-beanie", name: "Knit Beanie", price: 29, image: prod5,
    color: "bg-[#f5c6d0]", category: "accessories", badge: "New", sizes: ["One Size"],
    colors: [{ name: "Black", hex: "#222222" }, { name: "Cream", hex: "#FFFDD0" }, { name: "Forest", hex: "#228B22" }],
    description: "A ribbed knit beanie in soft cashmere blend yarn. Features a fold-over cuff and a relaxed fit that flatters every face shape.",
    inStock: true,
  },
];

export const categories = [
  { slug: "women", name: "For Women" },
  { slug: "men", name: "For Men" },
  { slug: "accessories", name: "Accessories" },
] as const;

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products.filter(p => p.category === product.category && p.id !== product.id).slice(0, limit);
}

export function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}
