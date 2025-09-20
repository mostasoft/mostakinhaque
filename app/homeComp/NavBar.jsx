// app/components/Navbar.tsx
"use client";

import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Services", href: "#services" },
    { name: "Blog", href: "#blog" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="w-full fixed top-0 left-0 bg-white shadow z-50">
      <div className="container mx-auto flex justify-between items-center py-4 px-6 lg:px-20">
        {/* Logo */}
        <a href="#" className="text-2xl font-bold text-gray-900">
          <span className="text-red-600">M</span>OSTAKIN
        </a>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 font-medium text-gray-700">
          {links.map((link, i) => (
            <li key={i}>
              <a
                href={link.href}
                className="hover:text-red-600 transition-colors"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-2xl text-gray-700"
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <ul className="md:hidden bg-white shadow-lg flex flex-col space-y-4 py-6 px-6 font-medium text-gray-700">
          {links.map((link, i) => (
            <li key={i}>
              <a
                href={link.href}
                className="hover:text-red-600 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
