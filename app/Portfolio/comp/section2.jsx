"use client";

import Image from "next/image";

const featured = [
  {
    title: "AI SaaS Dashboard",
    desc: "A powerful SaaS dashboard with AI integration and analytics.",
    image: "/portfolio/saas.jpg",
  },
  {
    title: "Healthcare Web App",
    desc: "Patient management system with secure login and telemedicine features.",
    image: "/portfolio/health.jpg",
  },
];

export default function FeaturedProjects() {
  return (
    <section className="py-20 bg-white px-6 lg:px-20">
      <h2 className="text-3xl font-bold mb-10 text-center">
        Featured <span className="text-red-600">Projects</span>
      </h2>
      <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
        {featured.map((proj, i) => (
          <div
            key={i}
            className="rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition"
          >
            <Image
              src={proj.image}
              alt={proj.title}
              width={600}
              height={400}
              className="object-cover w-full h-72"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">{proj.title}</h3>
              <p className="text-gray-600">{proj.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
