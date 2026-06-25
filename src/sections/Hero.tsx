import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import heroBg from "@/assets/images/hero-bg.png";

const AnimatedText = ({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) => (
  <span className={`inline-flex overflow-hidden ${className}`}>
    {text.split("").map((char, i) => (
      <motion.span
        key={i}
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, delay: delay + i * 0.03, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="inline-block"
      >
        {char === " " ? "\u00A0" : char}
      </motion.span>
    ))}
  </span>
);

const Hero = () => (
  <section className="relative min-h-[480px] h-screen flex items-end overflow-hidden">
    <img
      src={heroBg}
      alt="Hero background"
      className="absolute inset-0 w-full h-full object-cover"
      style={{ objectPosition: "30% 60%" }}
      width={1920}
      height={1280}
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

    <div className="relative z-10 w-full px-5 md:px-[70px] pb-[50px] md:pb-[70px] flex flex-col md:flex-row md:items-end justify-between gap-8">
      <div>
        <p className="font-heading font-medium text-white text-base md:text-lg lg:text-[22px] tracking-[1px] mb-2">
          <AnimatedText text="ELEVATE YOUR EVERYDAY STYLE" />
        </p>
        <h1 className="font-heading font-medium text-white uppercase leading-[0.9] text-[clamp(2.5rem,8vw,8rem)] -mb-2.5 -ml-1 tracking-normal">
          <AnimatedText text="UNIQUE WEAR" delay={0.31} />
        </h1>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-10"
        >
          <Link
            to="/shop"
            className="inline-block bg-white text-eros-heading px-8 py-4 font-body font-bold text-xs uppercase tracking-[0.1em] hover:bg-eros-pink hover:text-white transition-colors duration-300"
          >
            Shop Collection
          </Link>
        </motion.div>
      </div>

      <div className="hidden md:flex items-center gap-2 text-white mb-2">
        <span className="font-heading font-medium text-[17px]">Scroll Down</span>
        <motion.span
          animate={{ y: [-4, 6] }}
          transition={{ duration: 3, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
          className="text-xl"
        >
          ↓
        </motion.span>
      </div>
    </div>
  </section>
);

export default Hero;
