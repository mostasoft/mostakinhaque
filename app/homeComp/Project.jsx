// app/components/InteractiveProjectShowcase.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "Built a scalable e-commerce site with Next.js and Stripe integration.",
    imageUrl: "/projects/ecommerce.jpg",
    link: "/projects/ecommerce",
    categories: ["E-Commerce", "React", "Stripe"],
  },
  {
    id: 2,
    title: "Portfolio Website",
    description: "A responsive portfolio with dark mode and smooth animations.",
    imageUrl: "/projects/portfolio.jpg",
    link: "/projects/portfolio",
    categories: ["Portfolio", "Next.js", "Tailwind"],
  },
  {
    id: 3,
    title: "SaaS Dashboard",
    description: "Interactive dashboard with real-time analytics and user management.",
    imageUrl: "/projects/dashboard.jpg",
    link: "/projects/dashboard",
    categories: ["SaaS", "React", "Dashboard"],
  },
  {
    id: 4,
    title: "Blog Platform",
    description: "Clean blog platform with markdown support and SEO optimization.",
    imageUrl: "/projects/blog.jpg",
    link: "/projects/blog",
    categories: ["Blog", "Next.js", "SEO"],
  },
];

const allCategories = [
  "All",
  ...new Set(projects.flatMap((p) => p.categories)),
];

export default function InteractiveProjectShowcase() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Filter projects by selected category
  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.categories.includes(selectedCategory));

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <h2 className="text-4xl font-bold text-gray-900 text-center mb-6">
          Interactive Project Showcase
        </h2>
        <p className="text-gray-600 max-w-3xl mx-auto text-center mb-12">
          Filter projects by category and explore details with smooth animations.
        </p>

        {/* Categories Filter */}
        <div className="flex justify-center flex-wrap gap-4 mb-12">
          {allCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full font-semibold border-2 transition-colors duration-300 ${
                selectedCategory === cat
                  ? "bg-red-500 border-red-500 text-white"
                  : "border-gray-300 text-gray-700 hover:bg-red-100 hover:border-red-400"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          <AnimatePresence>
            {filteredProjects.map(({ id, title, description, imageUrl, link }) => (
              <motion.a
                key={id}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                whileHover={{ scale: 1.05 }}
                className="group rounded-lg overflow-hidden shadow-lg bg-white cursor-pointer"
              >
                <div className="relative h-56 w-full overflow-hidden">
                  <Image
                    src={imageUrl}
                    alt={title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    priority={id === 1}
                  />
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <span className="text-white font-semibold text-lg tracking-wide">
                      View Project
                    </span>
                  </motion.div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {title}
                  </h3>
                  <p className="text-gray-600">{description}</p>
                </div>
              </motion.a>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
