import { useState } from "react";
import faqImg from "@/assets/images/faq.png";

const faqs = [
  { q: "What is your return policy?", a: "We accept returns within 30 days of purchase for unworn and unwashed items with tags attached." },
  { q: "Do you offer international shipping?", a: "Yes, we ship globally. Shipping costs and delivery times vary depending on the destination." },
  { q: "How do I find the right size?", a: "Each product page features a detailed size guide to help you find the perfect fit." },
];

const FAQ = () => {
  const [open, setOpen] = useState(0);

  return (
    <section className="bg-eros-cream">
      <div className="px-5 md:px-[70px] py-[50px]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          <div className="md:pr-[8%]">
            <img src={faqImg} alt="FAQ" className="w-full object-cover" style={{ aspectRatio: "520/720" }} loading="lazy" />
          </div>
          <div>
            <p className="text-xs font-body font-bold uppercase tracking-[0.1em] text-eros-heading mb-2">
              Questions & Answers
            </p>
            <h2 className="font-heading font-medium text-2xl md:text-3xl text-eros-heading uppercase mb-6" style={{ letterSpacing: "-0.02em" }}>
              Feel Free to Ask Any Questions You Have
            </h2>
            <div className="border-t border-eros-heading/20">
              {faqs.map((faq, i) => (
                <div key={i} className="border-b border-eros-heading/20">
                  <button
                    onClick={() => setOpen(open === i ? -1 : i)}
                    className="w-full flex items-center justify-between py-6 text-left"
                  >
                    <span className="font-heading font-medium text-lg md:text-2xl text-eros-heading uppercase" style={{ letterSpacing: "-0.02em" }}>
                      {faq.q}
                    </span>
                    <span className="text-eros-heading text-xl ml-4 flex-shrink-0">
                      {open === i ? "↘" : "→"}
                    </span>
                  </button>
                  {open === i && (
                    <div className="pb-5 text-eros-body text-sm leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
