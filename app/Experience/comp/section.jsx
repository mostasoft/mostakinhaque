"use client";

import { FaBriefcase, FaCertificate, FaCode } from "react-icons/fa";
import { motion } from "framer-motion";

const experiences = [
  {
    role: "Frontend Developer",
    company: "Tech Solutions Ltd.",
    duration: "2023 - Present",
    description:
      "Developed responsive web applications using React, Next.js, and Tailwind CSS. Collaborated with designers and backend developers to deliver projects on time.",
  },
  {
    role: "Freelance Web Developer",
    company: "Self-employed",
    duration: "2021 - 2023",
    description:
      "Built custom websites and WordPress solutions for small businesses and startups. Focused on SEO optimization and performance.",
  },
  {
    role: "Intern Web Developer",
    company: "Startup Hub",
    duration: "2020 - 2021",
    description:
      "Assisted in frontend development and bug fixing. Learned modern JavaScript frameworks and improved coding standards.",
  },
];

const skills = [
  { name: "React / Next.js", level: "Expert" },
  { name: "Tailwind CSS", level: "Advanced" },
  { name: "Node.js & Express", level: "Intermediate" },
  { name: "MongoDB", level: "Intermediate" },
  { name: "WordPress", level: "Advanced" },
];

const certifications = [
  { title: "JavaScript ES6+", issuer: "Udemy", year: 2022 },
  { title: "Full-Stack Web Development", issuer: "Coursera", year: 2023 },
  { title: "Responsive Web Design", issuer: "freeCodeCamp", year: 2021 },
];

export default function ExperiencePage() {
  return (
    <main className="min-h-screen bg-gray-50 mt-17 py-16 px-6 lg:px-20 space-y-24">
      {/* Page Header */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          My <span className="text-red-600">Experience</span>
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          A quick look at my professional journey, technical skills, and certifications.
        </p>
      </motion.div>

      {/* Experience Timeline */}
      <motion.div
        className="relative border-l-4 border-red-600 max-w-3xl mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            className="mb-10 ml-6"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
          >
            {/* Icon */}
            <span className="absolute -left-4 flex items-center justify-center w-8 h-8 bg-red-600 rounded-full ring-4 ring-gray-50">
              <FaBriefcase className="text-white" />
            </span>

            {/* Content */}
            <div className="p-6 bg-white rounded-lg shadow hover:shadow-lg transition">
              <h2 className="text-xl font-bold text-gray-900">{exp.role}</h2>
              <h3 className="text-md font-medium text-red-600">{exp.company}</h3>
              <span className="block text-sm text-gray-500 mb-3">{exp.duration}</span>
              <p className="text-gray-700 leading-relaxed">{exp.description}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Skills Section */}
      <motion.div
        className="max-w-4xl mx-auto text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <h2 className="text-3xl font-bold mb-8 flex items-center justify-center gap-2">
          <FaCode className="text-red-600" /> Technical Skills
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skills.map((skill, i) => (
            <motion.div
              key={i}
              className="p-4 bg-white shadow rounded-lg hover:bg-red-50 transition"
              whileHover={{ scale: 1.05 }}
            >
              <h3 className="text-lg font-semibold">{skill.name}</h3>
              <p className="text-gray-500">{skill.level}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Certifications Section */}
      <motion.div
        className="max-w-4xl mx-auto text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <h2 className="text-3xl font-bold mb-8 flex items-center justify-center gap-2">
          <FaCertificate className="text-red-600" /> Certifications
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certifications.map((cert, i) => (
            <motion.div
              key={i}
              className="p-6 bg-white shadow rounded-lg hover:bg-red-50 transition"
              whileHover={{ y: -5 }}
            >
              <h3 className="text-lg font-semibold">{cert.title}</h3>
              <p className="text-gray-500">{cert.issuer}</p>
              <span className="text-sm text-gray-400">{cert.year}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Call to Action */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl font-bold mb-4">Want to Work Together?</h2>
        <p className="text-gray-600 mb-6">
          I’m open to freelance opportunities, collaborations, or full-time roles.
        </p>
        <a
          href="/contact"
          className="bg-red-600 text-white px-6 py-3 rounded-full font-medium hover:bg-red-700 transition"
        >
          Contact Me
        </a>
      </motion.div>
    </main>
  );
}
