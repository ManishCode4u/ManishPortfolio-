import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Download, Mail, Code, Server, Database, Layers, Sparkles } from 'lucide-react';
import manishImg from '../assets/manish.jpeg';

const Linkedin = ({ size = 20, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const titles = [
  'Java Full Stack Developer',
  'MERN Stack Developer',
  'React Developer',
  'Founder @ InfozaTech',
  'Problem Solver'
];

const Hero = ({ onNavigate, onOpenResume }) => {
  const [tiltStyle, setTiltStyle] = useState({ transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg)' });
  const containerRef = useRef(null);
  const [currentTitleIdx, setCurrentTitleIdx] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // GSAP entrance animation for text
      const tl = gsap.timeline();
      tl.from('.hero-anim-item', {
        opacity: 0,
        y: 40,
        stagger: 0.15,
        duration: 1,
        ease: 'power4.out',
        delay: 0.5
      });

      // Animate stats counter row
      tl.from('.hero-stat-card', {
        opacity: 0,
        scale: 0.8,
        stagger: 0.1,
        duration: 0.8,
        ease: 'back.out(1.5)'
      }, '-=0.5');
    });

    // Title index switcher animation
    const titleInterval = setInterval(() => {
      gsap.to('.hero-text-slider-item', {
        y: -30,
        opacity: 0,
        duration: 0.4,
        ease: 'power2.in',
        onComplete: () => {
          setCurrentTitleIdx((prev) => (prev + 1) % titles.length);
          gsap.fromTo('.hero-text-slider-item',
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }
          );
        }
      });
    }, 3000);

    return () => {
      ctx.revert();
      clearInterval(titleInterval);
    };
  }, []);

  // 3D tilt effect on mouse move
  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const card = containerRef.current;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;
    
    // Divide by divisor to restrict range of rotation
    const rotateX = -(y / (box.height / 2)) * 12; // tilt max 12deg
    const rotateY = (x / (box.width / 2)) * 12;

    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`,
      transition: 'transform 0.1s ease-out',
      boxShadow: '0 30px 60px rgba(37, 99, 235, 0.15), 0 0 40px rgba(37, 99, 235, 0.08)'
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
      boxShadow: 'var(--glass-shadow)'
    });
  };

  return (
    <section id="hero">
      <div className="hero-container">
        
        {/* Left Side: Copy & Calls-To-Action */}
        <div style={{ textAlign: 'left' }}>
          
          <div className="hero-greeting hero-anim-item">
            <Sparkles size={16} className="floating-anim-fast" />
            <span>Welcome to my digital space</span>
          </div>

          <h1 className="hero-name hero-anim-item">
            Hi, I'm Manish Gupta
          </h1>
          
          <div className="hero-tagline hero-anim-item" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span>Founder @ InfozaTech</span>
            <div className="hero-text-slider">
              <span className="hero-text-slider-item" style={{ display: 'inline-block' }}>
                {titles[currentTitleIdx]}
              </span>
            </div>
          </div>

          <p className="hero-desc hero-anim-item">
            Building enterprise-grade, high-performance web products. 
            Specialized in Java Spring Boot development and modern MERN stack solutions 
            designed to solve real-world problems.
          </p>

          <div className="hero-cta hero-anim-item">
            <button 
              className="btn-primary" 
              onClick={() => onNavigate('projects')}
            >
              <span>View Projects</span>
            </button>
            
            <button 
              className="btn-secondary"
              onClick={onOpenResume}
            >
              <Download size={18} />
              <span>Resume</span>
            </button>

            <a 
              href="https://linkedin.com/in/manishguptajob"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{ border: '1px solid var(--glass-border-blue)', background: 'rgba(37,99,235,0.03)', textDecoration: 'none' }}
            >
              <Linkedin size={18} style={{ color: '#0077b5' }} />
              <span>LinkedIn</span>
            </a>
          </div>

          {/* Stats Bar */}
          <div className="hero-stats">
            <div className="glass-card hero-stat-card stat-item">
              <div className="stat-number">3+</div>
              <div className="stat-label">Years Experience</div>
            </div>
            
            <div className="glass-card hero-stat-card stat-item">
              <div className="stat-number">20+</div>
              <div className="stat-label">Projects Built</div>
            </div>

            <div className="glass-card hero-stat-card stat-item">
              <div className="stat-number">10+</div>
              <div className="stat-label">Technologies</div>
            </div>

            <div className="glass-card hero-stat-card stat-item">
              <div className="stat-number">CEO</div>
              <div className="stat-label">InfozaTech</div>
            </div>
          </div>

        </div>

        {/* Right Side: Interactive Image & Floating Tech Icons */}
        <div className="hero-image-wrapper">
          <div className="hero-image-glow-behind" />
          
          {/* Main 3D tilt card containing image */}
          <div 
            className="hero-avatar-frame"
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={tiltStyle}
          >
            <img 
              src={manishImg} 
              alt="Manish Gupta Portrait" 
              className="hero-avatar-img"
            />
          </div>

          {/* Abstract background rings */}
          <svg 
            width="460" 
            height="460" 
            viewBox="0 0 460 460" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            style={{
              position: 'absolute',
              zIndex: 1,
              pointerEvents: 'none',
              animation: 'spin 40s linear infinite'
            }}
          >
            <circle cx="230" cy="230" r="180" stroke="rgba(37, 99, 235, 0.15)" strokeWidth="1.5" strokeDasharray="5 5" />
            <circle cx="230" cy="230" r="220" stroke="rgba(96, 165, 250, 0.08)" strokeWidth="1.5" />
            
            {/* Glowing Orbiting Planets (Earth/Cosmic style) */}
            {/* All 3 planets are positioned on the outer ring (radius 220) to ensure they rest perfectly on the line and stay fully visible */}
            {/* Planet 1 (Right - 0 degrees) */}
            <circle cx="450" cy="230" r="6" fill="var(--accent-blue)" />
            <circle cx="450" cy="230" r="12" fill="rgba(37, 99, 235, 0.25)" />
            
            {/* Planet 2 (Bottom Left - 120 degrees) */}
            <circle cx="120" cy="421" r="4" fill="#60a5fa" />
            <circle cx="120" cy="421" r="9" fill="rgba(96, 165, 250, 0.2)" />
            
            {/* Planet 3 (Top Left - 240 degrees) */}
            <circle cx="120" cy="39" r="5" fill="#3b82f6" />
            <circle cx="120" cy="39" r="10" fill="rgba(59, 130, 246, 0.25)" />
          </svg>

          {/* Floating tech icons orbiting Manish */}
          <div 
            className="floating-icon-tech floating-anim-slow"
            style={{ top: '10%', left: '5%', animationDelay: '0s' }}
            title="Java"
          >
            <Code size={20} />
          </div>

          <div 
            className="floating-icon-tech floating-anim-fast"
            style={{ bottom: '15%', left: '10%', animationDelay: '1s' }}
            title="Database"
          >
            <Database size={20} />
          </div>

          <div 
            className="floating-icon-tech floating-anim-slow"
            style={{ top: '20%', right: '5%', animationDelay: '2s' }}
            title="Backend Server"
          >
            <Server size={20} />
          </div>

          <div 
            className="floating-icon-tech floating-anim-fast"
            style={{ bottom: '25%', right: '8%', animationDelay: '3s' }}
            title="Frontend React"
          >
            <Layers size={20} />
          </div>
        </div>

      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
};

export default Hero;
