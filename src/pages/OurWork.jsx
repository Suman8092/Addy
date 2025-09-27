import React from "react";

const projects = [
  {
    title: "Social Media Campaign",
    desc: "Boosted client engagement by 300% with targeted campaigns.",
    img: "https://img.freepik.com/free-psd/social-media-instagram-digital-marketing-concept-3d-rendering-post-template_47987-21585.jpg?semt=ais_hybrid&w=740&q=80",
  },
  {
    title: "Website Redesign",
    desc: "Created a responsive, modern website that increased conversion rates.",
    img: "https://cdn.prod.website-files.com/666aa4fbe0e580742d2d8407/66f2c13c54c071713514be8f_Website-redesign.webp",
  },
  {
    title: "SEO Optimization",
    desc: "Improved search rankings and organic traffic for multiple clients.",
    img: "https://cdn.botpenguin.com/assets/website/Search_Engine_Optimization_d547319792.webp",
  },
  {
    title: "Mobile App Launch",
    desc: "Developed an intuitive app that enhanced user engagement and retention.",
    img: "https://static.vecteezy.com/system/resources/previews/006/609/465/non_2x/mobile-app-launch-isometric-style-icon-editable-vector.jpg",
  },
];

export default function OurWork() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-50 py-16 px-6 flex flex-col items-center">
      
      {/* Heading */}
      <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 text-center drop-shadow-lg">
        Our <span className="text-indigo-600">Work</span>
      </h1>

      <p className="text-lg md:text-xl text-gray-700 max-w-3xl text-center mb-12">
        Take a look at some of our projects. Each project is designed to help businesses grow and succeed online.
      </p>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 w-full max-w-7xl">
        {projects.map((project, index) => (
          <div
            key={index}
            className="relative group rounded-xl overflow-hidden shadow-2xl transform hover:scale-105 transition duration-300 cursor-pointer"
          >
            <img src={project.img} alt={project.title} className="w-full h-60 object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-end p-4">
              <h2 className="text-white text-xl font-bold">{project.title}</h2>
              <p className="text-gray-200 text-sm">{project.desc}</p>
            </div>
          </div>
        ))}
      </div>
      
    </div>
  );
}
