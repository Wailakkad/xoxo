import { motion } from "motion/react";

export default function GradientBrand() {
  return (
    <section className="relative h-[80vh] overflow-hidden flex flex-col items-center justify-center p-6 bg-brand-purple">
      {/* Animated Gradient Background */}
      <motion.div 
        className="absolute inset-0 z-0 bg-gradient-to-br from-brand-purple via-brand-pink to-brand-orange opacity-80"
        animate={{
          background: [
            "radial-gradient(circle at 0% 0%, #5B1E8C 0%, #FF4FA3 50%, #FF4D00 100%)",
            "radial-gradient(circle at 100% 100%, #5B1E8C 0%, #FF4FA3 50%, #FF4D00 100%)",
            "radial-gradient(circle at 0% 100%, #5B1E8C 0%, #FF4FA3 50%, #FF4D00 100%)",
            "radial-gradient(circle at 100% 0%, #5B1E8C 0%, #FF4FA3 50%, #FF4D00 100%)",
            "radial-gradient(circle at 0% 0%, #5B1E8C 0%, #FF4FA3 50%, #FF4D00 100%)",
          ]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />
      
      {/* Animated Glow Overlay */}
      <div className="absolute inset-0 z-10 bg-black/10 mix-blend-overlay" />

      <div className="relative z-20 text-center">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-[30vw] font-display font-black text-white leading-none tracking-tighter uppercase drop-shadow-[0_0_80px_rgba(255,255,255,0.4)]"
        >
          XOXO
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-white text-3xl font-display font-black uppercase tracking-[0.2em] mt-[-2%]"
        >
          Sparkling · Plant Based
        </motion.p>
      </div>

      {/* Decorative Orbs */}
      <motion.div 
        animate={{ y: [0, 50, 0], x: [0, 30, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute top-1/4 left-1/4 w-64 h-64 bg-white/20 rounded-full blur-[100px] z-10"
      />
      <motion.div 
        animate={{ y: [0, -50, 0], x: [0, -30, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-yellow/30 rounded-full blur-[120px] z-10"
      />
    </section>
  );
}
