"use client";

import { motion } from "framer-motion";

const testimonials = [
  { name: "John Doe", role: "CEO, Company A", quote: "Amazing work! Highly professional and delivered on time." },
  { name: "Jane Smith", role: "CTO, Startup B", quote: "Their team understood our vision perfectly and executed flawlessly." },
];

export function TestimonialsSection() {
  return (
    <section className="py-20 px-6 lg:px-20 bg-gray-100">
      <h2 className="text-4xl font-extrabold text-center mb-12">
        What Our <span className="text-red-600">Clients Say</span>
      </h2>
      <div className="flex flex-col md:flex-row gap-8 max-w-6xl mx-auto">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2, duration: 0.6 }}
            className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition cursor-pointer flex-1"
          >
            <p className="text-gray-600 italic mb-4">"{t.quote}"</p>
            <h3 className="font-bold text-lg">{t.name}</h3>
            <p className="text-gray-500 text-sm">{t.role}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
