import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Briefcase, GraduationCap } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
  useEffect(() => {
    // Experience cards entrance animations
    gsap.fromTo('.exp-timeline-reveal',
      { opacity: 0, x: -30 },
      {
        opacity: 1,
        x: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.experience-timeline',
          start: 'top 80%',
        }
      }
    );
  }, []);

  const experiences = [
    {
      role: 'Founder & CEO',
      company: 'InfozaTech',
      icon: <Award size={20} />,
      duration: '2025 - Present',
      details: [
        'Founded and launched InfozaTech, a digital software house delivering scalable web and mobile solutions.',
        'Mentored 50+ computer application students, bridging academia with hands-on development experience.',
        'Directed development teams in translating product blueprints into robust, production-ready systems.',
        'Engineered business frameworks using Spring Boot and React for external client software initiatives.'
      ]
    },
    {
      role: 'Full Stack Developer',
      company: 'Freelance Software Projects',
      icon: <Briefcase size={20} />,
      duration: '2024 - 2025',
      details: [
        'Delivered complex, interactive single-page applications (SPAs) and REST APIs for corporate clients.',
        'Built modern databases in MySQL and MongoDB, improving querying performance and load times by 30%.',
        'Engineered responsive user flows using CSS and modern frontend layout schemes (Flexbox, Grid).',
        'Built automated testing flows in Postman and Git CI/CD pipelines to ensure release stability.'
      ]
    },
    {
      role: 'Student Developer',
      company: 'Galgotias University',
      icon: <GraduationCap size={20} />,
      duration: '2023 - Present',
      details: [
        'Pursuing Bachelor of Computer Applications (BCA), maintaining strong academic scores.',
        'Designed Sentiment Analysis Systems and Travo Booking Apps as core developer project showcases.',
        'Spearheaded coding sessions and student workshops on Git, GitHub, and full-stack software practices.'
      ]
    }
  ];

  return (
    <section id="experience">
      <div style={{ textAlign: 'center' }}>
        <span className="section-tag">Career</span>
        <h2 className="section-title">Professional Experience</h2>
        <p className="section-subtitle" style={{ margin: '0 auto 60px' }}>
          My journey through software engineering, starting from academic learning to establishing a development agency.
        </p>
      </div>

      <div className="experience-timeline">
        {experiences.map((exp, idx) => (
          <div key={idx} className="exp-item exp-timeline-reveal">
            {/* Timeline connector dot */}
            <div className="exp-dot">
              <div 
                style={{
                  position: 'absolute',
                  inset: '-4px',
                  borderRadius: '50%',
                  background: 'rgba(37, 99, 235, 0.2)',
                  animation: 'pulse 2s infinite'
                }}
              />
            </div>

            <div className="glass-card" style={{ padding: '30px' }}>
              <div className="exp-header">
                <div>
                  <h3 className="exp-role">{exp.role}</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
                    <span style={{ color: 'var(--accent-blue)', display: 'inline-flex', alignItems: 'center' }}>
                      {exp.icon}
                    </span>
                    <span className="exp-company">{exp.company}</span>
                  </div>
                </div>
                <span className="exp-duration">{exp.duration}</span>
              </div>

              <ul className="exp-details">
                {exp.details.map((detail, dIdx) => (
                  <li key={dIdx} style={{ fontSize: '0.95rem', color: 'var(--secondary)', lineHeight: '1.6' }}>
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes pulse {
          0% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.5); opacity: 0; }
          100% { transform: scale(1); opacity: 0; }
        }
      `}</style>
    </section>
  );
};

export default Experience;
