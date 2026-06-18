import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown, HelpCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const FAQItem = ({ question, answer, isOpen, onToggle }) => {
  const contentRef = useRef(null);

  return (
    <div 
      className="glass-card faq-item-card"
      style={{ 
        padding: '0', 
        overflow: 'hidden', 
        background: isOpen ? 'rgba(37, 99, 235, 0.02)' : 'var(--glass-bg)',
        border: isOpen ? '1px solid var(--glass-border-blue)' : '1px solid var(--glass-border)',
        borderRadius: '16px',
        transition: 'var(--transition-smooth)'
      }}
    >
      {/* Header Panel */}
      <button
        onClick={onToggle}
        style={{
          width: '100%',
          padding: '20px 24px',
          background: 'none',
          border: 'none',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '16px',
          cursor: 'pointer',
          textAlign: 'left',
          color: 'var(--primary)'
        }}
      >
        <span 
          style={{ 
            fontSize: '1.05rem', 
            fontWeight: 600, 
            fontFamily: 'var(--font-heading)',
            color: isOpen ? 'var(--accent-blue)' : 'var(--primary)',
            transition: 'color 0.3s ease'
          }}
        >
          {question}
        </span>
        <div 
          style={{ 
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)', 
            transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
            color: isOpen ? 'var(--accent-blue)' : 'var(--secondary)'
          }}
        >
          <ChevronDown size={20} />
        </div>
      </button>

      {/* Accordion Content wrapper */}
      <div
        ref={contentRef}
        style={{
          maxHeight: isOpen ? `${contentRef.current?.scrollHeight}px` : '0px',
          overflow: 'hidden',
          transition: 'max-height 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
      >
        <div 
          style={{ 
            padding: '0 24px 20px', 
            fontSize: '0.96rem', 
            lineHeight: '1.65', 
            color: 'var(--secondary)',
            borderTop: '1px solid rgba(255, 255, 255, 0.02)'
          }}
        >
          {answer}
        </div>
      </div>
    </div>
  );
};

const FAQ = () => {
  const [openIdx, setOpenIdx] = useState(null);
  const containerRef = useRef(null);

  useEffect(() => {
    // Fade-in FAQ container
    gsap.fromTo('.faq-panel-reveal',
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
        }
      }
    );
  }, []);

  const faqItems = [
    {
      question: 'Are you available for freelance projects or contract roles?',
      answer: 'Yes! As the Founder of InfozaTech and a software engineer, I am actively open to custom freelance projects, startup MVP consultancy, backend microservices architecture, and full-stack contracts. Let\'s coordinate and discuss your product ideas via the Contact Form or LinkedIn!'
    },
    {
      question: 'What technologies do you prefer for building products?',
      answer: 'For enterprise platforms requiring high reliability, security, and multi-threading, I use Java Spring Boot (Spring MVC, Security, Hibernate) with MySQL. For fast, high-performance web products, I prefer the MERN Stack (MongoDB, Express, React, Node.js). I also use Flutter for responsive mobile apps.'
    },
    {
      question: 'How does your mentorship program at InfozaTech work?',
      answer: 'At InfozaTech, we help university students bridge the gap between academic theory and industry engineering. I mentor students in building hands-on capstone projects, understanding git collaboration, structuring SQL/NoSQL databases, designing REST APIs, and hosting products on live cloud servers.'
    },
    {
      question: 'Which developer tools and AI models do you use in your workflow?',
      answer: 'I leverage advanced developer tools to accelerate building and testing. This includes GitHub Copilot for code suggestions, Claude AI & ChatGPT for refactoring and design discussions, Gemini for documentation tasks, Perplexity for deep tech research, Android Studio for mobile builds, and Stitch for design alignments.'
    }
  ];

  const handleToggle = (idx) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq" ref={containerRef} style={{ padding: '80px 20px' }}>
      <div style={{ textAlign: 'center' }}>
        <span className="section-tag">FAQ</span>
        <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
          <HelpCircle size={28} style={{ color: 'var(--accent-blue)' }} />
          <span>Frequently Asked Questions</span>
        </h2>
        <p className="section-subtitle" style={{ margin: '0 auto 50px' }}>
          Answering common inquiries about InfozaTech, my engineering workflow, and remote hiring details.
        </p>
      </div>

      <div 
        className="faq-panel-reveal" 
        style={{ 
          maxWidth: '800px', 
          margin: '0 auto', 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '16px' 
        }}
      >
        {faqItems.map((item, idx) => (
          <FAQItem
            key={idx}
            question={item.question}
            answer={item.answer}
            isOpen={openIdx === idx}
            onToggle={() => handleToggle(idx)}
          />
        ))}
      </div>
    </section>
  );
};

export default FAQ;
