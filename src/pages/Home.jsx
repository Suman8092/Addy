import React from "react";
import heroImage from "../assets/img.png"; // Hero image
import portfolioImage from "../assets/img.png"; // Portfolio image placeholder

export default function Home() {
  return (
    <div className="w-full overflow-hidden">

      {/* ================== HERO SECTION ================== */}
      <section className="relative w-full h-screen flex flex-col md:flex-row justify-center items-center overflow-hidden bg-gradient-to-br from-indigo-50 to-blue-100">
        
        {/* Background circles */}
        <div className="absolute top-[-150px] left-[-150px] w-[500px] h-[500px] bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-[-180px] right-[-120px] w-[600px] h-[600px] bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>

        {/* Left Content */}
        <div className="flex-1 flex flex-col justify-center items-center md:items-start px-8 md:px-20 z-10 text-center md:text-left">
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 drop-shadow-lg">
            Grow Your <span className="text-indigo-600">Business</span> Online
          </h1>
          <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-2xl">
            We help startups and companies scale their digital presence with smart marketing strategies, social media campaigns, and conversion-focused solutions.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center md:justify-start">
            <button className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-pink-500 text-white font-bold rounded-lg shadow-lg transform hover:scale-105 transition duration-300">
              Get Started
            </button>
            <button className="px-8 py-4 bg-white text-indigo-600 font-bold rounded-lg shadow-lg transform hover:scale-105 transition duration-300">
              Learn More
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex-1 hidden md:flex justify-center items-center z-10">
          <img
            src={heroImage}
            alt="Hero Illustration"
            className="w-full max-w-lg transform hover:scale-105 transition duration-500"
          />
        </div>
      </section>

      {/* ================== WHO WE ARE ================== */}
      <section className="w-full py-20 bg-white flex flex-col items-center text-center px-6 md:px-20">
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
          Who <span className="text-indigo-600">We Are</span>
        </h2>
        <p className="text-lg md:text-xl text-gray-700 max-w-3xl">
          DevOrbit Tech is a digital solutions company dedicated to helping startups and businesses grow online. Our team specializes in web development, digital marketing, and AI-powered solutions to boost your brand’s reach and impact.
        </p>
      </section>

      {/* ================== WHAT WE OFFER ================== */}
      <section className="w-full py-20 bg-gradient-to-br from-indigo-50 to-blue-100 flex flex-col items-center text-center px-6 md:px-20">
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-12">
          What <span className="text-indigo-600">We Offer</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl w-full">
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition">
            <h3 className="text-2xl font-bold mb-4">Web Development</h3>
            <p className="text-gray-700">
              Modern, responsive, and scalable websites to help your business grow online.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition">
            <h3 className="text-2xl font-bold mb-4">Digital Marketing</h3>
            <p className="text-gray-700">
              SEO, social media, and marketing strategies to boost traffic and engagement.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition">
            <h3 className="text-2xl font-bold mb-4">AI Solutions</h3>
            <p className="text-gray-700">
              AI-powered tools and automation to optimize business processes and decisions.
            </p>
          </div>
        </div>
      </section>

      {/* ================== OUR WORK / PORTFOLIO ================== */}
      <section className="w-full py-20 bg-white flex flex-col items-center text-center px-6 md:px-20">
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-12">
          Our <span className="text-indigo-600">Work</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full">
          <div className="rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition">
            <img src={portfolioImage} alt="Project 1" className="w-full h-56 object-cover" />
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">Project One</h3>
              <p className="text-gray-700">Description of project one with key highlights and impact.</p>
            </div>
          </div>
          <div className="rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition">
            <img src={portfolioImage} alt="Project 2" className="w-full h-56 object-cover" />
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">Project Two</h3>
              <p className="text-gray-700">Description of project two with key highlights and impact.</p>
            </div>
          </div>
          <div className="rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition">
            <img src={portfolioImage} alt="Project 3" className="w-full h-56 object-cover" />
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">Project Three</h3>
              <p className="text-gray-700">Description of project three with key highlights and impact.</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
