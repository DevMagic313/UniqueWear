import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Youtube } from "lucide-react";

const Footer = () => (
  <footer className="bg-white">
    <div className="px-5 md:px-[70px] py-[80px]">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <Link to="/" className="inline-block mb-6">
            <span className="font-heading font-bold text-2xl text-eros-heading tracking-widest uppercase">UniqueWear</span>
          </Link>
          <p className="text-eros-body text-sm leading-relaxed mb-6">
            UniqueWear provides minimalist, high-quality fashion for those who appreciate understated elegance. Elevate your everyday style with our carefully curated collections.
          </p>
          <div className="flex items-center gap-4">
            {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
              <a key={i} href="https://example.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-eros-heading/20 flex items-center justify-center text-eros-heading hover:bg-eros-heading hover:text-white transition-colors duration-300">
                <Icon size={16} strokeWidth={1.5} />
              </a>
            ))}
          </div>
        </div>

        {/* Links 1 */}
        <div>
          <h4 className="font-heading font-medium text-lg text-eros-heading uppercase mb-6" style={{ letterSpacing: "-0.02em" }}>Shop</h4>
          <ul className="space-y-4">
            {["New Arrivals", "Women's Collection", "Men's Collection", "Accessories", "Best Sellers"].map((link) => (
              <li key={link}>
                <Link to="/shop" className="text-eros-body text-sm hover:text-eros-pink transition-colors duration-300">
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Links 2 */}
        <div>
          <h4 className="font-heading font-medium text-lg text-eros-heading uppercase mb-6" style={{ letterSpacing: "-0.02em" }}>Company</h4>
          <ul className="space-y-4">
            {[
              { label: "About Us", href: "/about" },
              { label: "Contact Us", href: "/contact" },
              { label: "Track Your Order", href: "/track" },
              { label: "Privacy Policy", href: "/privacy" },
              { label: "Terms & Conditions", href: "/privacy" },
            ].map(({ label, href }) => (
              <li key={label}>
                <Link to={href} className="text-eros-body text-sm hover:text-eros-pink transition-colors duration-300">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-heading font-medium text-lg text-eros-heading uppercase mb-6" style={{ letterSpacing: "-0.02em" }}>Contact Info</h4>
          <ul className="space-y-4 text-eros-body text-sm">
            <li>
              <strong className="block text-eros-heading font-body font-bold text-xs uppercase tracking-wider mb-1">Address:</strong>
              123 Fashion Avenue, Suite 100, New York, NY 10001
            </li>
            <li>
              <strong className="block text-eros-heading font-body font-bold text-xs uppercase tracking-wider mb-1">Phone:</strong>
              +1 (555) 123-4567
            </li>
            <li>
              <strong className="block text-eros-heading font-body font-bold text-xs uppercase tracking-wider mb-1">Email:</strong>
              hello@uniquewear.com
            </li>
            <li>
              <strong className="block text-eros-heading font-body font-bold text-xs uppercase tracking-wider mb-1">Working Days/Hours:</strong>
              Mon - Sun / 9:00 AM - 8:00 PM
            </li>
          </ul>
        </div>
      </div>
    </div>
    <div className="border-t border-eros-heading/10 py-6 px-5 md:px-[70px] flex flex-col md:flex-row items-center justify-between gap-4">
      <p className="text-eros-body text-xs">
        © {new Date().getFullYear()} UniqueWear. All Rights Reserved.
      </p>
      <div className="flex gap-4">
        {/* Placeholder for payment icons */}
        <div className="flex gap-2">
          {["Visa", "MasterCard", "PayPal", "Amex"].map((card) => (
            <span key={card} className="px-2 py-1 bg-eros-cream text-[10px] font-bold uppercase text-eros-heading rounded-sm">{card}</span>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
