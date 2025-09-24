// src/components/Contact.jsx
import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gray-900 text-white text-center">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
        <p className="text-lg text-gray-300 mb-8">
          I'm currently seeking internship and full-time opportunities. My inbox is always open!
        </p>
        <a 
          href="mailto:mayankaggarwall105@gmail.com"
          className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-8 rounded-full text-lg transition duration-300 inline-block mr-4"
        >
          Email Me
        </a>
        <a 
          href="/Mayank_Resume_.pdf" // <-- Make sure your resume PDF is in the `public` folder
          download
          className="border-2 border-cyan-500 hover:bg-cyan-500 text-cyan-500 hover:text-white font-bold py-3 px-8 rounded-full text-lg transition duration-300 inline-block"
        >
          Download Resume
        </a>
      </div>
    </section>
  );
};

export default Contact;