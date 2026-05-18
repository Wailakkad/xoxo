import { useEffect } from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Lifestyle from "../components/Lifestyle";
import ProductGrid from "../components/ProductGrid";
import SecondaryProductGrid from "../components/SecondaryProductGrid";
import ShopFullGrid from "../components/ShopFullGrid";
import AboutSection from "../components/AboutSection";
import FeatureGrid from "../components/FeatureGrid";
import GradientBrand from "../components/GradientBrand";
import Footer from "../components/Footer";

export default function HomePage() {
  useEffect(() => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const href = this.getAttribute('href');
        if (href) {
          document.querySelector(href)?.scrollIntoView({
            behavior: 'smooth'
          });
        }
      });
    });
  }, []);

  return (
    <div className="relative min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <Lifestyle />
        <ProductGrid />
        <SecondaryProductGrid />
        <ShopFullGrid />
        <AboutSection />
        <FeatureGrid />
        <GradientBrand />
      </main>
      <Footer />
    </div>
  );
}
