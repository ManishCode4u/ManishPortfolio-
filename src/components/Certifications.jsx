import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, CheckCircle } from 'lucide-react';
import certTata from '../assets/cert_tata.png';

gsap.registerPlugin(ScrollTrigger);

const Certifications = () => {
  useEffect(() => {
    gsap.fromTo('.cert-card-reveal',
      { opacity: 0, scale: 0.95, y: 30 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        stagger: 0.2,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.certs-grid',
          start: 'top 85%',
        }
      }
    );
  }, []);

  const certs = [
    {
      name: 'GenAI Powered Data Analytics',
      issuer: 'Tata Group (Forage)',
      image: certTata,
      date: '2024',
      skills: ['Generative AI', 'Predictive Analysis', 'Data Wrangling', 'Prompt Engineering']
    },
    {
      name: 'Data Visualization & Analytics',
      issuer: 'Tata Group (Forage)',
      image: certTata,
      date: '2024',
      skills: ['Tableau Dashboarding', 'Executive Reporting', 'Key Performance Indicators (KPIs)', 'Storytelling']
    }
  ];

  return (
    <section id="certifications">
      <div style={{ textAlign: 'center' }}>
        <span className="section-tag">Credentials</span>
        <h2 className="section-title">Certifications</h2>
        <p className="section-subtitle" style={{ margin: '0 auto 60px' }}>
          Validating my professional software development capability and analytical skills through industry programs.
        </p>
      </div>

      <div className="certs-grid">
        {certs.map((cert, idx) => (
          <div key={idx} className="cert-card-reveal">
            <div className="glass-card cert-card">
              <div className="cert-preview-container">
                <img 
                  src={cert.image} 
                  alt={`${cert.name} certificate preview`} 
                  className="cert-preview-img"
                  loading="lazy"
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="cert-issuer">{cert.issuer}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem', color: 'var(--secondary)' }}>
                    <Calendar size={12} />
                    <span>{cert.date}</span>
                  </div>
                </div>
                
                <h3 className="cert-name">{cert.name}</h3>

                <div 
                  style={{ 
                    display: 'flex', 
                    flexWrap: 'wrap', 
                    gap: '8px', 
                    marginTop: '10px',
                    borderTop: '1px solid rgba(0,0,0,0.05)',
                    paddingTop: '12px'
                  }}
                >
                  {cert.skills.map((skill, sIdx) => (
                    <div 
                      key={sIdx} 
                      style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '4px',
                        fontSize: '0.75rem', 
                        color: 'var(--secondary)',
                        background: 'rgba(0,0,0,0.02)',
                        padding: '4px 8px',
                        borderRadius: '6px',
                        border: '1px solid rgba(0,0,0,0.04)'
                      }}
                    >
                      <CheckCircle size={10} style={{ color: 'var(--accent-blue)' }} />
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certifications;
