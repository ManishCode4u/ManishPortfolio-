import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = ({ activeSection, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'services', label: 'Services' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <div className="navbar-wrapper">
      <nav className={`glass-panel navbar-content ${scrolled ? 'scrolled' : ''}`}>
        {/* Logo */}
        <a 
          href="#hero" 
          className="nav-logo" 
          onClick={(e) => { e.preventDefault(); handleLinkClick('hero'); }}
          style={{ color: 'var(--primary)' }}
        >
          <span>Manish Gupta</span>
        </a>

        {/* Desktop Links */}
        <ul className="nav-links">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Action Button */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button 
            className="btn-primary" 
            style={{ 
              padding: '8px 18px', 
              fontSize: '0.85rem',
              display: 'none', // Shown on desktop
            }}
            onClick={() => handleLinkClick('contact')}
          >
            Hire Me
          </button>

          {/* Mobile Menu Icon */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--primary)',
              cursor: 'pointer',
              display: 'none', // Managed in styling below
            }}
            className="mobile-menu-toggle"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div 
          className="glass-panel"
          style={{
            position: 'absolute',
            top: '80px',
            left: 0,
            right: 0,
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            zIndex: 99,
            borderRadius: '20px'
          }}
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              style={{
                color: activeSection === item.id ? 'var(--accent-blue)' : 'var(--primary)',
                textDecoration: 'none',
                fontWeight: 600,
                fontSize: '1.05rem',
                padding: '8px 0',
                borderBottom: '1px solid rgba(0,0,0,0.05)'
              }}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.id);
              }}
            >
              {item.label}
            </a>
          ))}
          <button 
            className="btn-primary" 
            style={{ width: '100%', justifyContent: 'center', marginTop: '10px' }}
            onClick={() => handleLinkClick('contact')}
          >
            Hire Me
          </button>
        </div>
      )}

      {/* CSS override to show mobile menu button on small screens */}
      <style>{`
        @media (max-width: 768px) {
          .nav-links {
            display: none !important;
          }
          .mobile-menu-toggle {
            display: block !important;
          }
          .btn-primary {
            display: none !important;
          }
        }
        @media (min-width: 769px) {
          .btn-primary {
            display: inline-flex !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Navbar;
