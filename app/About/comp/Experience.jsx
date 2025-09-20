// app/components/ExperienceWithImage.tsx
"use client";

import Image from "next/image";
import {
  FaCode,
  FaUsers,
  FaProjectDiagram,
  FaLayerGroup,
} from "react-icons/fa";

const stats = [
  {
    id: 1,
    icon: <FaCode className="text-red-500 text-3xl" />,
    value: "6+",
    label: "Years Experience",
  },
  {
    id: 2,
    icon: <FaUsers className="text-red-500 text-3xl" />,
    value: "40+",
    label: "Happy Clients",
  },
  {
    id: 3,
    icon: <FaProjectDiagram className="text-red-500 text-3xl" />,
    value: "75+",
    label: "Projects Completed",
  },
  {
    id: 4,
    icon: <FaLayerGroup className="text-red-500 text-3xl" />,
    value: "12+",
    label: "Tech Stacks Mastered",
  },
];

export default function ExperienceWithImage() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Image */}
          <div className="relative w-full h-[400px] lg:h-[500px] rounded-lg overflow-hidden shadow-xl">
            <Image
              src="/team-photo.jpg" // Replace with your image (place inside /public)
              alt="Experience team photo"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black/40" />
            <div className="absolute bottom-0 p-6 text-white">
              <h3 className="text-xl font-bold">Digital Solutions Crafted with Experience</h3>
            </div>
          </div>

          {/* Right: Text + Stats */}
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Experience That Builds Trust
            </h2>
            <p className="text-gray-600 mb-8 text-lg leading-relaxed">
              Over the years, I've helped startups, entrepreneurs, and businesses bring their ideas to life through clean, efficient, and scalable web solutions. My experience is built on solving real-world problems using modern technologies.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((item) => (
                <div
                  key={item.id}
                  className="bg-gray-50 rounded-xl p-6 shadow hover:shadow-lg transition duration-300 flex flex-col items-center text-center"
                >
                  {item.icon}
                  <h4 className="text-3xl font-bold text-gray-800 mt-2">
                    {item.value}
                  </h4>
                  <p className="text-gray-600 mt-1">{item.label}</p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-10">
              <a
                href="/contact"
                className="inline-block bg-red-500 text-white px-6 py-3 rounded-lg font-semibold shadow hover:bg-red-600 transition"
              >
                Let’s Work Together
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
