import React from 'react';
import HeroAnimation from './components/HeroAnimation';
import Navbar from './components/Navbar';
import Stats from './components/Stats';
import About from './components/About';
import PracticeAreas from './components/PracticeAreas';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-legalDark min-h-screen text-white">
      <Navbar />
      <HeroAnimation />
      <Stats />
      <About />
      <PracticeAreas />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
