import { X, Briefcase, GraduationCap, Mail, MapPin, Award, Printer, Download } from 'lucide-react';
import resumePdf from '../assets/Manish_Resume  (1).pdf';

const ResumeModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="resume-modal-backdrop" onClick={onClose}>
      <div 
        className="glass-panel resume-modal" 
        onClick={(e) => e.stopPropagation()}
        style={{ border: '1px solid var(--glass-border-blue)', background: 'var(--bg-base)' }}
      >
        {/* Header CTA Buttons */}
        <div style={{ position: 'absolute', top: '24px', right: '24px', display: 'flex', gap: '12px', zIndex: 10 }}>
          <a 
            href={resumePdf}
            download="Manish_Resume.pdf"
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'var(--glass-bg)',
              border: '1px solid var(--glass-border)',
              color: 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              textDecoration: 'none'
            }}
            title="Download PDF Resume"
          >
            <Download size={18} />
          </a>
          
          <button 
            onClick={handlePrint}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'var(--glass-bg)',
              border: '1px solid var(--glass-border)',
              color: 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
            title="Print Resume / Save PDF"
          >
            <Printer size={18} />
          </button>
          
          <button 
            onClick={onClose}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'var(--glass-bg)',
              border: '1px solid var(--glass-border)',
              color: 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
            title="Close"
          >
            <X size={18} />
          </button>
        </div>

        {/* Resume Sheet Content */}
        <div style={{ marginTop: '20px' }}>
          {/* Header Info */}
          <div style={{ borderBottom: '2px solid rgba(37, 99, 235, 0.1)', paddingBottom: '24px', marginBottom: '30px' }}>
            <h2 style={{ fontSize: '2.5rem', color: 'var(--primary)', fontWeight: 800 }}>Manish Gupta</h2>
            <p style={{ fontSize: '1.25rem', color: 'var(--accent-blue)', fontWeight: 600, marginTop: '4px' }}>
              Founder @ InfozaTech | Java & MERN Full Stack Developer
            </p>
            
            <div style={{ marginTop: '16px' }}>
              <a 
                href={resumePdf}
                download="Manish_Resume.pdf"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: 'linear-gradient(135deg, var(--accent-blue) 0%, #1d4ed8 100%)',
                  color: '#ffffff',
                  padding: '10px 24px',
                  borderRadius: '30px',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 600,
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                  boxShadow: '0 8px 20px -6px rgba(37, 99, 235, 0.4)',
                  cursor: 'pointer',
                  transition: 'var(--transition-snappy)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 12px 24px -5px rgba(37, 99, 235, 0.55)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 8px 20px -6px rgba(37, 99, 235, 0.4)';
                }}
              >
                <Download size={16} />
                <span>Download PDF Resume</span>
              </a>
            </div>
            
            {/* Contact Row */}
            <div 
              style={{ 
                display: 'flex', 
                flexWrap: 'wrap', 
                gap: '20px', 
                marginTop: '16px',
                fontSize: '0.9rem',
                color: 'var(--secondary)'
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Mail size={14} style={{ color: 'var(--accent-blue)' }} />
                <span>manish12643@gmail.com</span>
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <MapPin size={14} style={{ color: 'var(--accent-blue)' }} />
                <span>Noida, Uttar Pradesh, India</span>
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Briefcase size={14} style={{ color: 'var(--accent-blue)' }} />
                <span>linkedin.com/in/manishguptajob</span>
              </span>
            </div>
          </div>

          {/* Grid Layout */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 0.8fr', gap: '40px' }} className="resume-grid-mobile">
            {/* Left Column: Work & Education */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
              
              {/* Work Experience */}
              <div>
                <h3 className="resume-section-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Briefcase size={18} />
                  <span>Work Experience</span>
                </h3>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, color: 'var(--primary)' }}>
                      <span>Founder & CEO</span>
                      <span style={{ color: 'var(--accent-blue)', fontSize: '0.9rem' }}>2025 - Present</span>
                    </div>
                    <div style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--secondary)', marginBottom: '8px' }}>InfozaTech</div>
                    <ul style={{ paddingLeft: '20px', fontSize: '0.9rem', color: 'var(--secondary)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <li>Established a digital software development start-up catering to web & mobile integrations.</li>
                      <li>Mentored 50+ students in Full Stack workflows, database setups, and Spring structures.</li>
                      <li>Administered teams to build 10+ client MVPs under schedule and specification parameters.</li>
                    </ul>
                  </div>

                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, color: 'var(--primary)' }}>
                      <span>Freelance Full Stack Developer</span>
                      <span style={{ color: 'var(--accent-blue)', fontSize: '0.9rem' }}>2024 - 2025</span>
                    </div>
                    <div style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--secondary)', marginBottom: '8px' }}>Freelance Portals</div>
                    <ul style={{ paddingLeft: '20px', fontSize: '0.9rem', color: 'var(--secondary)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <li>Created scalable SPAs and API schemas using React, Node.js, and Java Spring Boot.</li>
                      <li>Optimized SQL querying loops, improving load times of database metrics by 30%.</li>
                      <li>Managed version controls via Git, aligning branch merges and deployment triggers.</li>
                    </ul>
                  </div>

                </div>
              </div>

              {/* Education */}
              <div>
                <h3 className="resume-section-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <GraduationCap size={18} />
                  <span>Education</span>
                </h3>
                
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, color: 'var(--primary)' }}>
                    <span>Bachelor of Computer Applications (BCA)</span>
                    <span style={{ color: 'var(--accent-blue)', fontSize: '0.9rem' }}>2023 - 2026</span>
                  </div>
                  <div style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--secondary)' }}>Galgotias University</div>
                  <p style={{ fontSize: '0.9rem', color: 'var(--secondary)', marginTop: '6px' }}>
                    Focusing on software principles, object-oriented Java programming, database structures, and dynamic web applications.
                  </p>
                </div>
              </div>

            </div>

            {/* Right Column: Skills & Certifications */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
              
              {/* Technical Skills */}
              <div>
                <h3 className="resume-section-title">Technical Skills</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  
                  <div>
                    <h4 style={{ fontSize: '0.85rem', color: 'var(--primary)', textTransform: 'uppercase', marginBottom: '6px', fontWeight: 600 }}>Languages</h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--secondary)' }}>Java, JavaScript (ES6+), HTML5, CSS3, SQL</p>
                  </div>

                  <div>
                    <h4 style={{ fontSize: '0.85rem', color: 'var(--primary)', textTransform: 'uppercase', marginBottom: '6px', fontWeight: 600 }}>Frameworks</h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--secondary)' }}>Spring Boot, React.js, Node.js, Express.js, Tailwind CSS</p>
                  </div>

                  <div>
                    <h4 style={{ fontSize: '0.85rem', color: 'var(--primary)', textTransform: 'uppercase', marginBottom: '6px', fontWeight: 600 }}>Databases</h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--secondary)' }}>MySQL, MongoDB, PostgreSQL</p>
                  </div>

                  <div>
                    <h4 style={{ fontSize: '0.85rem', color: 'var(--primary)', textTransform: 'uppercase', marginBottom: '6px', fontWeight: 600 }}>Tools</h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--secondary)' }}>Git, GitHub, VS Code, Postman, Webpack, Docker</p>
                  </div>

                </div>
              </div>

              {/* Certifications */}
              <div>
                <h3 className="resume-section-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Award size={18} />
                  <span>Certifications</span>
                </h3>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.9rem', color: 'var(--secondary)' }}>
                  <div>
                    <strong>Tata GenAI Data Analytics</strong>
                    <div style={{ fontSize: '0.8rem' }}>Tata Group (Forage) - 2024</div>
                  </div>
                  <div>
                    <strong>Tata Data Visualization</strong>
                    <div style={{ fontSize: '0.8rem' }}>Tata Group (Forage) - 2024</div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Print Styles */}
        <style>{`
          @media print {
            body * {
              visibility: hidden;
            }
            .resume-modal, .resume-modal * {
              visibility: visible;
            }
            .resume-modal {
              position: absolute;
              left: 0;
              top: 0;
              width: 100%;
              max-width: 100%;
              box-shadow: none !important;
              background: white !important;
              color: black !important;
              padding: 0 !important;
            }
            .resume-modal-backdrop {
              background: white !important;
            }
            button {
              display: none !important;
            }
          }
          @media (max-width: 768px) {
            .resume-grid-mobile {
              grid-template-columns: 1fr !important;
              gap: 30px !important;
            }
          }
        `}</style>
      </div>
    </div>
  );
};

export default ResumeModal;
