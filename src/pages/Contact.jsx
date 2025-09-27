import React from "react";

export default function Contact() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100 flex flex-col items-center justify-center py-16 px-6">

      {/* Heading */}
      <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 text-center drop-shadow-lg">
        Contact <span className="text-indigo-600">Us</span>
      </h1>

      <p className="text-lg md:text-xl text-gray-700 max-w-2xl text-center mb-12">
        We'd love to hear from you! Fill out the form below or reach us via email or phone.
      </p>

      {/* Contact Form */}
      <form className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl p-8 flex flex-col gap-6">
        
        <input
          type="text"
          placeholder="Your Name"
          className="p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent shadow-inner transition duration-300"
        />
        
        <input
          type="email"
          placeholder="Your Email"
          className="p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent shadow-inner transition duration-300"
        />
        
        <textarea
          placeholder="Your Message"
          rows="5"
          className="p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent shadow-inner transition duration-300"
        ></textarea>
        
        <button
          type="submit"
          className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-pink-500 text-white font-bold rounded-xl shadow-lg hover:scale-105 transition-transform duration-300"
        >
          Send Message
        </button>
      </form>

      {/* Contact Info */}
      <div className="mt-12 text-center text-gray-700 space-y-2">
        <p>Email: <span className="font-bold text-indigo-600">contact@myapp.com</span></p>
        <p>Phone: <span className="font-bold text-indigo-600">+91 123 456 7890</span></p>
        <p>Address: <span className="font-bold text-indigo-600">123 Digital Street, Marketing City</span></p>
      </div>

    </div>
  );
}
