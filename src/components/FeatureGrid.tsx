import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const features = [
  {
    id: "01",
    tag: "Shipping & Delivery",
    title: "Fast, reliable shipping. Delivered fresh to your door.",
    image: "/Shipping & Delivery.jpeg",
    linkText: "Learn more"
  },
  {
    id: "02",
    tag: "Ingredients",
    title: "Real fruit. Natural ingredients. Nothing unnecessary.",
    image: "/Ingredients.jpeg",
    linkText: "Learn more"
  },
  {
    id: "03",
    tag: "Lookbook",
    title: "Explore the vibe. Real moments. Real people.",
    image: "/lookbook.jpeg",
    linkText: "See more"
  },
  {
    id: "04",
    tag: "Press",
    title: "In the spotlight. See what people are saying.",
    image: "/Press.jpeg",
    linkText: "Read more"
  }
];

export default function FeatureGrid() {
  return (
    <section className="py-24 bg-[#F8F8F8] px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 mb-16">
          <div>
            <span className="text-brand-purple font-bold text-xs uppercase tracking-widest mb-4 block">What Drives Us</span>
            <h2 className="text-5xl font-display font-black tracking-tighter uppercase leading-none">
              More than a drink.<br />A whole vibe.
            </h2>
          </div>
          <p className="max-w-md text-stone-600 text-lg">
            We're on a mission to deliver bold flavors, real ingredients, and good energy in every can.
            Here's how we make it happen.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.id}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col h-full group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="p-6 pb-2">
                <div className="flex items-center gap-2 mb-2">
                   <span className="text-brand-purple font-bold text-xs">{f.id}</span>
                   <span className="text-stone-400 font-bold text-[10px] uppercase tracking-widest">{f.tag}</span>
                </div>
              </div>
              
              <div className="px-6 flex-grow">
                 <div className="aspect-square overflow-hidden rounded-lg mb-6">
                    <img 
                      src={f.image} 
                      alt={f.tag} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                 </div>
                 <h3 className="text-stone-900 font-bold leading-snug mb-6">{f.title}</h3>
              </div>

              <div className="p-6 pt-0 mt-auto">
                 <a href="#" className="flex items-center gap-1 text-xs font-bold uppercase border-b-2 border-stone-200 pb-1 group-hover:border-brand-purple transition-colors">
                   {f.linkText} <ArrowUpRight className="w-3 h-3" />
                 </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
