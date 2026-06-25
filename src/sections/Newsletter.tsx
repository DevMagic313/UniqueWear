import { Link } from "react-router-dom";
import { Mail } from "lucide-react";

const Newsletter = () => (
  <section className="py-[50px] bg-eros-cream relative overflow-hidden">
    <div className="flex justify-center">
      <div className="w-full max-w-[430px] px-5 text-center relative z-10">
        <div className="flex items-center border border-eros-heading/20 bg-white">
          <input
            type="email"
            placeholder="Enter Your Email Address"
            className="flex-1 px-4 py-3 text-sm font-body text-eros-heading bg-transparent outline-none placeholder:text-eros-body"
          />
          <button className="px-4 py-3 flex items-center gap-2 text-sm font-body font-bold uppercase tracking-wider text-eros-heading hover:text-eros-pink transition-colors duration-300">
            <Mail size={16} /> Subscribe
          </button>
        </div>
        <label className="flex items-center justify-center gap-2 mt-3 text-xs text-eros-body">
          <input type="checkbox" className="accent-eros-pink" />
          <span>I agree to the <Link to="/privacy" className="underline hover:text-eros-pink transition-colors">Privacy Policy</Link>.</span>
        </label>
      </div>
    </div>
    {/* Background heading */}
    <h2
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-heading font-normal uppercase pointer-events-none select-none"
      style={{ fontSize: "clamp(50px, 9.7vw, 150px)", letterSpacing: "-0.03em", color: "#F1EEE9" }}
    >
      Newsletter
    </h2>
  </section>
);

export default Newsletter;
