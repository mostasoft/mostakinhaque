"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { FaCode, FaUsers, FaTrophy, FaProjectDiagram } from "react-icons/fa";

const skills = [
  { name: "Frontend (React / Next.js)", level: 90 },
  { name: "Backend (Node.js / Express)", level: 85 },
  { name: "Databases (MongoDB / SQL)", level: 80 },
  { name: "Cloud & DevOps", level: 75 },
  { name: "Teamwork & Communication", level: 95 },
];

export default function SkillsAchievements() {
  const [counts, setCounts] = useState({ projects: 0, clients: 0, years: 0, awards: 0 });

  useEffect(() => {
    // Animate counters
    let start = 0;
    const interval = setInterval(() => {
      start++;
      setCounts({
        projects: Math.min(start * 2, 40),
        clients: Math.min(start, 15),
        years: Math.min(start / 2, 5),
        awards: Math.min(start / 3, 3),
      });
      if (start >= 40) clearInterval(interval);
    }, 50);
  }, []);

  return (
    <section className="relative bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white py-20 px-6 lg:px-20">
      {/* Section Header */}
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Skills & <span className="text-red-500">Achievements</span>
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          A snapshot of my technical expertise and milestones achieved over my career as a software developer.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
        {/* Skills with progress bars */}
        <motion.div
          className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-lg"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl font-bold mb-6">My Skills</h3>
          <div className="space-y-6">
            {skills.map((skill, i) => (
              <div key={i}>
                <div className="flex justify-between mb-2">
                  <span>{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                  <motion.div
                    className="h-3 bg-red-500 rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, delay: i * 0.2 }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Achievements counters */}
        <motion.div
          className="grid grid-cols-2 gap-6"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="bg-white/10 p-6 rounded-xl text-center shadow-lg">
            <FaProjectDiagram className="text-red-400 text-4xl mx-auto mb-3" />
            <h4 className="text-3xl font-bold">{counts.projects}+</h4>
            <p className="text-gray-400">Projects Completed</p>
          </div>
          <div className="bg-white/10 p-6 rounded-xl text-center shadow-lg">
            <FaUsers className="text-blue-400 text-4xl mx-auto mb-3" />
            <h4 className="text-3xl font-bold">{counts.clients}+</h4>
            <p className="text-gray-400">Happy Clients</p>
          </div>
          <div className="bg-white/10 p-6 rounded-xl text-center shadow-lg">
            <FaCode className="text-green-400 text-4xl mx-auto mb-3" />
            <h4 className="text-3xl font-bold">{counts.years}+</h4>
            <p className="text-gray-400">Years Experience</p>
          </div>
          <div className="bg-white/10 p-6 rounded-xl text-center shadow-lg">
            <FaTrophy className="text-yellow-400 text-4xl mx-auto mb-3" />
            <h4 className="text-3xl font-bold">{counts.awards}</h4>
            <p className="text-gray-400">Awards Won</p>
          </div>
        </motion.div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-500/20 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl -z-10"></div>
    </section>
  );
}
