import React from "react";
import { FaBullhorn, FaLightbulb, FaUsers } from "react-icons/fa";

export default function WhoWeAre() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-50 py-20 px-6 flex flex-col items-center">
      
      {/* Heading */}
      <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 text-center drop-shadow-lg">
        Who <span className="text-indigo-600">We Are</span>
      </h1>
      
      {/* Subheading */}
      <p className="text-lg md:text-xl text-gray-700 max-w-3xl text-center mb-16">
        We are a premium team of digital growth experts, ad strategists, designers, and developers. 
        Our goal is to maximize ROI, scale businesses globally, and deliver cutting-edge marketing solutions.
      </p>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-10 w-full max-w-7xl">
        
        {/* Mission Card */}
        <div className="relative bg-white rounded-3xl shadow-2xl p-8 flex flex-col items-start hover:scale-105 transition-transform duration-300 group overflow-hidden">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-100 rounded-full opacity-50 blur-3xl group-hover:opacity-70 transition duration-500"></div>
          <FaBullhorn className="text-indigo-600 text-5xl mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Our Mission</h2>
          <p className="text-gray-700 text-base md:text-lg">
            Execute data-driven ad campaigns that skyrocket ROI, generate leads, and help businesses grow online.
          </p>
        </div>

        {/* Vision Card */}
        <div className="relative bg-white rounded-3xl shadow-2xl p-8 flex flex-col items-start hover:scale-105 transition-transform duration-300 group overflow-hidden">
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-indigo-100 rounded-full opacity-50 blur-3xl group-hover:opacity-70 transition duration-500"></div>
          <FaLightbulb className="text-indigo-600 text-5xl mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Our Vision</h2>
          <p className="text-gray-700 text-base md:text-lg">
            Be the most trusted global digital marketing partner, known for creativity, strategy, and measurable growth.
          </p>
        </div>

        {/* Team Card */}
        <div className="relative bg-white rounded-3xl shadow-2xl p-8 flex flex-col items-start hover:scale-105 transition-transform duration-300 group overflow-hidden">
          <div className="absolute top-1/2 -translate-y-1/2 -right-10 w-32 h-32 bg-indigo-100 rounded-full opacity-50 blur-3xl group-hover:opacity-70 transition duration-500"></div>
          <FaUsers className="text-indigo-600 text-5xl mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Our Team</h2>
          <p className="text-gray-700 text-base md:text-lg">
            A world-class team of ad strategists, designers, marketers, and developers, all driven by innovation and results.
          </p>
        </div>

      </div>

      {/* CTA Button */}
      <div className="mt-16">
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-10 rounded-full shadow-xl transition-all duration-300 transform hover:scale-105">
          Work With Us
        </button>
      </div>

    </div>
  );
}
