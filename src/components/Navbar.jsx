// src/components/Navbar.jsx
import React from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Navbar = () => {
  return (
    <nav className="bg-gray-900 bg-opacity-80 backdrop-blur-md text-white p-4 sticky top-0 z-50 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-cyan-400">Mayank Aggarwal</h1>
      <div className="flex items-center space-x-6">
        <a href="#projects" className="hover:text-cyan-400 transition duration-300">Projects</a>
        <a href="#achievements" className="hover:text-cyan-400 transition duration-300">Achievements</a>
        <a href="#contact" className="hover:text-cyan-400 transition duration-300">Contact</a>
        <a href="https://www.linkedin.com/in/mayank-aggarwal-039b521ab/" target="_blank" rel="noopener noreferrer" className="text-2xl hover:text-cyan-400 transition duration-300">
          <FaLinkedin />
        </a>
        <a href="https://github.com/mayankagg1105" target="_blank" rel="noopener noreferrer" className="text-2xl hover:text-cyan-400 transition duration-300">
          <FaGithub />
        </a>
      </div>
    </nav>
  );
};

export default Navbar;