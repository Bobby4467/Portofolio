import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Internships from '@/components/Internships';
import Experience from '@/components/Experience';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Certifications from '@/components/Certifications';
import Resume from '@/components/Resume';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Achievements from './components/Achievements';
import { ThemeProvider } from '@/contexts/ThemeContext';

const Index = () => {
  return (
    <ThemeProvider>
      <div className="min-h-screen">
        <Navigation />
        <Hero />
        <About />
        <Internships />
        <Experience />
        <Skills />
        <Projects />
        <Achievements/>
        <Certifications />
        <Resume />
        <Contact />
        <Footer />
      </div>
    </ThemeProvider>
  );
};

export default Index;