import { motion } from "motion/react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProductImage from "../components/ProductImage";
import { getProductBySlug } from "../lib/products";

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      document.title = `${product.name} | XOXO Premium Sodas`;
    }
  }, [product]);

  if (!product) {
    return (
      <div className="relative min-h-screen bg-white">
        <Header />
        <main className="flex items-center justify-center min-h-screen px-6">
          <div className="text-center">
            <h1 className="text-4xl font-display font-black uppercase tracking-tighter mb-4">Product not found</h1>
            <Link to="/shop" className="text-brand-purple font-bold underline">Back to Shop</Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-white">
      <Header />

      <main className="pt-32 pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-sm font-bold uppercase text-stone-500 hover:text-brand-purple transition-colors mb-12"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Shop
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProductImage src={product.image} alt={product.name} />
            </motion.div>

            <motion.div
              className="flex flex-col justify-center"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black uppercase tracking-tighter leading-none">
                {product.name}
              </h1>

              <p className="text-3xl font-bold mt-6 text-brand-purple">
                {product.price}
              </p>

              <p className="text-stone-600 text-lg mt-6 leading-relaxed">
                {product.description}
              </p>

              <div className="flex items-center gap-4 mt-10">
                <div className="flex items-center border border-stone-300 rounded-lg">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-4 py-3 text-lg font-bold text-stone-600 hover:text-stone-900 transition-colors"
                  >
                    -
                  </button>
                  <span className="px-4 py-3 text-lg font-bold border-x border-stone-300 min-w-[3rem] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="px-4 py-3 text-lg font-bold text-stone-600 hover:text-stone-900 transition-colors"
                  >
                    +
                  </button>
                </div>

                <Link
                  to="/cart"
                  className="flex-1 flex items-center justify-center gap-2 bg-brand-purple text-white font-bold uppercase py-3.5 px-8 rounded-lg hover:bg-brand-purple/90 hover:shadow-lg hover:shadow-brand-purple/30 transition-all"
                >
                  <ShoppingBag className="w-5 h-5" />
                  Add to Cart
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
