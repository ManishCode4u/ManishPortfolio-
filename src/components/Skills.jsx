import { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// SVG Circular Progress Bar Component
const CircularProgress = ({ percent, label, isVisible }) => {
  const radius = 35;
  const stroke = 6;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = isVisible 
    ? circumference - (percent / 100) * circumference 
    : circumference;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
      <div style={{ position: 'relative', width: '80px', height: '80px' }}>
        <svg height="80" width="80" style={{ transform: 'rotate(-90deg)' }}>
          {/* Background circle */}
          <circle
            stroke="rgba(37, 99, 235, 0.05)"
            fill="transparent"
            strokeWidth={stroke}
            r={normalizedRadius}
            cx="40"
            cy="40"
          />
          {/* Progress circle */}
          <circle
            stroke="var(--accent-blue)"
            fill="transparent"
            strokeWidth={stroke}
            strokeDasharray={circumference + ' ' + circumference}
            style={{ 
              strokeDashoffset, 
              transition: 'stroke-dashoffset 1.5s cubic-bezier(0.16, 1, 0.3, 1)' 
            }}
            strokeLinecap="round"
            r={normalizedRadius}
            cx="40"
            cy="40"
          />
        </svg>
        <div 
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.9rem',
            fontWeight: '700',
            color: 'var(--primary)',
            fontFamily: 'var(--font-heading)'
          }}
        >
          {percent}%
        </div>
      </div>
      <span style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--primary)' }}>
        {label}
      </span>
    </div>
  );
};

// Tilt Card Wrapper
const SkillCard = ({ children, title }) => {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ transform: 'perspective(600px) rotateX(0deg) rotateY(0deg)' });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    const rotateX = -(y / (rect.height / 2)) * 6; // Max tilt 6 degrees
    const rotateY = (x / (rect.width / 2)) * 6;

    setTilt({
      transform: `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`,
      transition: 'transform 0.05s ease',
      borderColor: 'var(--glass-border-blue)',
      boxShadow: '0 15px 30px rgba(37, 99, 235, 0.06)'
    });
  };

  const handleMouseLeave = () => {
    setTilt({
      transform: 'perspective(600px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      transition: 'transform 0.4s ease',
      borderColor: 'var(--glass-border)',
      boxShadow: 'var(--glass-shadow)'
    });
  };

  return (
    <div 
      className="glass-card skill-category-card"
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={tilt}
    >
      <h3 style={{ fontSize: '1.25rem', marginBottom: '20px', color: 'var(--primary)', borderBottom: '1px solid rgba(0,0,0,0.05)', paddingBottom: '8px' }}>
        {title}
      </h3>
      {children}
    </div>
  );
};

