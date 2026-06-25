import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-eros-cream flex flex-col">
      <Header />
      <div className="flex-1 flex items-center justify-center py-32 px-5">
        <div className="text-center max-w-lg">
          <h1 className="font-heading font-medium text-[clamp(4rem,10vw,8rem)] leading-none text-eros-heading uppercase mb-4" style={{ letterSpacing: "-0.02em" }}>
            404
          </h1>
          <h2 className="font-heading text-2xl md:text-3xl uppercase mb-6">Page Not Found</h2>
          <p className="text-eros-body text-sm leading-relaxed mb-10">
            The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
          </p>
          <Link
            to="/"
            className="inline-block bg-eros-heading text-white px-8 py-4 font-body font-bold text-xs uppercase tracking-[0.1em] hover:bg-eros-pink transition-colors duration-300"
          >
            Return to Homepage
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}
