import { motion, useScroll } from "motion/react";
import { Search, ShoppingBag, User } from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Header() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    return scrollY.on("change", (latest) => {
      setIsScrolled(latest > 50);
    });
  }, [scrollY]);

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/80 backdrop-blur-md border-b border-stone-200 py-3" : "bg-transparent py-6"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <nav className="hidden lg:flex items-center gap-8">
          <Link to="/" className={`text-xs font-bold uppercase tracking-widest transition-colors ${isScrolled ? "text-stone-900 hover:text-brand-purple" : "text-white hover:text-brand-orange"}`}>All</Link>
          <Link to="/shop" className={`text-xs font-bold uppercase tracking-widest transition-colors ${isScrolled ? "text-stone-900 hover:text-brand-purple" : "text-white hover:text-brand-orange"}`}>Shop</Link>
          <a href="#" className={`text-xs font-bold uppercase tracking-widest transition-colors ${isScrolled ? "text-stone-900 hover:text-brand-purple" : "text-white hover:text-brand-orange"}`}>Contact</a>
        </nav>

        <div className="absolute left-1/2 -translate-x-1/2">
          <Link to="/" className={`text-3xl font-display font-bold tracking-tighter uppercase ${isScrolled ? "text-brand-purple" : "text-white"}`}>
            XOXO
          </Link>
        </div>

        <nav className="hidden lg:flex items-center gap-8">
          <a href="#" className={`text-xs font-bold uppercase tracking-widest transition-colors ${isScrolled ? "text-stone-900 hover:text-brand-purple" : "text-white hover:text-brand-orange"}`}>The brand</a>
          <a href="#" className={`text-xs font-bold uppercase tracking-widest transition-colors ${isScrolled ? "text-stone-900 hover:text-brand-purple" : "text-white hover:text-brand-orange"}`}>Search</a>
          <a href="#" className={`text-xs font-bold uppercase tracking-widest transition-colors ${isScrolled ? "text-stone-900 hover:text-brand-purple" : "text-white hover:text-brand-orange"}`}>Login</a>
        </nav>
      </div>
    </motion.header>
  );
}
