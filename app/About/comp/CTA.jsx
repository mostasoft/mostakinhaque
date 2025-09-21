"use client";

import { FaLinkedin } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";
import { MdEmail } from "react-icons/md";

export default function CallToAction() {
  return (
    <section className="bg-red-600 py-24 text-center">
      <h2 className="text-white text-4xl sm:text-5xl font-extrabold mb-8 drop-shadow-lg">
        💬 Ready to build something great together?
      </h2>
      <div className="space-x-5">
        <a
          href="mailto:mostasoft2@gmail.com"
          className="inline-block px-10 py-5 bg-white text-red-600 font-bold rounded-full shadow-lg hover:bg-red-50 transition"
        >
          <div className="flex justify-center items-center gap-1"><MdEmail /> Let's Talk</div>
          
        </a>
        <a
          href="https://wa.me/8801328562448?text=Hi%20Mostakin%2C%20I%20came%20from%20your%20website%20and%20would%20like%20to%20work%20with%20you!"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block  px-10 py-5 bg-white text-red-600 font-bold rounded-full shadow-lg hover:bg-red-50 transition"
        ><div className="flex justify-center items-center gap-1"><IoLogoWhatsapp /> Let's Talk</div>
        </a>

        <a
          href="https://www.linkedin.com/in/mostakin-haque-846157332"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-10 py-5 bg-white text-red-600 font-bold rounded-full shadow-lg hover:bg-red-50 transition"
        >
          <div className="flex justify-center items-center gap-1"><FaLinkedin /> Let's Talk</div>
        </a>
      </div>
    </section>
  );
}
