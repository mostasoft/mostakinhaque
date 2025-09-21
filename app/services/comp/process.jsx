"use client";

import { motion } from "framer-motion";

const processSteps = [
  { step: "01", title: "Requirement Analysis", desc: "Understanding client needs." },
  { step: "02", title: "Design & Prototyping", desc: "Wireframes and UI/UX design." },
  { step: "03", title: "Development", desc: "Clean, scalable code." },
  { step: "04", title: "Launch & Support", desc: "Deploy and maintain your project." },
];

export function ProcessSection() {
  return (
    <section className="py-20 px-6 lg:px-20 bg-gray-50 relative">
      <h2 className="text-4xl font-extrabold text-center mb-16">
        Our <span className="text-red-600">Process</span>
      </h2>

      {/* Vertical timeline line */}
      <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-red-300 hidden md:block"></div>

      <div className="flex flex-col space-y-16 max-w-4xl mx-auto relative z-10">
        {processSteps.map((s, i) => {
          const isLeft = i % 2 === 0;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: isLeft ? -150 : 150 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, type: "spring" }}
              className={`flex flex-col md:flex-row items-center md:justify-between ${
                isLeft ? "md:flex-row" : "md:flex-row-reverse"
              } relative`}
            >
              {/* Step content */}
              <div className="bg-white p-6 rounded-2xl shadow-lg w-full md:w-5/12 text-center md:text-left hover:scale-105 transition-transform duration-500">
                <div className="text-4xl font-bold text-red-600 mb-2">{s.step}</div>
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
