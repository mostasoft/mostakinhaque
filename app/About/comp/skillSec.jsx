// app/components/SkillsSection.tsx
"use client";

import { useState } from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

const skillCategories = ["All", "Frontend", "Backend", "Tools"];

const skills = [
  {
    id: 1,
    name: "React",
    category: "Frontend",
    level: 90,
    icon: (
      <svg
        className="w-10 h-10 text-blue-500"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        {/* React logo svg path */}
        <path d="M12 2C6.48 2 2 6.48 ..."/>
      </svg>
    ),
  },
  {
    id: 2,
    name: "Next.js",
    category: "Frontend",
    level: 85,
    icon: (
      <svg
        className="w-10 h-10 text-black"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        {/* Next.js logo svg path */}
      </svg>
    ),
  },
  {
    id: 3,
    name: "Node.js",
    category: "Backend",
    level: 80,
    icon: (
      <svg
        className="w-10 h-10 text-green-600"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        {/* Node.js logo svg path */}
      </svg>
    ),
  },
  {
    id: 4,
    name: "Tailwind CSS",
    category: "Frontend",
    level: 95,
    icon: (
      <svg
        className="w-10 h-10 text-teal-500"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        {/* Tailwind CSS logo svg path */}
      </svg>
    ),
  },
  {
    id: 5,
    name: "Docker",
    category: "Tools",
    level: 75,
    icon: (
      <svg
        className="w-10 h-10 text-blue-700"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        {/* Docker logo svg path */}
      </svg>
    ),
  },
];

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const { ref, inView } = useInView({ triggerOnce: true });
  const controls = useAnimation();

  if (inView) {
    controls.start("visible");
  }

  const filteredSkills =
    selectedCategory === "All"
      ? skills
      : skills.filter((skill) => skill.category === selectedCategory);

  const barVariants = {
    hidden: { width: 0 },
    visible: (level) => ({
      width: `${level}%`,
      transition: { duration: 1.5, ease: "easeOut" },
    }),
  };

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <h2 className="text-4xl font-bold text-gray-900 text-center mb-6">
          Skills & Tech Stack
        </h2>
        <p className="text-gray-600 text-center max-w-3xl mx-auto mb-12">
          Here’s a snapshot of the technologies I excel in, with my proficiency levels.
        </p>

        {/* Filter Buttons */}
        <div className="flex justify-center space-x-4 mb-12">
          {skillCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full border-2 font-semibold transition-colors duration-300 ${
                selectedCategory === cat
                  ? "bg-red-500 border-red-500 text-white"
                  : "border-gray-300 text-gray-700 hover:bg-red-100 hover:border-red-400"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10"
        >
          {filteredSkills.map(({ id, name, level, icon }) => (
            <div
              key={id}
              className="bg-gray-50 rounded-xl p-6 shadow hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex items-center space-x-4 mb-4">
                <div>{icon}</div>
                <h3 className="text-xl font-semibold">{name}</h3>
              </div>

              {/* Skill Bar */}
              <div className="w-full bg-gray-300 rounded-full h-4">
                <motion.div
                  className="h-4 rounded-full bg-red-500"
                  variants={barVariants}
                  initial="hidden"
                  animate={controls}
                  custom={level}
                />
              </div>
              <p className="text-right text-sm text-gray-600 mt-1">
                {level}%
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
