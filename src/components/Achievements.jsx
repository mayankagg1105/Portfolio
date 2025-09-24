// src/components/Achievements.jsx
import React from 'react';
import { FaTrophy, FaUsers, FaLaptopCode, FaHackerrank } from 'react-icons/fa';

const achievements = [
  {
    icon: <FaTrophy />,
    title: 'Winner, BroCode Coding Event',
    description: 'Secured 1st position at the TECH EXPO 2025 coding competition.',
    year: '2025',
  },
  {
    icon: <FaUsers />,
    title: 'Finalist, BuildWithDelhi Hackathon',
    description: 'Led a team of 4 to become finalists among 400+ teams.',
    year: '2024',
  },
  {
    icon: <FaLaptopCode />,
    title: 'Team Leader, Smart India Hackathon',
    description: 'Delivered a scalable tech solution under a strict 36-hour deadline.',
    year: '2023',
  },
  {
    icon: <FaHackerrank />,
    title: '600+ DSA Problems Solved',
    description: 'Consistently solved problems across LeetCode, GeeksforGeeks, and HackerRank.',
    year: 'Ongoing',
  },
];

const Achievements = () => {
  return (
    <section id="achievements" className="py-20 bg-gray-900 text-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">Achievements & Milestones</h2>
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 w-1 bg-cyan-400 h-full transform -translate-x-1/2"></div>
          
          {achievements.map((item, index) => (
            <div key={index} className={`mb-8 flex justify-between items-center w-full ${index % 2 === 0 ? 'flex-row-reverse' : ''}`}>
              <div className="w-5/12"></div>
              <div className="z-10 bg-cyan-400 text-gray-900 rounded-full h-12 w-12 flex items-center justify-center text-2xl">
                {item.icon}
              </div>
              <div className={`w-5/12 bg-gray-800 rounded-lg p-4 ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                <p className="text-gray-400 font-semibold">{item.year}</p>
                <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                <p className="text-gray-300">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;