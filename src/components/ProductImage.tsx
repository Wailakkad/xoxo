export default function ProductImage({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="overflow-hidden rounded-2xl shadow-lg bg-white">
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-contain p-8 transition-transform duration-500 ease-out hover:scale-110 hover:brightness-110"
      />
    </div>
  );
}
