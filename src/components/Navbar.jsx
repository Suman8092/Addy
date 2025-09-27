import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const activeLinkStyle =
    "text-yellow-300 font-bold scale-110 border-b-2 border-yellow-300 pb-1";
  const inactiveLinkStyle =
    "hover:text-yellow-300 hover:scale-105 transition-transform duration-300";

  const links = [
    { name: "Home", to: "/" },
    { name: "Who We Are", to: "/who-we-are" },
    { name: "What We Offer", to: "/what-we-offer" },
    { name: "Our Work", to: "/our-work" },
    { name: "Contact", to: "/contact" },
  ];

  const socialIcons = [
    { icon: <FaFacebookF />, link: "https://facebook.com" },
    { icon: <FaTwitter />, link: "https://twitter.com" },
    { icon: <FaInstagram />, link: "https://instagram.com" },
  ];

  return (
    <nav className="sticky top-0 w-full bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-4 flex justify-between items-center shadow-2xl z-50">
      {/* Logo */}
      <NavLink
        to="/"
        className="font-extrabold text-2xl tracking-wide flex items-center gap-2 transform hover:scale-105 transition duration-300"
      >
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-pink-500 flex items-center justify-center shadow-lg text-black font-bold animate-pulse">
          A
        </div>
        ADDY
      </NavLink>

      {/* Desktop Links */}
      <div className="hidden md:flex flex-1 justify-center space-x-6 items-center text-lg font-medium">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              isActive ? activeLinkStyle : inactiveLinkStyle
            }
          >
            {link.name}
          </NavLink>
        ))}
      </div>

      {/* Social Icons */}
      <div className="hidden md:flex space-x-3 items-center">
        {socialIcons.map((social, idx) => (
          <a
            key={idx}
            href={social.link}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-white text-indigo-700 rounded-full shadow-lg hover:bg-yellow-300 hover:text-white transform hover:scale-110 transition duration-300"
          >
            {social.icon}
          </a>
        ))}
      </div>

      {/* Mobile Hamburger */}
      <div className="md:hidden">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="focus:outline-none"
        >
          {menuOpen ? <HiX size={30} /> : <HiMenu size={30} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-gradient-to-r from-blue-600 to-indigo-700 shadow-lg flex flex-col items-center py-4 space-y-4 md:hidden z-50">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                isActive ? activeLinkStyle : inactiveLinkStyle
              }
              onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </NavLink>
          ))}

          {/* Mobile Social Icons */}
          <div className="flex space-x-4 mt-4">
            {socialIcons.map((social, idx) => (
              <a
                key={idx}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white text-indigo-700 rounded-full shadow-lg hover:bg-yellow-300 hover:text-white transform hover:scale-110 transition duration-300"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

      