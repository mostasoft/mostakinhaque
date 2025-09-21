"use client";

import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

export default function UniqueCTA() {
      const phoneNumber = "+8801328562448"; // 🔴 replace with your WhatsApp number (without +)

  const openWhatsApp = () => {
    window.open(`https://wa.me/${phoneNumber}`, "_blank");
  };
  return (
    <section className="relative py-32 px-6 lg:px-20 bg-gradient-to-r from-red-500 to-pink-500 overflow-hidden rounded-3xl text-white text-center">
      {/* Floating decorative elements */}
      <motion.div
        className="absolute top-10 left-10 w-24 h-24 bg-white/20 rounded-full mix-blend-overlay filter blur-3xl"
        animate={{ y: [0, -20, 0], x: [0, 10, 0], rotate: [0, 30, -30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-10 right-20 w-32 h-32 bg-white/10 rounded-full mix-blend-overlay filter blur-3xl"
        animate={{ y: [0, 25, 0], x: [0, -15, 0], rotate: [0, -20, 20, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.h2
        className="text-5xl md:text-6xl font-extrabold mb-8"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1 }}
      >
        Ready to <span className="text-white/90">Elevate Your Project?</span>
      </motion.h2>

      <motion.p
        className="text-lg md:text-xl max-w-2xl mx-auto mb-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.2 }}
      >
        Let’s create something extraordinary together. Click below and start your journey
        with us today!
      </motion.p>

      {/* Animated CTA button */}
      <motion.button
        onClick={openWhatsApp}
        whileHover={{ scale: 1.1, boxShadow: "0 0 30px rgba(255,255,255,0.6)" }}
        whileTap={{ scale: 0.95 }}
        animate={{ y: [0, -5, 0], rotate: [0, 2, -2, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="relative px-8 py-4 bg-white text-red-600 font-bold rounded-full flex items-center gap-3 mx-auto shadow-lg hover:bg-white/90 transition"
      > 
        WhatsApp Now<FaArrowRight />
        {/* Small floating glow */}
        <motion.span
          className="absolute top-0 left-0 w-full h-full rounded-full bg-white/30"
          animate={{ scale: [1, 1.2, 1], opacity: [0.6, 0.2, 0.6] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.button>
    </section>
  );
}
