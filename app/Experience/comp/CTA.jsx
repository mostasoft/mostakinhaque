"use client";

import Link from "next/link";

export default function PortfolioCTA() {
  return (
    <section className="py-20 bg-gradient-to-r from-red-600 to-pink-600 text-white text-center px-6 lg:px-20">
      <h2 className="text-4xl font-bold mb-6">Interested in Working Together?</h2>
      <p className="text-lg mb-8">
        Let’s bring your ideas to life. Check out my portfolio and get in touch!
      </p>
      <Link
        href="/contact"
        className="px-8 py-3 bg-white text-red-600 rounded-full font-semibold hover:bg-gray-100 transition"
      >
        Contact Me
      </Link>
    </section>
  );
}
