import React from 'react';
import HeroAnimation from './components/HeroAnimation';
import Navbar from './components/Navbar';
import Stats from './components/Stats';
import About from './components/About';
import Achievements from './components/Achievements';
import PracticeAreas from './components/PracticeAreas';
import AssistantAdvocates from './components/AssistantAdvocates';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-legalDark min-h-screen text-white">
      <Navbar />
      <HeroAnimation />
      <Stats />
      <About />
      <Achievements />
      <PracticeAreas />
      <AssistantAdvocates />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
