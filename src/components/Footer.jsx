import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-indigo-700 to-blue-600 text-white pt-12 pb-6 relative">
      {/* Top Footer Sections */}
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8 text-left">
        
        {/* About Section */}
        <div>
          <h3 className="text-xl font-bold mb-4">About ADDY</h3>
          <p className="text-gray-200 text-sm">
            ADDY helps startups and businesses scale online with cutting-edge digital marketing strategies and web solutions. Grow your brand with us!
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-bold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <a href="/" className="hover:text-yellow-300 transition-colors duration-300">Home</a>
            </li>
            <li>
              <a href="#services" className="hover:text-yellow-300 transition-colors duration-300">Services</a>
            </li>
            <li>
              <a href="#portfolio" className="hover:text-yellow-300 transition-colors duration-300">Portfolio</a>
            </li>
            <li>
              <a href="contact" className="hover:text-yellow-300 transition-colors duration-300">Contact</a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-bold mb-4">Contact</h3>
          <p className="text-gray-200 text-sm mb-2">📍 123 Main Street, Your City</p>
          <p className="text-gray-200 text-sm mb-2">📧 info@addy.com</p>
          <p className="text-gray-200 text-sm">📞 +91 98765 43210</p>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-xl font-bold mb-4">Follow Us</h3>
          <div className="flex space-x-4">
            <a href="#!" className="p-3 bg-white text-indigo-700 rounded-full hover:bg-yellow-300 hover:text-white transition transform hover:scale-110">
              <FaFacebookF />
            </a>
            <a href="#!" className="p-3 bg-white text-indigo-700 rounded-full hover:bg-yellow-300 hover:text-white transition transform hover:scale-110">
              <FaTwitter />
            </a>
            <a href="#!" className="p-3 bg-white text-indigo-700 rounded-full hover:bg-yellow-300 hover:text-white transition transform hover:scale-110">
              <FaInstagram />
            </a>
            <a href="#!" className="p-3 bg-white text-indigo-700 rounded-full hover:bg-yellow-300 hover:text-white transition transform hover:scale-110">
              <FaLinkedinIn />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="mt-12 border-t border-white/20 pt-6 text-center text-gray-200 text-sm">
        © {new Date().getFullYear()} ADDY. All rights reserved.
      </div>
    </footer>
  );
}