const Skills = () => {
  const [skillsVisible, setSkillsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    // Reveal circular fills when entering viewport
    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 75%',
      onEnter: () => {
        setSkillsVisible(true);
        // Animate list bars
        gsap.to('.skill-progress-fill', {
          width: (index, target) => target.dataset.width + '%',
          duration: 1.5,
          ease: 'power3.out'
        });
      }
    });

    // Animate cards grid
    gsap.fromTo('.skill-card-reveal',
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.skills-dashboard',
          start: 'top 80%',
        }
      }
    );
  }, []);

  return (
    <section id="skills" ref={sectionRef}>
      <div style={{ textAlign: 'center' }}>
        <span className="section-tag">Capabilities</span>
        <h2 className="section-title">Technical Expertise</h2>
        <p className="section-subtitle" style={{ margin: '0 auto 60px' }}>
          An outline of my software capabilities, programming languages, core systems, and modern developer utilities.
        </p>
      </div>

      <div className="skills-dashboard">
        
        {/* Frontend Card */}
        <div className="skill-card-reveal">
          <SkillCard title="Frontend Engineering">
            <div style={{ display: 'flex', justifyContent: 'space-around', marginBottom: '24px' }}>
              <CircularProgress percent={88} label="ReactJS" isVisible={skillsVisible} />
              <CircularProgress percent={92} label="JS / ES6" isVisible={skillsVisible} />
            </div>
            
            <div className="skills-list-items">
              <div className="skill-progress-bar-wrapper">
                <div className="skill-bar-header">
                  <span>HTML5 & CSS3</span>
                  <span>95%</span>
                </div>
                <div className="skill-progress-track">
                  <div className="skill-progress-fill" data-width="95" />
                </div>
              </div>

              <div className="skill-progress-bar-wrapper">
                <div className="skill-bar-header">
                  <span>Tailwind CSS</span>
                  <span>90%</span>
                </div>
                <div className="skill-progress-track">
                  <div className="skill-progress-fill" data-width="90" />
                </div>
              </div>
            </div>
          </SkillCard>
        </div>

        {/* Backend Card */}
        <div className="skill-card-reveal">
          <SkillCard title="Backend Development">
            <div style={{ display: 'flex', justifyContent: 'space-around', marginBottom: '24px' }}>
              <CircularProgress percent={85} label="Spring Boot" isVisible={skillsVisible} />
              <CircularProgress percent={90} label="Java SE" isVisible={skillsVisible} />
            </div>

            <div className="skills-list-items">
              <div className="skill-progress-bar-wrapper">
                <div className="skill-bar-header">
                  <span>Node.js</span>
                  <span>80%</span>
                </div>
                <div className="skill-progress-track">
                  <div className="skill-progress-fill" data-width="80" />
                </div>
              </div>

              <div className="skill-progress-bar-wrapper">
                <div className="skill-bar-header">
                  <span>Express.js</span>
                  <span>82%</span>
                </div>
                <div className="skill-progress-track">
                  <div className="skill-progress-fill" data-width="82" />
                </div>
              </div>
            </div>
          </SkillCard>
        </div>

        {/* Databases Card */}
        <div className="skill-card-reveal">
          <SkillCard title="Database Systems">
            <div style={{ display: 'flex', justifyContent: 'space-around', marginBottom: '24px' }}>
              <CircularProgress percent={86} label="MySQL" isVisible={skillsVisible} />
              <CircularProgress percent={82} label="MongoDB" isVisible={skillsVisible} />
            </div>

            <div className="skills-list-items">
              <div className="skill-progress-bar-wrapper">
                <div className="skill-bar-header">
                  <span>SQL Query Optimization</span>
                  <span>85%</span>
                </div>
                <div className="skill-progress-track">
                  <div className="skill-progress-fill" data-width="85" />
                </div>
              </div>

              <div className="skill-progress-bar-wrapper">
                <div className="skill-bar-header">
                  <span>NoSQL Architecture</span>
                  <span>78%</span>
                </div>
                <div className="skill-progress-track">
                  <div className="skill-progress-fill" data-width="78" />
                </div>
              </div>
            </div>
          </SkillCard>
        </div>

        {/* Tools Card */}
        <div className="skill-card-reveal">
          <SkillCard title="Developer Utilities">
            <div style={{ display: 'flex', justifyContent: 'space-around', marginBottom: '24px' }}>
              <CircularProgress percent={90} label="GitHub" isVisible={skillsVisible} />
              <CircularProgress percent={92} label="VS Code" isVisible={skillsVisible} />
            </div>

            <div className="skills-list-items">
              <div className="skill-progress-bar-wrapper">
                <div className="skill-bar-header">
                  <span>Git & VCS</span>
                  <span>90%</span>
                </div>
                <div className="skill-progress-track">
                  <div className="skill-progress-fill" data-width="90" />
                </div>
              </div>

              <div className="skill-progress-bar-wrapper">
                <div className="skill-bar-header">
                  <span>Android Studio & Postman</span>
                  <span>85%</span>
                </div>
                <div className="skill-progress-track">
                  <div className="skill-progress-fill" data-width="85" />
                </div>
              </div>
            </div>
          </SkillCard>
        </div>

        {/* AI & LLM Assistants Card */}
        <div className="skill-card-reveal">
          <SkillCard title="AI & LLM Assistants">
            <div style={{ display: 'flex', justifyContent: 'space-around', marginBottom: '24px' }}>
              <CircularProgress percent={95} label="Claude AI" isVisible={skillsVisible} />
              <CircularProgress percent={94} label="ChatGPT" isVisible={skillsVisible} />
            </div>

            <div className="skills-list-items">
              <div className="skill-progress-bar-wrapper">
                <div className="skill-bar-header">
                  <span>Gemini & Copilot</span>
                  <span>92%</span>
                </div>
                <div className="skill-progress-track">
                  <div className="skill-progress-fill" data-width="92" />
                </div>
              </div>

              <div className="skill-progress-bar-wrapper">
                <div className="skill-bar-header">
                  <span>Perplexity AI</span>
                  <span>88%</span>
                </div>
                <div className="skill-progress-track">
                  <div className="skill-progress-fill" data-width="88" />
                </div>
              </div>
            </div>
          </SkillCard>
        </div>

        {/* Creative & Digital Presence Card */}
        <div className="skill-card-reveal">
          <SkillCard title="Creative & Digital Presence">
            <div style={{ display: 'flex', justifyContent: 'space-around', marginBottom: '24px' }}>
              <CircularProgress percent={86} label="Video Editing" isVisible={skillsVisible} />
              <CircularProgress percent={90} label="Stitch" isVisible={skillsVisible} />
            </div>

            <div className="skills-list-items">
              <div className="skill-progress-bar-wrapper">
                <div className="skill-bar-header">
                  <span>Gamma AI & Presentation</span>
                  <span>88%</span>
                </div>
                <div className="skill-progress-track">
                  <div className="skill-progress-fill" data-width="88" />
                </div>
              </div>

              <div className="skill-progress-bar-wrapper">
                <div className="skill-bar-header">
                  <span>LinkedIn Outreach</span>
                  <span>92%</span>
                </div>
                <div className="skill-progress-track">
                  <div className="skill-progress-fill" data-width="92" />
                </div>
              </div>
            </div>
          </SkillCard>
        </div>

      </div>
    </section>
  );
};

export default Skills;
