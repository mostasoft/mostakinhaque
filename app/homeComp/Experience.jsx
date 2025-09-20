// app/components/Experience.tsx
"use client";

import React from "react";
import { motion } from "framer-motion";

const experiences = [
  {
    role: "Frontend Developer",
    company: "Mostasoft Ltd",
    duration: "Jan 2023 - Present",
    description:
      "Developed and maintained responsive websites using React, Next.js, and Tailwind CSS. Optimized performance and implemented reusable components.",
  },
  {
    role: "WordPress Developer",
    company: "Freelance",
    duration: "Jun 2022 - Dec 2022",
    description:
      "Built custom WordPress themes and plugins, integrated APIs, and managed client websites for SEO and performance.",
  },
  {
    role: "Digital Marketing Intern",
    company: "Marketing Hub",
    duration: "Jan 2022 - May 2022",
    description:
      "Managed social media campaigns, email marketing, and analytics to improve client engagement and conversion rates.",
  },
];

const Experience = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">Experience & Work History</h2>

        <div className="relative">
          {/* Vertical timeline line */}
          <div className="absolute left-5 md:left-1/2 transform md:-translate-x-1/2 h-full border-l-2 border-gray-300"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative w-full md:w-1/2 md:px-6 ${
                  index % 2 !== 0 ? "md:ml-auto" : ""
                }`}
              >
                <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
                  <h3 className="text-xl font-semibold">{exp.role}</h3>
                  <p className="text-gray-500">{exp.company}</p>
                  <p className="text-gray-400 text-sm mb-3">{exp.duration}</p>
                  <p className="text-gray-700">{exp.description}</p>
                </div>

                {/* Timeline circle */}
                <span className="absolute top-6 left-0 md:-left-6 w-6 h-6 bg-blue-500 rounded-full border-4 border-white shadow-lg"></span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
