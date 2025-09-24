// src/components/Skills.jsx
import React from 'react';
import { FaJava, FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaPython, FaLinux } from 'react-icons/fa';
import { SiJavascript, SiSpringboot, SiMysql, SiPostgresql, SiMongodb, SiFirebase, SiExpress } from 'react-icons/si';

const skills = [
  { icon: <FaJava />, name: 'Java' },
  { icon: <SiJavascript />, name: 'JavaScript' },
  { icon: <FaReact />, name: 'React.js' },
  { icon: <FaNodeJs />, name: 'Node.js' },
  { icon: <SiSpringboot />, name: 'Spring Boot' },
  { icon: <SiExpress />, name: 'Express.js' },
  { icon: <SiMysql />, name: 'MySQL' },
  { icon: <SiMongodb />, name: 'MongoDB' },
  { icon: <SiFirebase />, name: 'Firebase' },
  { icon: <FaPython />, name: 'Python' },
  { icon: <FaHtml5 />, name: 'HTML5' },
  { icon: <FaCss3Alt />, name: 'CSS3' },
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-gray-800">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-white mb-12">Technical Skills</h2>
        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8 text-center">
          {skills.map((skill, index) => (
            <div key={index} className="flex flex-col items-center text-white p-4 bg-gray-900 rounded-lg hover:bg-cyan-900 transition-colors duration-300">
              <div className="text-5xl text-cyan-400 mb-2">{skill.icon}</div>
              <p className="font-semibold">{skill.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;