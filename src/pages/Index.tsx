import Header from "@/components/Header";
import Hero from "@/sections/Hero";
import TrendingProducts from "@/sections/TrendingProducts";
import Marquee from "@/sections/Marquee";
import Categories from "@/sections/Categories";
import PromoBanner from "@/sections/PromoBanner";
import NewArrivals from "@/sections/NewArrivals";
import Features from "@/sections/Features";
import AboutUs from "@/sections/AboutUs";
import Blog from "@/sections/Blog";
import FAQ from "@/sections/FAQ";
import Newsletter from "@/sections/Newsletter";
import Footer from "@/components/Footer";

const Index = () => (
  <div className="min-h-screen">
    <Header />
    <Hero />
    <Marquee />
    <TrendingProducts />
    <Categories />
    <PromoBanner />
    <NewArrivals />
    <Features />
    <AboutUs />
    <Blog />
    <FAQ />
    <Newsletter />
    <Footer />
  </div>
);

export default Index;
