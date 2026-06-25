import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import { useStore } from "@/lib/store";
import { formatPrice } from "@/lib/data";

export default function Checkout() {
  const { cart, cartTotal } = useStore();
  const shipping = cartTotal >= 100 ? 0 : 9.99;

  return (
    <div className="min-h-screen bg-eros-cream pt-24">
      <Header />
      <div className="px-5 md:px-[70px] py-[50px] max-w-5xl mx-auto">
        <Breadcrumb items={[{ label: "Cart", href: "/cart" }, { label: "Checkout" }]} />
        <h1 className="font-heading font-medium text-4xl text-eros-heading uppercase mb-10" style={{ letterSpacing: "-0.02em" }}>Checkout</h1>

        {cart.length === 0 ? (
          <div className="bg-white p-12 border border-eros-heading/10 text-center">
            <p className="text-eros-body text-sm mb-6">Your cart is empty. Add some items before checking out.</p>
            <Link to="/shop" className="inline-block bg-eros-heading text-white px-8 py-4 font-body font-bold text-xs uppercase tracking-[0.1em] hover:bg-eros-pink transition-colors">
              Go to Shop
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div>
              <h2 className="font-heading text-2xl uppercase mb-6">Billing Details</h2>
              <form className="space-y-4" onSubmit={e => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="First Name *" className="w-full p-3 border border-eros-heading/20 bg-transparent text-sm outline-none focus:border-eros-heading transition-colors" />
                  <input type="text" placeholder="Last Name *" className="w-full p-3 border border-eros-heading/20 bg-transparent text-sm outline-none focus:border-eros-heading transition-colors" />
                </div>
                <input type="text" placeholder="Company Name (optional)" className="w-full p-3 border border-eros-heading/20 bg-transparent text-sm outline-none focus:border-eros-heading transition-colors" />
                <input type="text" placeholder="Street Address *" className="w-full p-3 border border-eros-heading/20 bg-transparent text-sm outline-none focus:border-eros-heading transition-colors" />
                <input type="text" placeholder="Apartment, suite, etc. (optional)" className="w-full p-3 border border-eros-heading/20 bg-transparent text-sm outline-none focus:border-eros-heading transition-colors" />
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="City *" className="w-full p-3 border border-eros-heading/20 bg-transparent text-sm outline-none focus:border-eros-heading transition-colors" />
                  <input type="text" placeholder="State / County *" className="w-full p-3 border border-eros-heading/20 bg-transparent text-sm outline-none focus:border-eros-heading transition-colors" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="Postcode / ZIP *" className="w-full p-3 border border-eros-heading/20 bg-transparent text-sm outline-none focus:border-eros-heading transition-colors" />
                  <input type="text" placeholder="Country *" className="w-full p-3 border border-eros-heading/20 bg-transparent text-sm outline-none focus:border-eros-heading transition-colors" />
                </div>
                <input type="tel" placeholder="Phone *" className="w-full p-3 border border-eros-heading/20 bg-transparent text-sm outline-none focus:border-eros-heading transition-colors" />
                <input type="email" placeholder="Email Address *" className="w-full p-3 border border-eros-heading/20 bg-transparent text-sm outline-none focus:border-eros-heading transition-colors" />
                <textarea placeholder="Order notes (optional)" rows={3} className="w-full p-3 border border-eros-heading/20 bg-transparent text-sm outline-none focus:border-eros-heading transition-colors resize-none" />
              </form>
            </div>

            <div>
              <h2 className="font-heading text-2xl uppercase mb-6">Your Order</h2>
              <div className="bg-white p-6 border border-eros-heading/10 sticky top-28">
                <div className="flex justify-between border-b border-eros-heading/10 pb-3 mb-3">
                  <span className="font-bold text-xs uppercase tracking-wider">Product</span>
                  <span className="font-bold text-xs uppercase tracking-wider">Total</span>
                </div>
                <div className="space-y-3 border-b border-eros-heading/10 pb-4 mb-4">
                  {cart.map(item => (
                    <div key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`} className="flex justify-between text-sm">
                      <span className="text-eros-body">{item.product.name} × {item.quantity}</span>
                      <span className="text-eros-heading">{formatPrice(item.product.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-eros-body">Subtotal</span>
                  <span className="text-eros-heading">{formatPrice(cartTotal)}</span>
                </div>
                <div className="flex justify-between text-sm mb-4">
                  <span className="text-eros-body">Shipping</span>
                  <span className="text-eros-heading">{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
                </div>
                <div className="flex justify-between border-t border-eros-heading/10 pt-4 mb-6">
                  <span className="font-bold text-sm uppercase">Total</span>
                  <span className="font-heading text-xl text-eros-heading">{formatPrice(cartTotal + shipping)}</span>
                </div>
                <button className="w-full bg-eros-heading text-white px-8 py-4 font-body font-bold text-xs uppercase tracking-[0.1em] hover:bg-eros-pink transition-colors duration-300">
                  Place Order
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
