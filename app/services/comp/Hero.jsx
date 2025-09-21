"use client";

import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section className="relative py-32 px-6 lg:px-20 bg-gradient-to-r from-red-500 to-pink-500 overflow-hidden rounded-3xl text-white text-center">
      <motion.h1
        className="text-5xl md:text-6xl font-extrabold mb-6"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        Professional <span className="text-white/90">Services</span>
      </motion.h1>
      <motion.p
        className="text-lg md:text-xl max-w-2xl mx-auto mb-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
      >
        We provide web, mobile, and design solutions that help your business grow and succeed in the digital world.
      </motion.p>
      <motion.button
        whileHover={{ scale: 1.1, boxShadow: "0 0 30px rgba(255,255,255,0.6)" }}
        whileTap={{ scale: 0.95 }}
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="px-8 py-4 bg-white text-red-600 font-bold rounded-full flex items-center gap-3 mx-auto shadow-lg hover:bg-white/90 transition"
      >
        Get Started <span className="text-red-600">→</span>
      </motion.button>
    </section>
  );
}
