"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HiLightBulb,
  HiPencil,
  HiCodeBracket,
  HiRocketLaunch,
} from "react-icons/hi2";


const steps = [
  {
    id: 1,
    title: "Idea / Brief",
    icon: <HiLightBulb className="w-8 h-8" />,
    description:
      "We start with your idea — discussing your goals, challenges, and vision. This phase ensures I fully understand your expectations to deliver the perfect solution tailored for you.",
    details: [
      "Initial consultation",
      "Goal setting and project scope",
      "Requirement gathering",
    ],
  },
  {
    id: 2,
    title: "Design & Feedback",
    icon: <HiPencil className="w-8 h-8" />,
    description:
      "Next, I create wireframes and prototypes for you to visualize the solution. We iterate designs together until you’re 100% satisfied.",
    details: [
      "Wireframes & mockups",
      "Design reviews & feedback",
      "Finalizing UI/UX",
    ],
  },
  {
    id: 3,
    title: "Development",
    icon: <HiCodeBracket className="w-8 h-8" />,
    description:
      "Then comes development — I code the project using best practices, ensuring quality, performance, and maintainability.",
    details: [
      "Clean, modular code",
      "Feature implementation",
      "Regular updates & demos",
    ],
  },
  {
    id: 4,
    title: "Launch & Support",
    icon: <HiRocketLaunch className="w-8 h-8" />,
    description:
      "Finally, I deploy your project and provide ongoing support. I’m here to ensure your success with maintenance, updates, and improvements.",
    details: [
      "Deployment & testing",
      "Post-launch support",
      "Future enhancements",
    ],
  },
];

export default function WorkProcess() {
  const [activeStep, setActiveStep] = useState(1);

  const progress = ((activeStep - 1) / (steps.length - 1)) * 100;

  return (
    <section className="py-24 bg-gradient-to-br from-red-50 to-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <h2 className="text-5xl font-extrabold mb-16 text-center text-red-600 drop-shadow-sm">
          How I Work
        </h2>

        {/* Progress bar */}
        <div className="relative max-w-4xl mx-auto h-3 bg-gray-200 rounded-full mb-20">
          <motion.div
            className="h-3 bg-red-500 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
          />
        </div>

        {/* Steps container */}
        <div className="flex flex-col lg:flex-row justify-between max-w-5xl mx-auto relative">
          {/* Steps circles & titles */}
          <div className="flex justify-between lg:flex-col lg:justify-start lg:space-y-16 space-x-8 lg:space-x-0 mb-12 lg:mb-0">
            {steps.map(({ id, title, icon }) => {
              const isActive = id === activeStep;
              const isCompleted = id < activeStep;

              return (
                <button
                  key={id}
                  onClick={() => setActiveStep(id)}
                  aria-current={isActive}
                  className={`flex flex-col items-center group focus:outline-none cursor-pointer
                    ${
                      isActive
                        ? "text-red-600"
                        : isCompleted
                        ? "text-red-400"
                        : "text-gray-400"
                    }
                    `}
                >
                  <div
                    className={`flex items-center justify-center w-20 h-20 rounded-full border-4 
                      ${
                        isActive
                          ? "border-red-600 bg-red-100 shadow-lg"
                          : isCompleted
                          ? "border-red-400 bg-red-50"
                          : "border-gray-300 bg-white"
                      }
                      transition`}
                  >
                    <motion.div
                      animate={{
                        scale: isActive ? 1.2 : 1,
                        rotate: isActive ? 10 : 0,
                      }}
                      transition={{ type: "spring", stiffness: 200, damping: 10 }}
                      className="text-red-600"
                    >
                      {icon}
                    </motion.div>
                  </div>
                  <span className="mt-4 text-lg font-semibold">{title}</span>
                </button>
              );
            })}
          </div>

          {/* Description / Details */}
          <div className="flex-1 bg-white rounded-xl shadow-xl p-10 max-w-3xl mx-auto lg:mx-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
              >
                <h3 className="text-3xl font-bold mb-4 text-red-600">
                  {steps.find((s) => s.id === activeStep)?.title}
                </h3>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  {steps.find((s) => s.id === activeStep)?.description}
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-600">
                  {steps
                    .find((s) => s.id === activeStep)
                    ?.details.map((detail, i) => (
                      <li key={i}>{detail}</li>
                    ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
