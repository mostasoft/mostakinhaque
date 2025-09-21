"use client";

import { FaCheckCircle, FaUsers, FaCodeBranch } from "react-icons/fa";

const stats = [
  { icon: <FaCheckCircle className="text-red-600 text-3xl" />, label: "Completed Projects", value: "45+" },
  { icon: <FaUsers className="text-blue-600 text-3xl" />, label: "Clients Served", value: "20+" },
  { icon: <FaCodeBranch className="text-green-600 text-3xl" />, label: "Repositories", value: "30+" },
];

export default function PortfolioStats() {
  return (
    <section className="py-16 bg-gray-50 px-6 lg:px-20">
      <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8 text-center">
        {stats.map((s, i) => (
          <div key={i} className="p-6 bg-white rounded-xl shadow hover:shadow-xl transition">
            <div className="flex justify-center mb-3">{s.icon}</div>
            <h3 className="text-3xl font-bold">{s.value}</h3>
            <p className="text-gray-600">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
