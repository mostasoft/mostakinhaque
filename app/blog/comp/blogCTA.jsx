"use client";
import { motion } from "framer-motion";

export function BlogCTA() {
  return (
    <section className="py-20 px-6 lg:px-20 bg-red-600 text-white text-center relative overflow-hidden">
      <motion.h2
        className="text-4xl font-extrabold mb-4"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        Ready to Take the Next Step?
      </motion.h2>
      <p className="mb-6">Turn your ideas into reality with our professional services.</p>
      <motion.button
        whileHover={{ scale: 1.1 }}
        className="px-8 py-4 bg-white text-red-600 font-bold rounded-full shadow-lg hover:bg-gray-100"
      >
        Get in Touch 🚀
      </motion.button>
    </section>
  );
}
