// app/components/Hero.tsx
"use client";

import Image from "next/image";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaGithub } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center bg-gray-50 overflow-x-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-20 flex flex-col-reverse lg:flex-row items-center max-w-screen-xl">
        
        {/* Left Content */}
        <div className="flex-1 text-center lg:text-left space-y-6 px-4">
          <h1 className="text-4xl md:text-6xl font-bold">
            Hi! I&apos;m <span className="text-red-600">Mostakin</span>
          </h1>
          <h2 className="text-xl md:text-2xl font-semibold">
            I am a <span className="text-red-500">Web Developer</span>
          </h2>
          <p className="text-gray-600 max-w-md mx-auto lg:mx-0">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. 
            Harum, nisi ad ab, nemo ratione, id soluta aspernatur nulla minus sit magnam.
          </p>

          {/* Social Icons */}
          <div className="flex justify-center lg:justify-start space-x-4 text-gray-600 text-xl">
            <a href="#" className="hover:text-red-500"><FaFacebookF /></a>
            <a href="#" className="hover:text-red-500"><FaTwitter /></a>
            <a href="#" className="hover:text-red-500"><FaLinkedinIn /></a>
            <a href="#" className="hover:text-red-500"><FaGithub /></a>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex-1 mt-20 flex justify-center items-center w-full max-w-md px-4 mb-10 lg:mb-0">
          <Image
            src="/MostakinHaque.jpg"
            alt="Hero Image"
            width={300}
            height={300}
            className="rounded-lg shadow-lg w-full max-w-xs h-auto object-cover"
          />
        </div>
      </div>
    </section>
  );
}
