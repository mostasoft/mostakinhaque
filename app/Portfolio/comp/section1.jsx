"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const categories = ["All", "Web", "Mobile", "UI/UX", "Full-Stack"];

const projects = [
  {
    title: "E-Commerce Platform",
    category: "Web",
    image: "/portfolio/ecommerce.jpg",
    description: "A scalable online store with Next.js, Stripe, and MongoDB.",
  },
  {
    title: "Social Media App",
    category: "Mobile",
    image: "/portfolio/social.jpg",
    description: "Cross-platform social app built with React Native.",
  },
  {
    title: "Dashboard Design",
    category: "UI/UX",
    image: "/portfolio/dashboard.jpg",
    description: "Modern admin dashboard UI with data visualization.",
  },
  {
    title: "Real Estate Website",
    category: "Full-Stack",
    image: "/portfolio/realestate.jpg",
    description: "Property listing platform with search and booking features.",
  },
  {
    title: "Portfolio Website",
    category: "Web",
    image: "/portfolio/portfolio.jpg",
    description: "Personal brand website with animations and blog.",
  },
];

export default function PortfolioPage() {
  const [filter, setFilter] = useState("All");

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <main className="min-h-screen bg-gray-50 py-16 px-6 lg:px-20">
      {/* Page Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          My <span className="text-red-600">Portfolio</span>
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Explore a collection of projects I’ve worked on — from web apps to UI
          design and mobile applications.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap justify-center gap-4 mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-5 py-2 rounded-full font-medium transition ${
              filter === cat
                ? "bg-red-600 text-white shadow-lg"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <motion.div
        layout
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
      >
        <AnimatePresence>
          {filteredProjects.map((project, i) => (
            <motion.div
              key={project.title}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="relative group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition cursor-pointer"
            >
              {/* Image */}
              <Image
                src={project.image}
                alt={project.title}
                width={500}
                height={350}
                className="object-cover w-full h-64 group-hover:scale-110 transition duration-500"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex flex-col justify-center items-center text-center text-white p-4">
                <h3 className="text-xl font-bold">{project.title}</h3>
                <p className="text-sm text-gray-200 mt-2">
                  {project.description}
                </p>
                <span className="mt-3 text-xs uppercase tracking-wide text-red-400">
                  {project.category}
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </main>
  );
}
