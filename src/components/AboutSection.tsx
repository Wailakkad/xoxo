import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export default function AboutSection() {
  return (
    <section className="py-0 bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left Column: Stacked Cans */}
        <div className="relative p-12 lg:p-24 flex flex-col justify-center items-center overflow-hidden">
           <div className="absolute inset-0 z-0">
             <img
               src="/left side about us imagee.jpeg"
               alt="About XOXO"
               className="w-full h-full object-cover"
               referrerPolicy="no-referrer"
             />
             <div className="absolute inset-0 bg-stone-900/40" />
           </div>

           <div className="flex justify-between items-center w-full mb-12 relative z-10">
             <span className="text-3xl font-display font-black uppercase text-white">XOXO</span>
             <a href="#" className="flex items-center gap-2 text-sm font-bold uppercase transition-transform hover:translate-x-1 text-white">
               Discover <ArrowRight className="w-4 h-4" />
             </a>
           </div>
           
           <div className="mt-12 text-left w-full relative z-10">
               <h3 className="text-4xl font-display font-black uppercase tracking-tighter leading-tight mb-4 text-white">
                 Bold flavors.<br />Real ingredients.<br />Made to connect.
               </h3>
               <p className="text-white/80 mb-8 max-w-md">
                 XOXO is more than a drink. It's a vibe. Crafted with real fruit, 
                 natural ingredients, and a splash of attitude.
               </p>
               <a href="#" className="inline-flex items-center gap-2 font-bold uppercase group text-white">
                  Explore Flavors <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
               </a>
           </div>
        </div>

        {/* Right Column: Macro Image */}
        <div className="relative overflow-hidden min-h-[600px]">
          <motion.img
            initial={{ scale: 1.2 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 1.5 }}
            src="/right-side-image about us.png"
            alt="About XOXO"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none w-full p-6">
             <h4 className="text-white text-6xl lg:text-8xl font-display font-black uppercase tracking-tighter">ORANGE BURST</h4>
             <p className="text-white text-xl font-bold uppercase tracking-widest mt-2">Naturally Flavored</p>
          </div>
        </div>
      </div>
    </section>
  );
}
