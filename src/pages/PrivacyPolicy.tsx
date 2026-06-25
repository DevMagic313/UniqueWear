import Header from "@/components/Header";
import Footer from "@/components/Footer";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-eros-cream pt-24">
      <Header />
      <div className="px-5 md:px-[70px] py-[50px] max-w-4xl mx-auto">
        <h1 className="font-heading font-medium text-4xl text-eros-heading uppercase mb-10" style={{ letterSpacing: "-0.02em" }}>Privacy Policy</h1>
        
        <div className="bg-white p-8 border border-eros-heading/10 space-y-6 text-sm text-eros-body leading-relaxed">
          <p>
            At UniqueWear, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, and share your personal information when you visit our website or make a purchase from us.
          </p>
          
          <h2 className="font-heading text-2xl uppercase text-eros-heading mt-8 mb-4">1. Information We Collect</h2>
          <p>
            When you visit the site, we automatically collect certain information about your device, including information about your web browser, IP address, time zone, and some of the cookies that are installed on your device.
          </p>
          
          <h2 className="font-heading text-2xl uppercase text-eros-heading mt-8 mb-4">2. How We Use Your Information</h2>
          <p>
            We use the order information that we collect generally to fulfill any orders placed through the site (including processing your payment information, arranging for shipping, and providing you with invoices and/or order confirmations).
          </p>
          
          <h2 className="font-heading text-2xl uppercase text-eros-heading mt-8 mb-4">3. Sharing Your Information</h2>
          <p>
            We share your personal information with third parties to help us use your personal information, as described above. We use Google Analytics to help us understand how our customers use the site.
          </p>
          
          <h2 className="font-heading text-2xl uppercase text-eros-heading mt-8 mb-4">4. Your Rights</h2>
          <p>
            If you are a European resident, you have the right to access personal information we hold about you and to ask that your personal information be corrected, updated, or deleted. If you would like to exercise this right, please contact us.
          </p>
          
          <p className="pt-8">
            Last updated: 2026-06-25
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
