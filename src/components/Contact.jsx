import { useState, useEffect } from 'react';
import { Mail, Compass, MessageSquare, Send, CheckCircle2 } from 'lucide-react';

const Linkedin = ({ size = 20, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);
import confetti from 'canvas-confetti';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState(null); // 'success', 'error', or null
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

  useEffect(() => {
    // Form fade-up reveal on scroll
    gsap.fromTo('.contact-panel-reveal',
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.contact-container',
          start: 'top 85%',
        }
      }
    );
  }, []);

  const handleChange = (e) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Check validation
    if (!formState.name || !formState.email || !formState.subject || !formState.message) {
      setStatus('error');
      setTimeout(() => setStatus(null), 4000);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formState.email)) {
      setStatus('error');
      setTimeout(() => setStatus(null), 4000);
      return;
    }

    // Send email via FormSubmit AJAX endpoint
    fetch("https://formsubmit.co/ajax/manish12643@gmail.com", {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        Name: formState.name,
        Email: formState.email,
        Subject: formState.subject,
        Message: formState.message
      })
    })
    .then(res => res.json())
    .then(data => {
      if (data.success === "true" || data.success === true) {
        setStatus('success');
        
        // Shoot confetti from multiple angles for premium feel
        const duration = 2 * 1000;
        const end = Date.now() + duration;

        (function frame() {
          confetti({
            particleCount: 3,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: ['#2563eb', '#60a5fa', '#ffffff']
          });
          confetti({
            particleCount: 3,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: ['#2563eb', '#60a5fa', '#ffffff']
          });

          if (Date.now() < end) {
            requestAnimationFrame(frame);
          }
        }());

        // Clear form
        setFormState({
          name: '',
          email: '',
          subject: '',
          message: ''
        });

        // Clear success status after delay
        setTimeout(() => setStatus(null), 6000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus(null), 4000);
      }
    })
    .catch(err => {
      console.error("Form submission error:", err);
      setStatus('error');
      setTimeout(() => setStatus(null), 4000);
    });
  };

  return (
    <section id="contact">
      <div style={{ textAlign: 'center' }}>
        <span className="section-tag">Connection</span>
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle" style={{ margin: '0 auto 60px' }}>
          Have an interesting project, job opportunity, or want to collaborate? Fill in the details below.
        </p>
      </div>

      <div className="contact-container">
        
        {/* Left Side: Contact Information channels */}
        <div className="contact-info-panel contact-panel-reveal">
          <div>
            <h3 style={{ fontSize: '1.75rem', marginBottom: '16px', color: 'var(--primary)' }}>
              Let's build something epic
            </h3>
            <p style={{ color: 'var(--secondary)', marginBottom: '30px', fontSize: '1.05rem' }}>
              I am open to contract roles, software engineering positions, MVP consultation, and collaborative digital work.
            </p>
          </div>

          <div className="contact-channels">
            
            <div className="contact-channel-item" onClick={handleEmailClick} style={{ cursor: 'pointer' }}>
              <div className="contact-channel-icon">
                <Mail size={22} />
              </div>
              <div className="contact-channel-text">
                <h4>Primary Email</h4>
                <p>manish12643@gmail.com</p>
              </div>
            </div>

            <div className="contact-channel-item">
              <div className="contact-channel-icon">
                <Linkedin size={22} />
              </div>
              <div className="contact-channel-text">
                <h4>LinkedIn Account</h4>
                <p>linkedin.com/in/manishguptajob</p>
              </div>
            </div>

            <div className="contact-channel-item">
              <div className="contact-channel-icon">
                <Compass size={22} />
              </div>
              <div className="contact-channel-text">
                <h4>Company Portal</h4>
                <p>InfozaTech</p>
              </div>
            </div>

          </div>

          {/* Social CTA Actions */}
          <div className="contact-links-row">
            <a 
              href="mailto:manish12643@gmail.com" 
              className="btn-primary"
              style={{ padding: '10px 20px', fontSize: '0.9rem' }}
              onClick={handleEmailClick}
            >
              <Mail size={16} />
              <span>Email Me</span>
            </a>
            
            <a 
              href="https://linkedin.com/in/manishguptajob" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-secondary"
              style={{ padding: '10px 20px', fontSize: '0.9rem' }}
            >
              <Linkedin size={16} />
              <span>LinkedIn</span>
            </a>

            <a 
              href="https://wa.me/911234567890" // Mock phone link
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-secondary"
              style={{ 
                padding: '10px 20px', 
                fontSize: '0.9rem',
                border: '1px solid rgba(34, 197, 94, 0.2)',
                background: 'rgba(34, 197, 94, 0.02)'
              }}
            >
              <MessageSquare size={16} style={{ color: '#22c55e' }} />
              <span style={{ color: '#22c55e' }}>WhatsApp Chat</span>
            </a>
          </div>
        </div>

        {/* Right Side: Message Submission Form */}
        <div className="glass-card contact-panel-reveal">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group-row">
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input 
                  type="text" 
                  id="name"
                  name="name" 
                  placeholder="e.g. John Doe"
                  value={formState.name}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input 
                  type="email" 
                  id="email"
                  name="email" 
                  placeholder="e.g. john@example.com"
                  value={formState.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input 
                type="text" 
                id="subject"
                name="subject" 
                placeholder="What project or role are we discussing?"
                value={formState.subject}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Detailed Message</label>
              <textarea 
                id="message"
                name="message" 
                rows="5" 
                placeholder="Tell me about your product requirements..."
                value={formState.message}
                onChange={handleChange}
              />
            </div>

            <button 
              type="submit" 
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center', padding: '14px' }}
            >
              <span>Send Message</span>
              <Send size={16} />
            </button>

            {/* Success and Error feedback banners */}
            {status === 'success' && (
              <div 
                className="glass-panel" 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '12px', 
                  padding: '12px 18px',
                  background: 'rgba(34, 197, 94, 0.08)',
                  borderColor: 'rgba(34, 197, 94, 0.3)',
                  color: '#22c55e',
                  marginTop: '10px'
                }}
              >
                <CheckCircle2 size={20} />
                <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>Message sent successfully! Confetti celebration triggered.</span>
              </div>
            )}

            {status === 'error' && (
              <div 
                className="glass-panel" 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '12px', 
                  padding: '12px 18px',
                  background: 'rgba(239, 68, 68, 0.08)',
                  borderColor: 'rgba(239, 68, 68, 0.3)',
                  color: '#ef4444',
                  marginTop: '10px'
                }}
              >
                <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>Please fill in all inputs with a valid email formatting.</span>
              </div>
            )}
          </form>
        </div>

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
    </section>
  );
};

export default Contact;
