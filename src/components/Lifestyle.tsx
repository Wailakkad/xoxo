import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export default function Lifestyle() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5], [1.1, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section ref={containerRef} className="relative h-screen overflow-hidden flex items-center justify-center">
      <motion.div style={{ scale }} className="absolute inset-0 z-0">
        <video
          src="/back_vid.mp4.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-stone-900/20" />
      </motion.div>

      <motion.div 
        style={{ opacity }}
        className="relative z-10 flex flex-col items-center"
      >
        <motion.h2 
          className="text-[25vw] font-display font-black text-white leading-none tracking-tighter uppercase drop-shadow-2xl"
          initial={{ y: 100, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          XOXO
        </motion.h2>
      </motion.div>
    </section>
  );
}
