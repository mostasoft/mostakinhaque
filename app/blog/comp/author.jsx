"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FaLinkedin, FaTwitter, FaFacebook, FaArrowRight } from "react-icons/fa";

export default function AboutAuthor() {
  return (
    <section className="py-20 bg-gradient-to-r from-gray-50 to-gray-100 px-6 lg:px-20">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Author Image */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <Image
            src="/author.jpg"
            alt="Author"
            width={400}
            height={400}
            className="rounded-2xl shadow-xl object-cover"
          />
          {/* Floating Circle Accent */}
          <motion.div
            className="absolute -top-6 -left-6 w-24 h-24 rounded-full bg-red-500/20 blur-2xl"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 6 }}
          />
        </motion.div>

        {/* Author Info */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold mb-4">
            About the <span className="text-red-600">Author</span>
          </h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Hi 👋, I’m <span className="font-semibold">John Doe</span>, a
            full-stack developer and tech enthusiast passionate about creating
            scalable web solutions, modern UI/UX designs, and writing about the
            latest trends in software engineering.  
          </p>

          {/* Interactive Stats */}
          <div className="flex gap-6 mb-6">
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="bg-white px-6 py-4 rounded-xl shadow text-center"
            >
              <h3 className="text-2xl font-bold text-red-600">120+</h3>
              <p className="text-sm text-gray-600">Articles</p>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="bg-white px-6 py-4 rounded-xl shadow text-center"
            >
              <h3 className="text-2xl font-bold text-red-600">15k</h3>
              <p className="text-sm text-gray-600">Readers</p>
            </motion.div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4 mb-6">
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 text-white hover:bg-red-600 transition"
            >
              <FaLinkedin />
            </a>
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 text-white hover:bg-red-600 transition"
            >
              <FaTwitter />
            </a>
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 text-white hover:bg-red-600 transition"
            >
              <FaFacebook />
            </a>
          </div>

          {/* Call to Action */}
          <motion.a
            href="#"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 bg-red-600 text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:bg-red-700 transition"
          >
            Read My Articles <FaArrowRight />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
