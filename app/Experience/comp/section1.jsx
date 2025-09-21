"use client";

import { motion } from "framer-motion";
import { FaReact, FaNodeJs, FaDatabase, FaCloud, FaUsers } from "react-icons/fa";
import Image from "next/image";

const expertise = [
  {
    title: "Frontend Development",
    description:
      "Crafting pixel-perfect, responsive, and accessible user interfaces with React, Next.js, and modern CSS frameworks like Tailwind.",
    icon: <FaReact className="text-blue-500 text-4xl" />,
    image: "/expertise/frontend.png",
    highlights: ["React / Next.js", "Tailwind / Chakra UI", "TypeScript", "Framer Motion"],
  },
  {
    title: "Backend Development",
    description:
      "Building scalable APIs and server-side logic with Node.js, Express, and databases for seamless application performance.",
    icon: <FaNodeJs className="text-green-600 text-4xl" />,
    image: "/expertise/backend.png",
    highlights: ["Node.js / Express", "REST & GraphQL APIs", "Authentication", "Microservices"],
  },
  {
    title: "Database & Cloud",
    description:
      "Designing efficient data models and deploying secure applications on modern cloud infrastructure.",
    icon: <FaDatabase className="text-purple-600 text-4xl" />,
    image: "/expertise/database.png",
    highlights: ["MongoDB / PostgreSQL", "Firebase", "AWS / Vercel / Netlify", "CI/CD Pipelines"],
  },
  {
    title: "Collaboration & Leadership",
    description:
      "Experienced in agile workflows, team leadership, and client communication to ensure smooth project delivery.",
    icon: <FaUsers className="text-orange-500 text-4xl" />,
    image: "/expertise/collaboration.png",
    highlights: ["Agile / Scrum", "Team Leadership", "Mentoring Juniors", "Clear Communication"],
  },
];

export default function Expertise() {
  return (
    <section className="relative bg-gradient-to-br from-gray-50 via-white to-gray-100 py-20 px-6 lg:px-20">
      {/* Section Header */}
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          My <span className="text-red-600">Expertise</span>
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          As a full-stack software developer, I combine technical excellence with strong problem-solving and teamwork skills.
        </p>
      </motion.div>

      {/* Expertise Grid */}
      <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
        {expertise.map((exp, i) => (
          <motion.div
            key={i}
            className="group relative bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl transition"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
          >
            {/* Image Banner */}
            <div className="relative w-full h-48">
              <Image
                src={exp.image}
                alt={exp.title}
                fill
                className="object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                {exp.icon}
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="text-2xl font-bold mb-3">{exp.title}</h3>
              <p className="text-gray-600 mb-4">{exp.description}</p>
              <div className="flex flex-wrap gap-2">
                {exp.highlights.map((point, idx) => (
                  <span
                    key={idx}
                    className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-medium"
                  >
                    {point}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Subtle Background Decoration */}
      <div className="absolute -top-10 -right-10 w-72 h-72 bg-red-100 rounded-full blur-3xl opacity-40 -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-40 -z-10"></div>
    </section>
  );
}
