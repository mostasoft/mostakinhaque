"use client";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

export function BlogHero() {
   return (
    <section className="relative overflow-hidden bg-gradient-to-r from-red-600 via-red-500 to-orange-500 text-white">
      {/* Floating particles */}
      <motion.div
        className="absolute top-10 left-20 w-32 h-32 bg-white/20 rounded-full filter blur-3xl"
        animate={{ y: [0, -40, 0] }}
        transition={{ repeat: Infinity, duration: 6 }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-40 h-40 bg-yellow-400/20 rounded-full filter blur-2xl"
        animate={{ x: [0, -30, 0] }}
        transition={{ repeat: Infinity, duration: 7 }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-20 py-32 text-center">
        <motion.h1
          className="text-5xl md:text-7xl font-extrabold leading-tight mb-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Insights, Stories & <span className="text-yellow-300">Trends</span>
        </motion.h1>
        <motion.p
          className="text-lg md:text-2xl max-w-3xl mx-auto text-white/90 mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          Explore expert articles, case studies, and the latest updates in web
          development, design, and technology.
        </motion.p>

        {/* CTA */}
        <motion.a
          href="#latest"
          className="inline-flex items-center gap-3 bg-white text-red-600 px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:bg-yellow-300 hover:text-black transition"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Start Reading <FaArrowRight />
        </motion.a>
      </div>
    </section>
  );
}
