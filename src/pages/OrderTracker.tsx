import Header from "@/components/Header";
import Footer from "@/components/Footer";

const OrderTracker = () => {
  return (
    <div className="min-h-screen bg-eros-cream pt-24">
      <Header />
      <div className="px-5 md:px-[70px] py-[50px] max-w-2xl mx-auto">
        <h1 className="font-heading font-medium text-4xl text-eros-heading uppercase mb-10 text-center" style={{ letterSpacing: "-0.02em" }}>Track Your Order</h1>
        
        <div className="bg-white p-8 border border-eros-heading/10">
          <p className="text-eros-body text-sm mb-6 text-center">
            To track your order please enter your Order ID in the box below and press the "Track" button. This was given to you on your receipt and in the confirmation email you should have received.
          </p>
          <form className="space-y-4">
            <div>
              <label className="block text-xs font-body font-bold uppercase tracking-[0.1em] mb-2">Order ID</label>
              <input type="text" placeholder="Found in your order confirmation email." className="w-full p-3 border border-eros-heading/20 bg-transparent text-sm outline-none" />
            </div>
            <div>
              <label className="block text-xs font-body font-bold uppercase tracking-[0.1em] mb-2">Billing Email</label>
              <input type="email" placeholder="Email you used during checkout." className="w-full p-3 border border-eros-heading/20 bg-transparent text-sm outline-none" />
            </div>
            <button className="w-full mt-4 bg-eros-heading text-white px-8 py-4 font-body font-bold text-xs uppercase tracking-[0.1em] hover:bg-eros-pink transition-colors duration-300">
              Track
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default OrderTracker;
