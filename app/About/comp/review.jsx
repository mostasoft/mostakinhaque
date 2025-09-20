"use client";

import { useEffect, useState, useRef } from "react";
import { FaQuoteLeft, FaQuoteRight } from "react-icons/fa";
import { motion } from "framer-motion";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "CEO, Acme Corp",
    photo: "/testimonials/sarah.jpg",
    quote:
      "Mostakin delivered our project 2 weeks early. Extremely professional and skilled. Highly recommended!",
  },
  {
    id: 2,
    name: "Mark Wilson",
    role: "Product Manager, BetaTech",
    photo: "/testimonials/mark.jpg",
    quote:
      "The communication was seamless and the quality outstanding. I will definitely work with Mostakin again.",
  },
  {
    id: 3,
    name: "Emily Davis",
    role: "Founder, StartupX",
    photo: "/testimonials/emily.jpg",
    quote:
      "Mostakin's attention to detail and creativity made all the difference in our project’s success.",
  },
  {
    id: 4,
    name: "John Smith",
    role: "CTO, TechSolutions",
    photo: "/testimonials/john.jpg",
    quote:
      "Highly skilled developer who understands requirements clearly and delivers on time.",
  },
  {
    id: 5,
    name: "Lisa Ray",
    role: "Marketing Lead, Creatify",
    photo: "/testimonials/lisa.jpg",
    quote:
      "The best freelancer I’ve worked with — super responsive and very talented!",
  },
];

// Responsive visible count hook
function useVisibleCount() {
  const [count, setCount] = useState(1);

  useEffect(() => {
    function updateCount() {
      if (window.innerWidth >= 1024) setCount(3);
      else if (window.innerWidth >= 640) setCount(2);
      else setCount(1);
    }

    updateCount();
    window.addEventListener("resize", updateCount);
    return () => window.removeEventListener("resize", updateCount);
  }, []);

  return count;
}

export default function InteractiveTestimonials() {
  const visibleCount = useVisibleCount();
  const [startIndex, setStartIndex] = useState(0);
  const timeoutRef = useRef(null);

  // Reset auto-scroll timer
  const resetAutoScroll = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      nextSlide();
    }, 5000);
  };

  // Go to next slide
  const nextSlide = () => {
    setStartIndex((prev) => (prev + visibleCount) % testimonials.length);
  };

  // Go to previous slide
  const prevSlide = () => {
    setStartIndex((prev) =>
      (prev - visibleCount + testimonials.length) % testimonials.length
    );
  };

  // Start auto-scroll on mount and reset on slide change
  useEffect(() => {
    resetAutoScroll();
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [startIndex, visibleCount]);

  // Prepare the testimonials to display in current slide
  const displayed = [];
  for (let i = 0; i < visibleCount; i++) {
    displayed.push(testimonials[(startIndex + i) % testimonials.length]);
  }

  // Width for draggable container (total cards * width per card)
  // Assume ~320px per card + 32px gap for calculation (tweak as needed)
  const cardWidth = 320;
  const gap = 32;
  const totalWidth = displayed.length * (cardWidth + gap);

  return (
    <section className="py-20 bg-red-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
        <h2 className="text-4xl font-bold mb-12 text-gray-900">What Clients Say</h2>

        {/* Carousel Container */}
        <div className="relative overflow-hidden">
          {/* Draggable testimonial cards container */}
          <motion.div
            className="flex gap-8 cursor-grab select-none"
            drag="x"
            dragConstraints={{ left: -totalWidth + visibleCount * (cardWidth + gap), right: 0 }}
            dragElastic={0.1}
            onDragStart={() => {
              if (timeoutRef.current) clearTimeout(timeoutRef.current);
            }}
            onDragEnd={() => {
              resetAutoScroll();
            }}
          >
            {displayed.map(({ id, name, role, photo, quote }) => (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="relative bg-white rounded-xl shadow-lg p-8 max-w-xs flex-shrink-0"
                style={{ width: cardWidth }}
              >
                <FaQuoteLeft className="text-red-500 text-4xl absolute top-6 left-6 opacity-20" />
                <p className="text-gray-700 italic mb-6 text-lg leading-relaxed">{quote}</p>
                <div className="flex items-center justify-center space-x-4">
                  <img
                    src={photo}
                    alt={name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-red-500"
                  />
                  <div className="text-left">
                    <p className="font-semibold text-gray-900">{name}</p>
                    <p className="text-red-500 text-sm">{role}</p>
                  </div>
                </div>
                <FaQuoteRight className="text-red-500 text-4xl absolute bottom-6 right-6 opacity-20" />
              </motion.div>
            ))}
          </motion.div>

          {/* Prev/Next buttons */}
          <button
            onClick={() => {
              prevSlide();
              resetAutoScroll();
            }}
            aria-label="Previous testimonials"
            className="absolute top-1/2 left-0 -translate-y-1/2 bg-red-500 hover:bg-red-600 text-white rounded-full p-3 focus:outline-none focus:ring-2 focus:ring-red-400 transition"
          >
            &#8592;
          </button>
          <button
            onClick={() => {
              nextSlide();
              resetAutoScroll();
            }}
            aria-label="Next testimonials"
            className="absolute top-1/2 right-0 -translate-y-1/2 bg-red-500 hover:bg-red-600 text-white rounded-full p-3 focus:outline-none focus:ring-2 focus:ring-red-400 transition"
          >
            &#8594;
          </button>
        </div>
      </div>
    </section>
  );
}
