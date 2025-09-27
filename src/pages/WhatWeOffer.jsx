import React from "react";
import { FaBullhorn, FaChartLine, FaLaptopCode } from "react-icons/fa";

export default function WhatWeOffer() {
  const services = [
    {
      title: "Social Media Marketing",
      desc: "We create data-driven campaigns to boost your social presence and engagement.",
      icon: <FaBullhorn className="text-4xl text-indigo-600 mb-4" />,
    },
    {
      title: "SEO & Analytics",
      desc: "Optimize your website for search engines and track performance with actionable insights.",
      icon: <FaChartLine className="text-4xl text-indigo-600 mb-4" />,
    },
    {
      title: "Web & App Development",
      desc: "Build responsive and modern websites or apps to improve your online presence.",
      icon: <FaLaptopCode className="text-4xl text-indigo-600 mb-4" />,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-50 py-16 px-6 flex flex-col items-center">
      
      {/* Heading */}
      <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 text-center drop-shadow-lg">
        What <span className="text-indigo-600">We Offer</span>
      </h1>

      <p className="text-lg md:text-xl text-gray-700 max-w-3xl text-center mb-12">
        Explore our range of services designed to help your business grow digitally.
      </p>

      {/* Services Cards */}
      <div className="grid md:grid-cols-3 gap-8 w-full max-w-6xl">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-2xl p-8 flex flex-col items-center text-center transform hover:scale-105 transition duration-300"
          >
            {service.icon}
            <h2 className="text-2xl font-bold text-indigo-600 mb-2">{service.title}</h2>
            <p className="text-gray-700">{service.desc}</p>
            <button className="mt-4 px-6 py-2 bg-gradient-to-r from-indigo-600 to-pink-500 text-white rounded-lg font-bold shadow-lg hover:scale-105 transition duration-300">
              Learn More
            </button>
          </div>
        ))}
      </div>

    </div>
  );
}
