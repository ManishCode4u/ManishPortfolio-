import { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Style imports
import './App.css';

// Components imports
import ThreeBackground from './components/ThreeBackground';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import GitHubStats from './components/GitHubStats';
import Services from './components/Services';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Certifications from './components/Certifications';
import TechStackSphere from './components/TechStackSphere';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');
  const [resumeOpen, setResumeOpen] = useState(false);
  const cursorGlowRef = useRef(null);
  const lenisRef = useRef(null);

  // 1. Initialize Lenis Smooth Scroll and sync with GSAP
  useEffect(() => {
    if (loading) return; // Wait for loading screen to complete

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.05,
    });

    lenisRef.current = lenis;

    // Connect Lenis to GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Section scroll position active tracker
    const handleScroll = () => {
      const sections = ['hero', 'about', 'skills', 'github-activity', 'services', 'projects', 'experience', 'certifications', 'faq', 'contact'];
      const scrollPos = window.scrollY + window.innerHeight * 0.35;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      lenis.destroy();
      window.removeEventListener('scroll', handleScroll);
    };
  }, [loading]);

  // 2. Custom Cursor Follower Glow Effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (cursorGlowRef.current) {
        // Position light centered under mouse
        cursorGlowRef.current.style.left = `${e.clientX}px`;
        cursorGlowRef.current.style.top = `${e.clientY}px`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // 3. Navigation link click callback
  const handleNavigate = (id) => {
    if (lenisRef.current) {
      // Use Lenis scroll engine for smooth scroll to section
      lenisRef.current.scrollTo(`#${id}`, {
        duration: 1.4,
        offset: -20,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
      });
    } else {
      // Fallback
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenResume = () => {
    setResumeOpen(true);
  };

  const handleCloseResume = () => {
    setResumeOpen(false);
  };

  return (
    <>
      {/* 3D WebGL Background Canvas */}
      <ThreeBackground />

      {/* Modern Grid Patterns and Light Beams */}
      <div className="bg-grid-overlay" />
      <div className="bg-light-beams" />

      {/* Mouse Glowing Cursor Follower */}
      <div className="custom-cursor" ref={cursorGlowRef} />

      {/* Loading preloader reveal screen */}
      {loading ? (
        <LoadingScreen onComplete={() => setLoading(false)} />
      ) : (
        <div style={{ position: 'relative', zIndex: 10 }}>
          {/* Header Navigation */}
          <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

          {/* Core App Layout Sections */}
          <main>
            <Hero onNavigate={handleNavigate} onOpenResume={handleOpenResume} />
            <About />
            <Skills />
            <GitHubStats />
            <Services />
            <Projects />
            <Experience />
            <Certifications />
            
            {/* Tech Stack Interactive Sphere Row */}
            <section style={{ padding: '60px 20px', background: 'rgba(37,99,235,0.01)', borderTop: '1px solid var(--glass-border)', borderBottom: '1px solid var(--glass-border)' }}>
              <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                <span className="section-tag">Word Cloud</span>
                <h2 style={{ fontSize: '2rem' }}>Interactive Tech Sphere</h2>
              </div>
              <TechStackSphere />
            </section>

            <FAQ />
            <Contact />
          </main>

          {/* Footer Component */}
          <Footer onNavigate={handleNavigate} />

          {/* Resume glassmorphism overlay modal */}
          <ResumeModal isOpen={resumeOpen} onClose={handleCloseResume} />
        </div>
      )}
    </>
  );
}

export default App;
