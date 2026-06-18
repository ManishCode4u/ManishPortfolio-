import { useState } from 'react';
import { Mail, CheckCircle2 } from 'lucide-react';

const Github = ({ size = 20, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = ({ size = 20, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Instagram = ({ size = 20, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const Footer = ({ onNavigate }) => {
  const currentYear = new Date().getFullYear();
  const [showToast, setShowToast] = useState(false);

  const handleEmailClick = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText("manish12643@gmail.com");
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
    // Fallback mailto trigger
    setTimeout(() => {
      window.location.href = "mailto:manish12643@gmail.com";
    }, 150);
  };

  const handleNavClick = (id, e) => {
    e.preventDefault();
    onNavigate(id);
  };

  return (
    <footer>
      <div className="footer-content">
        
        {/* Left Side: Brand Statement */}
        <div className="footer-logo-side" style={{ textAlign: 'left' }}>
          <a 
            href="#hero" 
            className="nav-logo" 
            style={{ fontSize: '1.6rem', marginBottom: '8px', color: 'var(--primary)' }}
            onClick={(e) => handleNavClick('hero', e)}
          >
            <span>Manish Gupta</span>
          </a>
          <p style={{ 
            fontSize: '0.92rem', 
            color: 'var(--secondary)', 
            maxWidth: '300px',
            lineHeight: '1.65',
            marginTop: '12px',
            opacity: 0.85
          }}>
            Full Stack Developer & Founder of InfozaTech. Building high-performance, enterprise-grade web solutions.
          </p>
          <a 
            href="https://infozatech.com" 
            target="_blank" 
            rel="noopener noreferrer"
            style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '8px', 
              color: 'var(--accent-blue)', 
              textDecoration: 'none', 
              fontSize: '0.88rem', 
              fontWeight: 600,
              marginTop: '16px',
              padding: '8px 16px',
              borderRadius: '20px',
              background: 'rgba(59, 130, 246, 0.06)',
              border: '1px solid rgba(59, 130, 246, 0.18)',
              transition: 'var(--transition-snappy)',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(59, 130, 246, 0.12)';
              e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.35)';
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.querySelector('.arrow-hover').style.transform = 'translateX(4px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(59, 130, 246, 0.06)';
              e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.18)';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.querySelector('.arrow-hover').style.transform = 'translateX(0)';
            }}
          >
            <span>Visit InfozaTech</span>
            <span 
              className="arrow-hover" 
              style={{ 
                display: 'inline-block', 
                transition: 'transform 0.2s cubic-bezier(0.16, 1, 0.3, 1)' 
              }}
            >
              &rarr;
            </span>
          </a>
        </div>

        {/* Center: Quick Links */}
        <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', textAlign: 'left' }}>
            <h4 style={{ fontSize: '0.9rem', color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Portfolio</h4>
            <a href="#about" onClick={(e) => handleNavClick('about', e)} style={{ color: 'var(--secondary)', textDecoration: 'none', fontSize: '0.9rem' }}>About Me</a>
            <a href="#skills" onClick={(e) => handleNavClick('skills', e)} style={{ color: 'var(--secondary)', textDecoration: 'none', fontSize: '0.9rem' }}>Skills</a>
            <a href="#services" onClick={(e) => handleNavClick('services', e)} style={{ color: 'var(--secondary)', textDecoration: 'none', fontSize: '0.9rem' }}>Services</a>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', textAlign: 'left' }}>
            <h4 style={{ fontSize: '0.9rem', color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Work</h4>
            <a href="#projects" onClick={(e) => handleNavClick('projects', e)} style={{ color: 'var(--secondary)', textDecoration: 'none', fontSize: '0.9rem' }}>Featured Projects</a>
            <a href="#experience" onClick={(e) => handleNavClick('experience', e)} style={{ color: 'var(--secondary)', textDecoration: 'none', fontSize: '0.9rem' }}>Experience</a>
            <a href="#certifications" onClick={(e) => handleNavClick('certifications', e)} style={{ color: 'var(--secondary)', textDecoration: 'none', fontSize: '0.9rem' }}>Certifications</a>
          </div>
        </div>

        {/* Right Side: Social Medias */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'flex-start' }}>
          <h4 style={{ fontSize: '0.9rem', color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Connect</h4>
          
          <div className="footer-socials">
            <a 
              href="https://github.com/ManishCode4u" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="footer-social-btn"
              title="GitHub"
            >
              <Github size={18} />
            </a>

            <a 
              href="https://linkedin.com/in/manishguptajob" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="footer-social-btn"
              title="LinkedIn"
            >
              <Linkedin size={18} />
            </a>

            <a 
              href="https://instagram.com/manishz40" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="footer-social-btn"
              title="Instagram"
            >
              <Instagram size={18} />
            </a>

            <a 
              href="mailto:manish12643@gmail.com" 
              className="footer-social-btn"
              title="Email"
              onClick={handleEmailClick}
            >
              <Mail size={18} />
            </a>
          </div>
        </div>

      </div>

      {/* Copyright row */}
      <div 
        style={{ 
          maxWidth: '1100px', 
          margin: '40px auto 0', 
          paddingTop: '20px', 
          borderTop: '1px solid rgba(0,0,0,0.05)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          fontSize: '0.85rem',
          color: 'var(--secondary)'
        }}
      >
        <span>&copy; {currentYear} Manish Gupta. All rights reserved.</span>
        <span>Designed & Developed with Passion by Manish Gupta</span>
      </div>
      {showToast && (
        <div style={{
          position: 'fixed',
          bottom: '30px',
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'rgba(13, 18, 30, 0.95)',
          border: '1px solid var(--accent-blue)',
          color: '#ffffff',
          padding: '12px 24px',
          borderRadius: '30px',
          zIndex: 1000,
          fontSize: '0.9rem',
          fontWeight: 600,
          boxShadow: '0 10px 30px rgba(59, 130, 246, 0.25)',
          backdropFilter: 'blur(8px)',
          pointerEvents: 'none',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <CheckCircle2 size={16} style={{ color: 'var(--accent-blue)' }} />
          <span>Email copied to clipboard! (manish12643@gmail.com)</span>
        </div>
      )}
    </footer>
  );
};

export default Footer;
