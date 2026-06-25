import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, Search, X, Menu, ChevronDown, Heart } from "lucide-react";
import { useStore } from "@/lib/store";

const GridIcon = ({ className = "" }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 21 21" className={className}>
    {[0, 8, 16].map(row =>
      [0, 8, 16].map(col => (
        <circle key={`${row}-${col}`} cx={col + 2.5} cy={row + 2.5} r={1.75} fill="none" stroke="currentColor" strokeWidth={1.5} />
      ))
    )}
  </svg>
);

type MenuItem = {
  label: string;
  href?: string;
  children?: MenuItem[];
};

const menuItems: MenuItem[] = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  {
    label: "Categories",
    children: [
      { label: "Men's Wear", href: "/shop?category=men" },
      { label: "Women's Wear", href: "/shop?category=women" },
      { label: "Accessories", href: "/shop?category=accessories" },
    ],
  },
  { label: "About", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

const DesktopDropdown = ({ item }: { item: MenuItem }) => {
  const [open, setOpen] = useState(false);
  const timeout = useRef<ReturnType<typeof setTimeout>>();

  const enter = () => { clearTimeout(timeout.current); setOpen(true); };
  const leave = () => { timeout.current = setTimeout(() => setOpen(false), 150); };

  useEffect(() => () => clearTimeout(timeout.current), []);

  if (!item.children) {
    return (
      <Link to={item.href || "#"} className="font-body font-bold text-sm tracking-[0.02em] text-white/90 hover:text-white transition-colors duration-300 uppercase whitespace-nowrap">
        {item.label}
      </Link>
    );
  }

  return (
    <div className="relative" onMouseEnter={enter} onMouseLeave={leave}>
      <button className="font-body font-bold text-sm tracking-[0.02em] text-white/90 hover:text-white transition-colors duration-300 uppercase whitespace-nowrap flex items-center gap-1">
        {item.label}
      </button>
      {open && (
        <div className="absolute top-full left-0 pt-2 z-50" onMouseEnter={enter} onMouseLeave={leave}>
          <ul className="bg-eros-dark-light min-w-[220px] py-2 shadow-xl">
            {item.children.map(child => (
              <li key={child.label}>
                <Link to={child.href || "#"} className="block px-5 py-2.5 text-sm text-white/70 hover:text-white hover:bg-white/5 transition-colors duration-200">
                  {child.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

const MobileAccordion = ({ item, depth = 0, onClick }: { item: MenuItem; depth?: number; onClick: () => void }) => {
  const [open, setOpen] = useState(false);

  if (!item.children) {
    return (
      <Link onClick={onClick} to={item.href || "#"} className="block py-3 font-body text-sm text-white/80 uppercase border-b border-white/10" style={{ paddingLeft: depth * 16 + 20 }}>
        {item.label}
      </Link>
    );
  }

  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-3 font-body font-bold text-sm text-white/90 uppercase border-b border-white/10"
        style={{ paddingLeft: depth * 16 + 20, paddingRight: 20 }}
      >
        {item.label}
        <ChevronDown size={14} className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      {open && item.children.map(child => (
        <MobileAccordion key={child.label} item={child} depth={depth + 1} onClick={onClick} />
      ))}
    </div>
  );
};

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { cartCount, wishlistCount, setCartSidebarOpen, setSearchOpen } = useStore();

  return (
    <header className="absolute top-0 left-0 right-0 z-50" style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0) 100%)" }}>
      <div className="flex items-center justify-between px-5 py-5 md:px-[70px] md:py-[25px]">
        {/* Left nav - desktop */}
        <nav className="hidden md:flex items-center gap-7 w-1/3">
          {menuItems.map(item => (
            <DesktopDropdown key={item.label} item={item} />
          ))}
        </nav>

        {/* Logo */}
        <div className="md:w-1/3 flex md:justify-center">
          <Link to="/" className="flex items-center justify-center">
            <span className="font-heading font-bold text-2xl text-white tracking-widest uppercase">UniqueWear</span>
          </Link>
        </div>

        {/* Right icons */}
        <div className="flex items-center gap-4 md:w-1/3 md:justify-end">
          <button onClick={() => setSearchOpen(true)} className="text-white hover:text-white/80 transition-colors duration-300">
            <Search size={20} strokeWidth={1.5} />
          </button>
          <Link to="/wishlist" className="hidden md:block text-white hover:text-white/80 transition-colors duration-300 relative">
            <Heart size={20} strokeWidth={1.5} />
            {wishlistCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-eros-pink text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                {wishlistCount}
              </span>
            )}
          </Link>
          <button onClick={() => setCartSidebarOpen(true)} className="text-white hover:text-white/80 transition-colors duration-300 relative">
            <ShoppingBag size={20} strokeWidth={1.5} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-eros-pink text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </button>
          <button className="hidden md:block text-white hover:text-white/80 transition-colors duration-300">
            <GridIcon />
          </button>
          <button className="md:hidden text-white" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav className="md:hidden bg-eros-dark-light max-h-[70vh] overflow-y-auto">
          {menuItems.map(item => (
            <MobileAccordion key={item.label} item={item} onClick={() => setMobileOpen(false)} />
          ))}
          <div className="px-5 py-4 border-t border-white/10 flex gap-4">
            <Link to="/wishlist" onClick={() => setMobileOpen(false)} className="flex items-center gap-2 text-white text-sm font-body uppercase">
              <Heart size={16} /> Wishlist ({wishlistCount})
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
