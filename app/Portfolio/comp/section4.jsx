// PortfolioCategories.tsx
"use client";

import { FaLaptopCode, FaMobileAlt, FaPalette, FaCloud } from "react-icons/fa";

const categories = [
  { name: "Web Apps", desc: "Responsive websites & full-stack apps", icon: <FaLaptopCode size={36} /> },
  { name: "Mobile Apps", desc: "Cross-platform solutions with React Native", icon: <FaMobileAlt size={36} /> },
  { name: "UI/UX", desc: "Design systems and modern interfaces", icon: <FaPalette size={36} /> },
  { name: "SaaS", desc: "Software as a Service platforms", icon: <FaCloud size={36} /> },
];

export default function PortfolioCategories() {
  return (
    <section className="py-20 px-6 lg:px-20 bg-gray-50">
      <h2 className="text-4xl font-extrabold text-center mb-16">
        Portfolio <span className="text-red-600">Categories</span>
      </h2>

      <div className="max-w-4xl mx-auto space-y-12">
        {categories.map((c, i) => (
          <div
            key={i}
            className="flex flex-col md:flex-row items-center md:items-start gap-6 group hover:bg-white shadow-md rounded-xl p-6 transition-all duration-500"
          >
            {/* Icon */}
            <div className="flex-shrink-0 w-20 h-20 rounded-full bg-red-100 flex items-center justify-center text-red-600 text-3xl md:text-4xl transform group-hover:scale-110 transition-transform duration-500">
              {c.icon}
            </div>

            {/* Text */}
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-2xl font-bold mb-1 text-gray-800 group-hover:text-red-600 transition-colors duration-300">
                {c.name}
              </h3>
              <p className="text-gray-600">{c.desc}</p>
            </div>

            {/* Optional line accent */}
            <div className="hidden md:block flex-shrink-0 w-1 bg-red-200 rounded-full h-full"></div>
          </div>
        ))}
      </div>
    </section>
  );
}
