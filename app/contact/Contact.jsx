"use client";

import { motion } from "framer-motion";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaArrowRight } from "react-icons/fa";

export default function ContactPage() {
  return (
    <main className="relative overflow-hidden bg-gray-50">
      {/* Floating accents */}
      <motion.div
        className="absolute top-20 left-10 w-40 h-40 bg-red-400/20 rounded-full blur-3xl"
        animate={{ y: [0, -40, 0] }}
        transition={{ repeat: Infinity, duration: 8 }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-60 h-60 bg-yellow-400/20 rounded-full blur-3xl"
        animate={{ x: [0, -50, 0] }}
        transition={{ repeat: Infinity, duration: 10 }}
      />

      {/* Hero */}
      <section className="py-24 text-center relative z-10">
        <motion.h1
          className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Get in <span className="text-red-600">Touch</span>
        </motion.h1>
        <motion.p
          className="text-lg text-gray-600 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          Have a project idea or just want to say hi? We’d love to hear from you.  
          Reach out today and let’s build something amazing together.
        </motion.p>
      </section>

      {/* Contact Info + Form */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 lg:px-20 py-20 grid md:grid-cols-2 gap-12">
        {/* Left: Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <h2 className="text-3xl font-bold mb-6">Contact Information</h2>

          <div className="flex items-center gap-4">
            <FaPhoneAlt className="text-red-600 text-xl" />
            <p className="text-gray-700">+1 (555) 123-4567</p>
          </div>
          <div className="flex items-center gap-4">
            <FaEnvelope className="text-red-600 text-xl" />
            <p className="text-gray-700">hello@yourcompany.com</p>
          </div>
          <div className="flex items-center gap-4">
            <FaMapMarkerAlt className="text-red-600 text-xl" />
            <p className="text-gray-700">123 Innovation Drive, Tech City</p>
          </div>
        </motion.div>

        {/* Right: Form */}
        <motion.form
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white p-8 rounded-2xl shadow-lg space-y-6"
        >
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Your Name
            </label>
            <input
              type="text"
              placeholder="John Doe"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Email Address
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Message
            </label>
            <textarea
              rows={4}
              placeholder="Tell us about your project..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none"
              required
            />
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full bg-red-600 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-red-700 transition"
          >
            Send Message <FaArrowRight />
          </motion.button>
        </motion.form>
      </section>
    </main>
  );
}
