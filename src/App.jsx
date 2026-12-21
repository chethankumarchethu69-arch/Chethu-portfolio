import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';

const SECTION_IDS = ['top', 'about', 'education', 'projects', 'skills', 'certifications', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState('top');

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-22% 0px -58% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));

    const handleBoundaryScroll = () => {
      if (window.scrollY < 80) {
        setActiveSection('top');
        return;
      }
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveSection('contact');
      }
    };

    window.addEventListener('scroll', handleBoundaryScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleBoundaryScroll);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0C] text-[#F4F3EF]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#E2B97F] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#0A0A0C] focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} />

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <About />
        <Education />
        <Projects />
        <Skills />
        <Certifications />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
