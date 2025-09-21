"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FaCircle, FaStar } from "react-icons/fa";

export default function InteractivePhotoText() {
  return (
    <section className="relative py-32 px-6 lg:px-20 bg-gray-50 overflow-hidden">
      {/* Floating background shapes */}
      <motion.div
        className="absolute top-10 left-10 w-20 h-20 bg-red-400/40 rounded-full mix-blend-multiply filter blur-2xl animate-bounce-slow"
        animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-20 right-20 w-32 h-32 bg-yellow-400/30 rounded-full mix-blend-multiply filter blur-3xl animate-bounce-slow"
        animate={{ y: [0, 30, 0], x: [0, -15, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
        {/* Image with interactive hover */}
        <motion.div
          className="md:w-1/2 relative rounded-3xl overflow-hidden shadow-2xl cursor-pointer"
          whileHover={{ scale: 1.05, rotate: 1 }}
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <Image
            src="/your-image.jpg" // Replace with your image
            alt="Portfolio Showcase"
            width={600}
            height={400}
            className="w-full h-auto object-cover"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-red-500/20 to-pink-500/20 mix-blend-overlay pointer-events-none"></div>
        </motion.div>

        {/* Text content */}
        <motion.div
          className="md:w-1/2 flex flex-col gap-6 text-center md:text-left relative z-10"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
            Innovative <span className="text-red-600">Design & Development</span>
          </h2>
          <p className="text-gray-600 text-lg">
            We blend creative design with modern technology to craft experiences
            that are visually stunning and highly functional. Our approach ensures
            every project is tailored for success.
          </p>
          <p className="text-gray-600 text-lg">
            From initial research to final deployment, our process focuses on
            user-centric solutions that engage, convert, and delight.
          </p>
           <motion.button
      whileHover={{ scale: 1.1, backgroundColor: "#f87171", boxShadow: "0 0 20px rgba(248, 113, 113, 0.6)" }}
      whileTap={{ scale: 0.95 }}
      animate={{ y: [0, -3, 0], boxShadow: ["0 0 10px rgba(248,113,113,0.4)", "0 0 20px rgba(248,113,113,0.6)", "0 0 10px rgba(248,113,113,0.4)"] }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      className="px-6 py-3 rounded-full bg-red-600 text-white font-semibold cursor-pointer"
    >
      Explore Projects
    </motion.button>
        </motion.div>
      </div>

      {/* Additional floating icons for interactivity */}
      <motion.div
        className="absolute top-1/4 right-1/3 text-yellow-400 text-4xl"
        animate={{ y: [0, -15, 0], rotate: [0, 20, -20, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <FaStar />
      </motion.div>

      <motion.div
        className="absolute bottom-1/3 left-1/4 text-red-400 text-3xl"
        animate={{ y: [0, 20, 0], rotate: [0, -15, 15, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <FaCircle />
      </motion.div>
    </section>
  );
}
