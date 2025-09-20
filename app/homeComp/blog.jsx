// app/components/BlogSection.tsx
"use client";

import React from "react";
import { motion } from "framer-motion";

const blogs = [
  {
    title: "How to Improve Web Performance in 2025",
    snippet: "Learn the latest tips and tricks to speed up your website and enhance user experience...",
    date: "Sep 15, 2025",
    category: "Web Development",
    readTime: "5 min read",
    image: "/blog/performance.jpg",
    link: "#",
  },
  {
    title: "Top 10 Tailwind CSS Tricks Every Developer Should Know",
    snippet: "Tailwind CSS is powerful. Here are 10 tricks that will boost your productivity and design skills...",
    date: "Aug 28, 2025",
    category: "CSS",
    readTime: "4 min read",
    image: "/blog/tailwind.jpg",
    link: "#",
  },
  {
    title: "Next.js vs React: Which Should You Choose in 2025?",
    snippet: "Both Next.js and React are popular, but which is better for your next project? Let’s break it down...",
    date: "Jul 10, 2025",
    category: "Frontend",
    readTime: "6 min read",
    image: "/blog/nextjs.jpg",
    link: "#",
  },
  {
    title: "The Ultimate Guide to SEO in 2025",
    snippet: "SEO strategies are constantly evolving. Here’s what you need to do to stay ahead of the competition...",
    date: "Jun 15, 2025",
    category: "Marketing",
    readTime: "7 min read",
    image: "/blog/seo.jpg",
    link: "#",
  },
];

const BlogSection = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">Latest Blogs & Insights</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Featured blog */}
          {blogs.slice(0, 1).map((blog, index) => (
            <motion.a
              key={index}
              href={blog.link}
              className="md:col-span-2 relative group overflow-hidden rounded-3xl shadow-2xl block"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative h-96 md:h-full">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent p-6 flex flex-col justify-end">
                  <p className="text-sm text-gray-300">{blog.date} • {blog.readTime}</p>
                  <h3 className="text-3xl font-bold text-white mb-2">{blog.title}</h3>
                  <p className="text-gray-200">{blog.snippet}</p>
                  <span className="text-blue-400 font-semibold mt-3 inline-block">Read More →</span>
                </div>
              </div>
            </motion.a>
          ))}

          {/* Other blogs */}
          <div className="space-y-6">
            {blogs.slice(1).map((blog, index) => (
              <motion.a
                key={index}
                href={blog.link}
                className="group relative block rounded-2xl shadow-lg overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
              >
                <div className="relative h-48">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/30 p-4 flex flex-col justify-end">
                    <p className="text-xs text-gray-200">{blog.category} • {blog.readTime}</p>
                    <h4 className="text-lg font-semibold text-white">{blog.title}</h4>
                    <span className="text-blue-400 font-semibold mt-1 inline-block">Read More →</span>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
