// src/components/Hero.jsx
import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col justify-center items-center text-center px-4">
      <motion.h1 
        className="text-5xl md:text-7xl font-extrabold mb-6"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Hi, I'm <span className="text-cyan-400">Mayank Aggarwal</span>
      </motion.h1>
      <motion.h2 
        className="text-3xl md:text-4xl font-semibold mb-6"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        Software Developer & Problem Solver
      </motion.h2>
      <motion.p 
        className="max-w-3xl text-lg md:text-xl text-gray-300"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        Final-year B.Tech student with a passion for full-stack development. I thrive on solving complex problems, with <strong>600+ DSA questions</strong> conquered and a track record of leadership in competitive hackathons.
      </motion.p>
    </div>
  );
};

export default Hero;