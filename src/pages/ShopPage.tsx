import { motion } from "motion/react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { ProductCard } from "../components/ProductGrid";
import { products, Product } from "../lib/products";

export default function ShopPage() {
  return (
    <div className="relative min-h-screen bg-white">
      <Header />
      <main>
        <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="/shop page hero image background.png"
              alt="Shop XOXO"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-stone-900/40" />
          </div>

          <div className="relative z-10 text-center px-6">
            <motion.p
              className="text-white/60 text-sm font-bold uppercase tracking-[0.3em] mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              XOXO Premium Sodas
            </motion.p>
            <motion.h1
              className="text-6xl sm:text-7xl lg:text-9xl font-display font-black text-white uppercase tracking-tighter leading-none"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              Shop All
            </motion.h1>
            <motion.p
              className="text-white/70 text-base sm:text-lg mt-6 max-w-xl mx-auto font-medium"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              Explore our full range of bold, natural sparkling sodas — crafted for energy, made for movement.
            </motion.p>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-1/4 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
        </section>

        <section className="py-24 bg-brand-beige px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-12">
              <h2 className="text-3xl sm:text-4xl font-display font-black uppercase tracking-tighter">
                All Flavors
              </h2>
              <span className="text-sm text-stone-500 font-bold">
                {products.length} products
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((p: Product) => (
                <div key={p.id} className="flex flex-col">
                  <Link to={`/product/${p.slug}`}>
                    <ProductCard
                      title={p.name}
                      description="Real fruit juices, natural ingredients. 100% plant-based."
                      price={p.price}
                      image={p.image}
                      bgColor="bg-white"
                    />
                  </Link>
                  <Link
                    to={`/product/${p.slug}`}
                    className="mt-4 text-center text-sm font-bold uppercase text-brand-purple hover:text-brand-purple/70 transition-colors"
                  >
                    View Product
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
