"use client";
import { motion } from "framer-motion";

const posts = [
  { title: "Why React is dominating 2025", date: "Sept 10, 2025", desc: "Discover why React continues to lead frontend development." },
  { title: "Design Systems that Scale", date: "Sept 5, 2025", desc: "How to create design systems that support rapid growth." },
  { title: "Next.js 15 Features", date: "Aug 28, 2025", desc: "What’s new and how it changes full-stack apps." },
];

export function BlogGrid() {
  return (
    <section className="py-20 px-6 lg:px-20 bg-gray-50">
      <h2 className="text-3xl font-bold text-center mb-12">📚 Latest Articles</h2>
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {posts.map((p, i) => (
          <motion.div
            key={i}
            className="p-6 bg-white rounded-xl shadow hover:shadow-2xl transition"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
          >
            <h3 className="text-xl font-bold mb-2">{p.title}</h3>
            <p className="text-sm text-gray-400 mb-2">{p.date}</p>
            <p className="text-gray-600 mb-4">{p.desc}</p>
            <button className="text-red-600 font-bold hover:underline">Read More →</button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
