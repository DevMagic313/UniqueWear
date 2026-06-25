import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AboutUs from "@/sections/AboutUs";

const About = () => {
  return (
    <div className="min-h-screen bg-eros-cream pt-24">
      <Header />
      <div className="py-[50px]">
        <div className="px-5 md:px-[70px] text-center mb-10">
          <h1 className="font-heading font-medium text-4xl text-eros-heading uppercase" style={{ letterSpacing: "-0.02em" }}>Our Story</h1>
        </div>
        <AboutUs />
      </div>
      <Footer />
    </div>
  );
};

export default About;
