import About from './components/About';
import Contact from './components/Contact';
import EducationCertifications from './components/EducationCertifications';
import Experience from './components/Experience';
import Footer from './components/Footer';
import Hackathon from './components/Hackathon';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import Skills from './components/Skills';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#1F2933]">
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Hackathon />
        <EducationCertifications />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
