import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HighlightBanner from "@/components/HighlightBanner";
import BestSellers from "@/components/BestSellers";
import TrustIcons from "@/components/TrustIcons";
import AboutUs from "@/components/AboutUs";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <TrustIcons />
      <HighlightBanner />
      <BestSellers />
      <AboutUs />
      <Testimonials />
      <FAQ />
      <Footer />
    </main>
  );
}
