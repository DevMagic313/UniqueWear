const MarqueeItem = () => (
  <>
    <span className="font-heading font-medium uppercase text-eros-heading whitespace-nowrap" style={{ fontSize: "clamp(50px, 7vw, 100px)", letterSpacing: "-0.02em", marginTop: "-15px" }}>
      Unique Clothing Brand
    </span>
    <span className="text-eros-marquee-dot mx-[60px] text-base" style={{ marginTop: "13px" }}>●</span>
  </>
);

const Marquee = () => (
  <div className="overflow-hidden py-8 bg-eros-cream">
    <div className="animate-marquee flex items-center" style={{ width: "fit-content" }}>
      {Array.from({ length: 8 }).map((_, i) => (
        <MarqueeItem key={i} />
      ))}
    </div>
  </div>
);

export default Marquee;
