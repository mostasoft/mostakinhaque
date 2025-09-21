"use client";
import { motion } from "framer-motion";

export default function ServiceCTA() {
  return (
    <section className="py-20 bg-gradient-to-r from-red-600 to-pink-600 text-center text-white relative overflow-hidden">
      {/* Floating particles */}
      <motion.div
        className="absolute w-32 h-32 bg-white/20 rounded-full blur-2xl left-10 top-10"
        animate={{ y: [0, -30, 0] }}
        transition={{ repeat: Infinity, duration: 6 }}
      />
      <motion.div
        className="absolute w-40 h-40 bg-yellow-400/20 rounded-full blur-2xl right-10 bottom-10"
        animate={{ x: [0, 40, 0] }}
        transition={{ repeat: Infinity, duration: 8 }}
      />

      <div className="relative z-10 max-w-3xl mx-auto">
        <h2 className="text-4xl font-extrabold mb-4">Ready to start your journey?</h2>
        <p className="mb-6">Let’s build something amazing together and take your business to the next level.</p>
        <motion.button
          whileHover={{ scale: 1.15, rotate: 2 }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-4 bg-white text-red-600 font-bold rounded-full shadow-lg hover:shadow-2xl"
        >
          Get a Free Consultation 🚀
        </motion.button>
      </div>
    </section>
  );
}
