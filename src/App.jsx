// src/App.jsx
import React from 'react';
// import LiveStats from './components/LiveStats';
import Navbar from './components/Navbar'
import Hero from './components/Hero';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  return (
    <div className="bg-gray-900">
      <Navbar/>
      <main>
        <Hero />
        {/* <LiveStats/> */}
        <Projects />
        <Achievements />
        <Skills />
        <Contact />
      </main>
    </div>
  );
}

export default App;