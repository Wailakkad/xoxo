import { motion } from "motion/react";

export default function Hero() {
  return (
    <section id="hero" className="relative w-full overflow-hidden">
      <div className="relative w-full">
        <img
          src="/hero-background-image.png"
          alt="XOXO Hero"
          className="w-full h-auto block"
        />

        <div className="absolute bottom-10 left-6 lg:left-20 lg:bottom-16 z-20">
          <motion.div
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
             className="flex flex-col gap-4"
          >
            <h1 className="text-3xl md:text-4xl lg:text-[5rem] font-display font-bold text-white drop-shadow-lg leading-[1] tracking-tighter uppercase whitespace-nowrap">
              Sparkling <br className="hidden md:block" /> Summer
            </h1>

            <div className="pb-2 md:pb-3">
               <a
                href="#shop"
                className="group relative inline-block font-bold text-sm tracking-wider transition-colors pt-2 text-white drop-shadow-lg"
              >
                <span className="relative z-10">SHOP NOW</span>
                <motion.div
                  className="absolute -bottom-1 left-0 h-[2px] bg-white w-full scale-x-100 group-hover:bg-brand-orange transition-colors origin-left"
                />
              </a>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-10 right-6 lg:right-20 lg:bottom-16 z-20 max-w-[220px] md:max-w-sm lg:max-w-[360px] hidden md:block">
          <motion.p
            className="text-white/80 text-sm lg:text-base leading-relaxed text-right font-medium drop-shadow-lg"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            A new wave of flavour shaped at the intersection of
            bold taste and modern wellness. Our latest collection
            reimagines sparkling refreshment through vibrant fruit
            blends, low sugar formulas, and plant-based ingredients
            — crafted for energy, made for movement.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
