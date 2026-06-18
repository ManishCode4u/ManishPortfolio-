import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  useEffect(() => {
    // ScrollReveal for About Text Card
    gsap.fromTo('.about-panel-reveal',
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-panel-reveal',
          start: 'top 80%',
        }
      }
    );

    // ScrollReveal for timeline items
    gsap.fromTo('.about-timeline-item',
      { opacity: 0, x: 30 },
      {
        opacity: 1,
        x: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.timeline-container',
          start: 'top 75%',
        }
      }
    );
  }, []);

  const specializations = [
    'Java Application Architecture',
    'Spring Boot Microservices',
    'React & Single Page Web Apps',
    'NodeJS REST APIs Development',
    'Database Modelling (MySQL/MongoDB)',
    'Full Stack Cloud Deployments'
  ];

  const timelineEvents = [
    { year: '2023', title: 'Started BCA Degree', desc: 'Pursuing BCA at Galgotias University, building strong software foundations.' },
    { year: '2024', title: 'Started Freelancing', desc: 'Delivering real-world digital web applications to global clients.' },
    { year: '2025', title: 'Founded InfozaTech', desc: 'Launching a software solutions startup focusing on practical education & MVP development.' },
    { year: '2026', title: 'Building Innovative Products', desc: 'Engineering next-generation systems and enterprise software applications.' }
  ];

  return (
    <section id="about">
      <div style={{ textAlign: 'center' }}>
        <span className="section-tag">About Me</span>
        <h2 className="section-title">My Journey & Vision</h2>
        <p className="section-subtitle" style={{ margin: '0 auto 60px' }}>
          Founder of InfozaTech, software engineer, and technology enthusiast passionate about designing clean architectures and empowering others.
        </p>
      </div>

      <div className="about-grid">
        
        {/* Left Side: About bio & specialties */}
        <div className="glass-card about-panel-reveal about-text-container">
          <h3 style={{ fontSize: '1.75rem', marginBottom: '16px', color: 'var(--primary)' }}>
            Empowering Digital Innovation
          </h3>
          <p>
            I am <strong>Manish Gupta</strong>, the Founder of <strong>InfozaTech</strong> and a Full Stack Developer currently pursuing my Bachelor of Computer Applications (BCA) at <strong>Galgotias University</strong>.
          </p>
          <p>
            I specialize in designing and engineering robust, scalable applications. My architectural focus balances the structured power of <strong>Java Spring Boot</strong> backend services with the dynamic fluidity of <strong>React.js</strong> single-page frontend applications.
          </p>
          <p>
            At InfozaTech, my mission is twofold: delivering enterprise-level products for startups and helping university students transform theoretical computer science concepts into production-ready software.
          </p>

          <h4 style={{ fontSize: '1.2rem', marginTop: '30px', marginBottom: '16px', color: 'var(--primary)', fontWeight: 600 }}>
            Core Capabilities:
          </h4>
          <div className="specialization-list">
            {specializations.map((spec, index) => (
              <div key={index} className="spec-item">
                <CheckCircle size={16} style={{ color: 'var(--accent-blue)', flexShrink: 0 }} />
                <span>{spec}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Timeline Animation */}
        <div>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '24px', textAlign: 'left', color: 'var(--primary)' }}>
            Milestones
          </h3>
          
          <div className="timeline-container">
            {timelineEvents.map((event, index) => (
              <div key={index} className="timeline-item about-timeline-item">
                <div className="timeline-marker" />
                <div className="timeline-year">{event.year}</div>
                <h4 className="timeline-title">{event.title}</h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--secondary)' }}>{event.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
