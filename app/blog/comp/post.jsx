"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const featured = {
  title: "How AI is Transforming Web Development in 2025",
  desc: "Discover the latest trends in AI-driven development, automation, and how it’s shaping the future of coding.",
  img: "/blog/ai-webdev.jpg",
  author: "John Doe",
  date: "Sep 15, 2025",
};

const sidePosts = [
  {
    title: "10 UI/UX Trends You Can’t Ignore",
    img: "/blog/uiux-trends.jpg",
    date: "Sep 10, 2025",
  },
  {
    title: "Scaling SaaS Applications on the Cloud",
    img: "/blog/saas-cloud.jpg",
    date: "Sep 7, 2025",
  },
  {
    title: "React vs Next.js: Which One to Choose?",
    img: "/blog/react-next.jpg",
    date: "Sep 5, 2025",
  },
];

export function FeaturedPost() {
   return (
    <section id="featured" className="py-20 bg-gray-50 px-6 lg:px-20">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
        Featured <span className="text-red-600">Post</span>
      </h2>

      <div className="grid lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {/* Main featured post */}
        <motion.div
          className="lg:col-span-2 relative rounded-2xl overflow-hidden shadow-lg group cursor-pointer"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
        >
          <Image
            src={featured.img}
            alt={featured.title}
            width={900}
            height={600}
            className="w-full h-[420px] object-cover group-hover:scale-105 transition duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent p-8 flex flex-col justify-end">
            <p className="text-sm text-gray-200 mb-2">
              {featured.author} • {featured.date}
            </p>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
              {featured.title}
            </h3>
            <p className="text-gray-300">{featured.desc}</p>
          </div>
        </motion.div>

        {/* Side posts */}
        <div className="flex flex-col gap-6">
          {sidePosts.map((post, i) => (
            <motion.div
              key={i}
              className="flex items-center gap-4 rounded-xl overflow-hidden bg-white shadow hover:shadow-lg cursor-pointer group"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <Image
                src={post.img}
                alt={post.title}
                width={140}
                height={120}
                className="object-cover w-40 h-28 group-hover:scale-110 transition duration-500"
              />
              <div className="p-3">
                <p className="text-xs text-gray-500 mb-1">{post.date}</p>
                <h4 className="text-base font-semibold text-gray-800 group-hover:text-red-600">
                  {post.title}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
