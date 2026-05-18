import { motion } from "motion/react";
import { ProductCard } from "./ProductGrid";

export default function SecondaryProductGrid() {
  return (
    <section className="py-24 bg-brand-beige px-6 border-t border-stone-200">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex flex-col gap-8 order-2 md:order-1">
            <div className="grid grid-cols-2 gap-8">
              <ProductCard
                title="Blue Raspberry"
                description="Electric blue flavor with a sharp sparkling bite."
                price="$2.99"
                image="/Blue Raspberry.jpeg"
                bgColor="bg-sky-100"
                flat
              />
              <ProductCard
                title="Sparkling Grape"
                description="Deep concord grape notes. Bold and sweet."
                price="$2.99"
                image="/Sparkling Grape.jpeg"
                bgColor="bg-purple-100"
                flat
              />
            </div>
          </div>

          <ProductCard
            title="Sparkling Lemon Lime"
            description="The ultimate thirst quencher. Crisp, clean, and classic lime."
            price="$2.99"
            image="/Sparkling Lemon Lime.jpeg"
            bgColor="bg-brand-green/20"
            isBig
            className="order-1 md:order-2"
            flat
          />
        </div>
      </div>
    </section>
  );
}
