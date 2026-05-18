import { ProductCard } from "./ProductGrid";

export default function ShopFullGrid() {
  const products = [
    { title: "Sparkling Berry", price: "$2.99", image: "/Sparkling Berry.jpeg" },
    { title: "Sparkling Melon", price: "$2.99", image: "/Sparkling Melon.jpeg" },
    { title: "Sparkling Mango", price: "$2.99", image: "/Sparkling Mango.jpeg" },
    { title: "Sparkling Peach", price: "$2.99", image: "/Sparkling Peach.jpeg" },
  ];

  return (
    <section className="py-24 bg-white px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-4xl font-display font-black uppercase tracking-tighter">Shop the range</h2>
          <a href="#" className="text-sm font-bold border-b-2 border-brand-purple pb-1 uppercase">Shop All</a>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((p, i) => (
            <ProductCard
              key={i}
              title={p.title}
              description="Real fruit juices, no added nasties. 100% plant-based."
              price={p.price}
              image={p.image}
              bgColor=""
              flat
            />
          ))}
        </div>
      </div>
    </section>
  );
}
