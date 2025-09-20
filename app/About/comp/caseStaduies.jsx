"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const projects = [
  {
    id: 1,
    name: "E-Commerce Platform",
    goal:
      "Create a scalable and user-friendly e-commerce site with smooth checkout.",
    solution:
      "Built a responsive React + Next.js frontend integrated with Stripe for seamless payments.",
    tech: ["Next.js", "React", "Stripe", "Tailwind CSS"],
    outcome:
      "Increased sales by 35% within 3 months and reduced cart abandonment by 20%.",
    link: "https://github.com/yourusername/ecommerce-platform",
  },
  {
    id: 2,
    name: "Portfolio Website",
    goal: "Showcase personal work and attract new clients.",
    solution:
      "Designed a clean, minimalistic website optimized for SEO and fast load times.",
    tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
    outcome: "Grew client inquiries by 50% and improved bounce rate by 30%.",
    link: "https://yourportfolio.com",
  },
  {
    id: 3,
    name: "Project Management Tool",
    goal: "Simplify team collaboration and task tracking.",
    solution:
      "Developed a real-time collaborative app using WebSockets and React context API.",
    tech: ["React", "Node.js", "Socket.io", "MongoDB"],
    outcome:
      "Improved team productivity by 40% and reduced project delays significantly.",
    link: "https://github.com/yourusername/project-management-tool",
  },
];

export default function CaseStudies() {
  const [hovered, setHovered] = useState(null);

  return (
    <section className="py-20 bg-gradient-to-br from-red-50 to-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <h2 className="text-5xl font-extrabold text-center text-red-600 mb-14 drop-shadow-md">
          Featured Projects
        </h2>

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const isHovered = hovered === project.id;
            return (
              <motion.a
                key={project.id}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setHovered(project.id)}
                onMouseLeave={() => setHovered(null)}
                className="group bg-white rounded-xl shadow-lg p-8 cursor-pointer flex flex-col justify-between border border-transparent hover:border-red-400 transition"
                whileHover={{ scale: 1.05 }}
              >
                <div>
                  <h3 className="text-2xl font-semibold mb-2 text-red-600 group-hover:text-red-700 transition">
                    {project.name}
                  </h3>
                  <p className="text-gray-700 mb-4">{project.goal}</p>
                  <p className="text-gray-600 italic mb-4">{project.solution}</p>
                </div>
                <div className="mt-auto">
                  <p className="font-semibold mb-2">Tech Used:</p>
                  <ul className="flex flex-wrap gap-2 text-sm text-red-500 font-medium">
                    {project.tech.map((techItem, i) => (
                      <li
                        key={i}
                        className="bg-red-100 rounded-full px-3 py-1 whitespace-nowrap"
                      >
                        {techItem}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-gray-700 font-medium">
                    <strong>Outcome:</strong> {project.outcome}
                  </p>
                </div>
              </motion.a>
            );
          })}
        </div>

        <div className="text-center mt-16">
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 font-semibold rounded-full bg-red-600 text-white shadow-lg hover:bg-red-700 transition"
          >
            View Full Portfolio
          </a>
        </div>
      </div>
    </section>
  );
}
