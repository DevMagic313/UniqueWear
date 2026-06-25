import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

type Crumb = { label: string; href?: string };

export default function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-body text-eros-body mb-6">
      <Link to="/" className="hover:text-eros-heading transition-colors">Home</Link>
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1.5">
          <ChevronRight size={12} className="text-eros-body/50" />
          {item.href ? (
            <Link to={item.href} className="hover:text-eros-heading transition-colors">{item.label}</Link>
          ) : (
            <span className="text-eros-heading font-medium">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
