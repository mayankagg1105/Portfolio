// src/components/Projects.jsx
import React from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const projects = [
  {
    title: 'Job Prep Tracker',
    description: 'A full-stack application to help users track their job applications visually. Features a secure REST API with JWT authentication and a drag-and-drop board.',
    tech: ['Java', 'Spring Boot', 'MySQL', 'React.js', 'JWT'],
    github: 'https://github.com/mayankagg1105/job-prep-tracker', // <-- ADD YOUR GITHUB LINK HERE
    
  },
  {
    title: 'Task Notifier App',
    description: 'A Notification app that delivers daily task notification via real-time push notifications using Firebase Cloud Messaging, with a Supabase backend.',
    tech: ['React Native', 'Supabase', 'Node.js', 'Firebase'],
    github: 'https://github.com/mayankagg1105/Task-Notifier', // <-- ADD YOUR GITHUB LINK HERE
    
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-gray-800">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-white mb-12">My Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-gray-900 rounded-lg p-6 flex flex-col justify-between transform hover:scale-105 transition-transform duration-300">
              <div>
                <h3 className="text-2xl font-bold text-cyan-400 mb-2">{project.title}</h3>
                <p className="text-gray-300 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="bg-cyan-900 text-cyan-300 text-sm font-medium px-2.5 py-0.5 rounded">{tech}</span>
                  ))}
                </div>
              </div>
              <div className="flex space-x-4 mt-4">
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-white hover:text-cyan-400 flex items-center space-x-2">
                  <FaGithub size={24} /> <span>Code</span>
                </a>
                <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-white hover:text-cyan-400 flex items-center space-x-2">
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;