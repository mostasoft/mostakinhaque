"use client";

import { motion } from "framer-motion";

const services = [
  { title: "Web Development", desc: "Responsive and scalable websites using React & Next.js" },
  { title: "Mobile Apps", desc: "Cross-platform apps with React Native & Flutter" },
  { title: "UI/UX Design", desc: "Intuitive and visually stunning interfaces" },
  { title: "SaaS Platforms", desc: "Robust and scalable SaaS solutions" },
];

export function ServicesSection() {
  return (
    <section className="py-20 px-6 lg:px-20 bg-gray-50">
      <h2 className="text-4xl font-extrabold text-center mb-12">Our <span className="text-red-600">Services</span></h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {services.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2, duration: 0.6 }}
            className="p-6 rounded-2xl bg-white shadow-lg hover:shadow-2xl hover:scale-105 transition cursor-pointer text-center"
          >
            <h3 className="text-xl font-bold mb-2">{s.title}</h3>
            <p className="text-gray-600">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
