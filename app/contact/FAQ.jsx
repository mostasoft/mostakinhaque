"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  { q: "How soon will you reply?", a: "We usually respond within 24 hours." },
  { q: "Do you offer support after project delivery?", a: "Yes! We provide 3 months of free support." },
  { q: "Can I schedule a meeting?", a: "Absolutely! We can arrange Zoom or Google Meet calls." },
  { q: "What payment methods do you accept?", a: "We accept bank transfer, PayPal, and Stripe." },
];

export default function FAQSection() {
  const [active, setActive] = useState(null);

  return (
    <section className="relative py-20 px-6 lg:px-20 bg-gradient-to-b from-gray-50 to-gray-100 overflow-hidden">
      {/* Floating particles */}
      <motion.div
        className="absolute top-10 left-10 w-32 h-32 bg-red-400/20 rounded-full blur-3xl"
        animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 6 }}
      />
      <motion.div
        className="absolute bottom-10 right-10 w-40 h-40 bg-yellow-400/20 rounded-full blur-3xl"
        animate={{ y: [0, 20, 0], x: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 8 }}
      />

      <div className="max-w-3xl mx-auto relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Frequently <span className="text-red-600">Asked Questions</span>
        </h2>
        <div className="space-y-6">
          {faqs.map((f, i) => (
            <motion.div
              key={i}
              className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer hover:shadow-2xl transition-shadow duration-300"
              layout
            >
              <button
                onClick={() => setActive(active === i ? null : i)}
                className="w-full p-6 flex justify-between items-center text-gray-800 font-semibold text-lg hover:text-red-600 transition-colors duration-300"
              >
                {f.q}
                <span className="text-2xl">{active === i ? "−" : "+"}</span>
              </button>
              <AnimatePresence>
                {active === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="p-6 text-gray-600 border-t border-gray-200 bg-gray-50"
                  >
                    {f.a}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
