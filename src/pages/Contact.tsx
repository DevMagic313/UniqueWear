import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen bg-eros-cream pt-24">
      <Header />
      <div className="px-5 md:px-[70px] py-[50px]">
        <Breadcrumb items={[{ label: "Contact Us" }]} />
        <h1 className="font-heading font-medium text-4xl text-eros-heading uppercase mb-10 text-center" style={{ letterSpacing: "-0.02em" }}>Contact Us</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
          {/* Info */}
          <div>
            <h2 className="font-heading text-2xl uppercase mb-6">Get In Touch</h2>
            <p className="text-sm text-eros-body leading-relaxed mb-10">
              Have a question about an order, styling advice, or just want to say hello? We'd love to hear from you. Fill out the form and our team will get back to you within 24 hours.
            </p>

            <div className="space-y-8">
              <div className="flex gap-4">
                <MapPin size={20} className="text-eros-heading flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-body font-bold text-xs uppercase tracking-wider mb-2">Visit Us</h3>
                  <p className="text-sm text-eros-body">123 Fashion Avenue, Suite 100<br />New York, NY 10001<br />United States</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <Phone size={20} className="text-eros-heading flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-body font-bold text-xs uppercase tracking-wider mb-2">Call Us</h3>
                  <p className="text-sm text-eros-body">+1 (555) 123-4567<br />Toll Free: 1-800-UNIQUE-1</p>
                </div>
              </div>

              <div className="flex gap-4">
                <Mail size={20} className="text-eros-heading flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-body font-bold text-xs uppercase tracking-wider mb-2">Email Us</h3>
                  <p className="text-sm text-eros-body">hello@uniquewear.com<br />support@uniquewear.com</p>
                </div>
              </div>

              <div className="flex gap-4">
                <Clock size={20} className="text-eros-heading flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-body font-bold text-xs uppercase tracking-wider mb-2">Hours</h3>
                  <p className="text-sm text-eros-body">Monday - Friday: 9am - 6pm EST<br />Saturday: 10am - 4pm EST<br />Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-8 md:p-10 border border-eros-heading/10">
            <h2 className="font-heading text-2xl uppercase mb-6">Send a Message</h2>
            <form className="space-y-5" onSubmit={e => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-body font-bold uppercase tracking-wider mb-2">First Name</label>
                  <input type="text" className="w-full p-3 border border-eros-heading/20 bg-transparent text-sm outline-none focus:border-eros-heading transition-colors" />
                </div>
                <div>
                  <label className="block text-xs font-body font-bold uppercase tracking-wider mb-2">Last Name</label>
                  <input type="text" className="w-full p-3 border border-eros-heading/20 bg-transparent text-sm outline-none focus:border-eros-heading transition-colors" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-body font-bold uppercase tracking-wider mb-2">Email Address</label>
                <input type="email" className="w-full p-3 border border-eros-heading/20 bg-transparent text-sm outline-none focus:border-eros-heading transition-colors" />
              </div>
              <div>
                <label className="block text-xs font-body font-bold uppercase tracking-wider mb-2">Subject</label>
                <input type="text" className="w-full p-3 border border-eros-heading/20 bg-transparent text-sm outline-none focus:border-eros-heading transition-colors" />
              </div>
              <div>
                <label className="block text-xs font-body font-bold uppercase tracking-wider mb-2">Message</label>
                <textarea rows={5} className="w-full p-3 border border-eros-heading/20 bg-transparent text-sm outline-none focus:border-eros-heading transition-colors resize-none" />
              </div>
              <button className="w-full bg-eros-heading text-white px-8 py-4 font-body font-bold text-xs uppercase tracking-[0.1em] hover:bg-eros-pink transition-colors duration-300">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
