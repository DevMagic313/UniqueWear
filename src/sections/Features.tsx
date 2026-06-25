import { Heart, Lock, MessageCircle, Phone } from "lucide-react";

const features = [
  { icon: Heart, title: "Premium Quality", desc: "Crafted from the finest materials for lasting comfort and style." },
  { icon: Lock, title: "Secure Payments", desc: "Your transactions are encrypted and 100% secure with us." },
  { icon: MessageCircle, title: "24/7 Support", desc: "Our customer service team is always here to help you." },
  { icon: Phone, title: "Free Shipping", desc: "Enjoy complimentary shipping on all orders over $100." },
];

const Features = () => (
  <section className="bg-eros-cream px-5 md:px-[70px] py-[50px]">
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
      {features.map(({ icon: Icon, title, desc }) => (
        <div key={title} className="text-center">
          <div className="flex justify-center mb-4">
            <Icon size={36} strokeWidth={1} className="text-eros-pink" />
          </div>
          <h6 className="font-body font-bold text-xs uppercase tracking-[0.13em] text-eros-heading mb-2">{title}</h6>
          <p className="text-eros-body text-xs leading-relaxed">{desc}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Features;
