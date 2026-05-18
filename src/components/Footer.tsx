import { motion } from "motion/react";
import { ArrowRight, Instagram, Twitter, Facebook } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="pt-24 pb-12 bg-gradient-to-b from-brand-orange to-brand-purple text-white px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div>
            <h3 className="text-2xl font-display font-black uppercase mb-8">Navigation</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Shop All</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Bundles</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Our Story</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Wholesale</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-display font-black uppercase mb-8">Support</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">FAQs</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-display font-black uppercase mb-8">Social</h3>
            <ul className="space-y-4">
              <li><a href="#" className="flex items-center gap-2 text-white/70 hover:text-white transition-colors"><Instagram className="w-4 h-4" /> Instagram</a></li>
              <li><a href="#" className="flex items-center gap-2 text-white/70 hover:text-white transition-colors"><Twitter className="w-4 h-4" /> Twitter</a></li>
              <li><a href="#" className="flex items-center gap-2 text-white/70 hover:text-white transition-colors"><Facebook className="w-4 h-4" /> Facebook</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-display font-black uppercase mb-8">Subscribe to our newsletter</h3>
            <form className="relative mt-8 group">
              <input 
                type="email" 
                placeholder="Enter your email address here" 
                className="w-full bg-transparent border-b-2 border-white/30 py-4 focus:outline-none focus:border-white transition-colors placeholder:text-white/40"
              />
              <button 
                type="button"
                className="absolute right-0 bottom-4 p-2 transition-transform hover:translate-x-1"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
            <p className="mt-4 text-xs text-white/50">By signing up, you agree to our privacy policy.</p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/20 gap-6">
          <p className="text-sm font-bold opacity-70">Copyright {currentYear} XOXO</p>
          <div className="flex items-center gap-8">
             <span className="text-sm font-bold opacity-70">United Kingdom</span>
             <span className="text-xs tracking-tighter opacity-30">CRAFTED FOR ENERGY, MADE FOR MOVEMENT.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
