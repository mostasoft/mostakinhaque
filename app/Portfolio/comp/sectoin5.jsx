"use client";

import { motion } from "framer-motion";
import { FaRocket, FaLightbulb, FaCode, FaCloud } from "react-icons/fa";

const steps = [
  { step: "01", title: "Research", desc: "Understanding client needs and market trends.", icon: <FaLightbulb /> },
  { step: "02", title: "Design", desc: "Creating wireframes and UI/UX designs.", icon: <FaRocket /> },
  { step: "03", title: "Development", desc: "Building scalable and secure applications.", icon: <FaCode /> },
  { step: "04", title: "Launch", desc: "Deploying and delivering the final product.", icon: <FaCloud /> },
];

export default function PortfolioProcess() {
  return (
    <section className="py-20 bg-gray-50 px-6 lg:px-20 relative overflow-hidden">
      <h2 className="text-4xl font-extrabold text-center mb-20 z-10 relative">
        My <span className="text-red-600">Process</span>
      </h2>

      {/* Noticeable floating objects */}
      <motion.div
        animate={{ y: [0, -30, 0], rotate: [0, 15, -15, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-10 left-10 w-16 h-16 bg-red-400/40 rounded-full flex items-center justify-center text-white text-2xl shadow-lg"
      >
        🚀
      </motion.div>

      <motion.div
        animate={{ y: [0, 20, 0], x: [0, -20, 0], rotate: [0, -10, 10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 right-20 w-20 h-20 bg-yellow-400/50 rounded-full flex items-center justify-center text-white text-3xl shadow-lg"
      >
        💡
      </motion.div>

      <motion.div
        animate={{ y: [0, -15, 0], x: [0, 15, 0], rotate: [0, 5, -5, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/3 w-14 h-14 bg-blue-400/50 rounded-full flex items-center justify-center text-white text-2xl shadow-lg"
      >
        💻
      </motion.div>

      <motion.div
        animate={{ y: [0, 25, 0], x: [0, -25, 0], rotate: [0, -8, 8, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/3 right-1/4 w-18 h-18 bg-purple-400/50 rounded-full flex items-center justify-center text-white text-3xl shadow-lg"
      >
        ☁️
      </motion.div>

      {/* Vertical timeline line */}
      <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-red-300 hidden md:block"></div>

      <div className="flex flex-col space-y-16 max-w-4xl mx-auto relative z-10">
        {steps.map((s, i) => {
          const isLeft = i % 2 === 0;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: isLeft ? -150 : 150 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, type: "spring" }}
              className={`flex flex-col md:flex-row items-center md:justify-between ${
                isLeft ? "md:flex-row" : "md:flex-row-reverse"
              } relative`}
            >
              {/* Step content */}
              <div className="bg-white p-6 rounded-2xl shadow-lg w-full md:w-5/12 text-center md:text-left hover:scale-105 transition-transform duration-500">
                <div className="text-4xl font-bold text-red-600 mb-2 flex items-center justify-center md:justify-start gap-2">
                  {s.step} {s.icon}
                </div>
                <h3 className="text-2xl font-bold mb-2">{s.title}</h3>
                <p className="text-gray-600">{s.desc}</p>
              </div>

              {/* Timeline circle */}
              <div className="hidden md:flex w-10 h-10 bg-red-600 rounded-full -translate-x-1/2 z-10 absolute left-1/2 top-1/2 transform -translate-y-1/2"></div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
