import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Certifications from './components/Certifications';
import Skills from './components/Skills';
import Footer from './components/Footer';
function App() {
  useEffect(() => {
    document.title = 'Mahasri A - Full Stack Developer Portfolio';
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Achievements />
      <Certifications />
      <Skills />
      <Footer />
    </div>
  );
}

export default App;
