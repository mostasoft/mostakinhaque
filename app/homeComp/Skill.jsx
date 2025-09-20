"use client";
import { Doughnut, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
} from "chart.js";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
);

export default function SkillsSection() {
  // Programming Languages (Doughnut)
  const languagesData = {
    labels: ["Javascript",  "PHP", "Python", "Ruby", "PHP", "PHP" ],
    datasets: [
      {
        data: [40, 25, 20, 15],
        backgroundColor: ["#264653", "#2a9d8f", "#e76f51", "#4cc9f0"],
        borderWidth: 0,
      },
    ],
  };

  // Design (Bar Chart)
 const designData = {
  labels: [
    "Figma", "Balsamiq", "Omnigraffle", "Illustrator",
    "Photoshop", "Sketch", "Adobe XD"
  ],
  datasets: [
    {
      label: "Design Skills",
      data: [85, 60, 40, 40, 80, 55, 70], 
      backgroundColor: [
        "#264653", "#2a9d8f", "#e76f51", "#4cc9f0",
        "#f4a261", "#9d4edd", "#06d6a0"
      ],
    },
  ],
};


  // Libraries & Frameworks (Bar Chart)
  const frameworkData = {
  labels: [
    "React", "Next.js", "Vue", "Angular",
    "D3.js", "Backbone.js", "Express", "Tailwind CSS"
  ],
  datasets: [
    {
      label: "Framework Skills",
      data: [90, 80, 60, 50, 75, 40, 85, 95], 
      backgroundColor: [
        "#264653", "#2a9d8f", "#e76f51", "#4cc9f0",
        "#f4a261", "#9d4edd", "#06d6a0", "#118ab2"
      ],
    },
  ],
};


  const barOptions = {
    responsive: true,
    plugins: { legend: { display: false } },
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">
          Skills & Expertise
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl p-6 shadow-md">
            <h3 className="text-lg font-semibold mb-4 text-center">
              Programming Languages
            </h3>
            <Doughnut data={languagesData} />
          </div>
          <div className="bg-white flex items-center  rounded-2xl p-6 shadow-md">
           <div>
             <h3 className="text-lg font-semibold mb-4 text-center">Design</h3>
            <Bar data={designData} options={barOptions} />
           </div>
          </div>
          <div className="bg-white flex items-center  rounded-2xl p-6 shadow-md">
           <div className="">
             <h3 className="text-lg font-semibold mb-4 text-center">
              Libraries & Frameworks
            </h3>
            <Bar data={frameworkData} options={barOptions} />
           </div>
          </div>
        </div>
      </div>
    </section>
  );
}
