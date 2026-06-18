import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Layers, Server, Globe, Paintbrush, Award, Flame } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
  useEffect(() => {
    gsap.fromTo('.service-card-reveal',
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.services-grid',
          start: 'top 85%',
        }
      }
    );
  }, []);

  const serviceItems = [
    {
      icon: <Layers size={28} />,
      title: 'Full Stack Development',
      desc: 'End-to-end engineering of web applications linking responsive modular frontends with secure high-throughput REST APIs and database layers.'
    },
    {
      icon: <Server size={28} />,
      title: 'Java Application Development',
      desc: 'Architecting robust enterprise systems using Java, Spring Boot, Spring Security, Hibernate, and reliable microservices infrastructures.'
    },
    {
      icon: <Globe size={28} />,
      title: 'Modern Web Development',
      desc: 'Developing lightning-fast, SEO-optimized business websites and high-end interactive portfolios featuring smooth scroll mechanics.'
    },
    {
      icon: <Paintbrush size={28} />,
      title: 'UI/UX Design Direction',
      desc: 'Designing premium minimal interfaces inspired by Apple, Stripe, and Linear. Focused on visual elegance, typography, and micro-interactions.'
    },
    {
      icon: <Award size={28} />,
      title: 'Student Project Mentorship',
      desc: 'Helping BCA/BTech students bridge academia and industry by translating theoretical logic into practical, production-ready capstone products.'
    },
    {
      icon: <Flame size={28} />,
      title: 'Startup MVP Development',
      desc: 'Accelerating early-stage concepts into functional, scalable Minimum Viable Products built to impress investors and acquire early users.'
    }
  ];

  return (
    <section id="services">
      <div style={{ textAlign: 'center' }}>
        <span className="section-tag">Offerings</span>
        <h2 className="section-title">Professional Services</h2>
        <p className="section-subtitle" style={{ margin: '0 auto 60px' }}>
          Providing technical solutions tailored for startups, enterprise firms, and academic graduates.
        </p>
      </div>

      <div className="services-grid">
        {serviceItems.map((item, index) => (
          <div key={index} className="service-card-reveal">
            <div className="glass-card service-card">
              <div className="service-icon">
                {item.icon}
              </div>
              <h3 className="service-title">{item.title}</h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--secondary)', lineHeight: '1.6' }}>
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
