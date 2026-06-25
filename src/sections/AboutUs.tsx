import about1 from "@/assets/images/about1.png";
import about2 from "@/assets/images/about2.png";

const AboutUs = () => (
  <section className="bg-eros-cream">
    {/* Images */}
    <div className="flex flex-col md:flex-row">
      <div className="md:w-1/3">
        <img src={about1} alt="About us" className="w-full h-full object-cover" style={{ aspectRatio: "1090/844" }} loading="lazy" />
      </div>
      <div className="md:w-2/3">
        <img src={about2} alt="Products" className="w-full h-full object-cover" style={{ aspectRatio: "1205/725" }} loading="lazy" />
      </div>
    </div>

    {/* Text */}
    <div className="px-5 md:px-[70px] py-[50px]">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <p className="text-xs font-body font-bold uppercase tracking-[0.1em] text-eros-heading mb-2">Welcome to UniqueWear</p>
          <h2 className="font-heading font-medium text-3xl md:text-4xl text-eros-heading uppercase" style={{ letterSpacing: "-0.02em" }}>About Us</h2>
        </div>
        <div>
          <div className="w-full h-[2px] bg-eros-heading mb-6" />
          <p className="text-eros-body text-sm leading-relaxed">
            UniqueWear is a modern clothing brand dedicated to providing high-quality, minimalist fashion for everyone. We believe that style should be effortless and accessible.
          </p>
        </div>
        <div>
          <div className="w-full h-[2px] bg-eros-heading mb-6" />
          <p className="text-eros-body text-sm leading-relaxed">
            Our collections are designed with care, focusing on premium fabrics, sustainable practices, and timeless silhouettes. Discover your unique style with us.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default AboutUs;
