import { motion } from "motion/react";
import React from "react";

interface ProductCardProps {
  title: string;
  description: string;
  price: string;
  image: string;
  bgColor: string;
  isBig?: boolean;
  className?: string;
  key?: React.Key;
  flat?: boolean;
}

export function ProductCard({ title, description, price, image, bgColor, isBig, className, flat }: ProductCardProps) {
  return (
    <motion.div 
      className={`group relative overflow-hidden flex flex-col ${flat ? "" : "rounded-2xl"} ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div 
        className={`relative overflow-hidden aspect-[3/4] flex items-center justify-center transition-transform duration-700 ${flat ? "" : "group-hover:scale-105"} ${flat ? "" : bgColor}`}
      >
        <motion.img
          src={image}
          alt={title}
          className={`w-full h-full object-contain ${flat ? "p-0" : "p-8 drop-shadow-xl brightness-110"} transition-transform duration-500 ${flat ? "hover:scale-[1.02]" : "group-hover:scale-110"}`}
          referrerPolicy="no-referrer"
        />
        
        {!flat && <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/5 transition-colors duration-300" />}
      </div>

      <div className="mt-6">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-xl font-bold uppercase tracking-tight">{title}</h3>
            <p className="text-stone-500 text-sm mt-1 max-w-[200px] leading-tight">{description}</p>
          </div>
          <span className="text-lg font-bold">{price}</span>
        </div>
      </div>
    </motion.div>
  );
}

export default function ProductGrid() {
  return (
    <section id="shop" className="py-24 bg-brand-beige px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Main Huge Feature */}
          <ProductCard
            title="Sparkling Watermelon"
            description="Bright citrus intensity with a smooth sparkling finish. Low sugar, high fibre."
            price="$2.99"
            image="/Sparkling Watermelon.png"
            bgColor="bg-brand-pink/20"
            isBig
            flat
          />

          <div className="flex flex-col gap-8">
            <div className="grid grid-cols-2 gap-8">
              <ProductCard
                title="Sparkling Orange"
                description="Our classic zesty orange. Pure refreshment."
                price="$2.99"
                image="/Sparkling Orange.png"
                bgColor="bg-brand-orange/20"
                flat
              />
              <ProductCard
                title="Sparkling Tropical"
                description="A blend of exotic fruits for ultimate vibes."
                price="$3.29"
                image="/Sparkling Tropical.png"
                bgColor="bg-brand-purple/20"
                flat
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
