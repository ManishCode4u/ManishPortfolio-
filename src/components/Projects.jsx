import { useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, X, Code, CheckCircle } from 'lucide-react';

const Github = ({ size = 20, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

import projectFoodshare from '../assets/project_foodshare.png';
import projectTravo from '../assets/project_travo.png';
import projectSentiment from '../assets/project_sentiment.png';
import projectPortfolio from '../assets/project_portfolio.png';
import projectBusiness from '../assets/project_business.png';

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState('all');

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
    // Smooth GSAP transition on card filter
    gsap.fromTo('.project-card-reveal',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, stagger: 0.08, duration: 0.5, ease: 'power2.out' }
    );
  };

  useEffect(() => {
    // Project cards entry animation
    gsap.fromTo('.project-card-reveal',
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.projects-grid',
          start: 'top 80%',
        }
      }
    );
  }, []);

  const projectsList = [
    {
      id: 1,
      category: 'mern',
      title: 'FoodShare',
      subtitle: 'Donation & Distribution Platform',
      image: projectFoodshare,
      tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Maps API'],
      github: 'https://github.com/ManishCode4u',
      demo: 'https://github.com/ManishCode4u',
      desc: 'FoodShare is a modern charity coordination web application. It connects food donors (restaurants, hotels, households) with local NGOs and shelter systems to minimize food waste and support communities.',
      architecture: {
        frontend: 'React with custom context state, Google Maps integration for radius searching.',
        backend: 'Express REST API, JSON Web Token (JWT) auth, automated push notifications.',
        database: 'MongoDB Atlas with GeoJSON indexing for fast coordinates lookup.'
      },
      challenges: [
        'Implemented live Geo-radius searching matching nearby donations under 100ms.',
        'Created a dynamic scheduling calendar coordinating pickup slots between NGOs and donors.',
        'Structured role-based dashboards isolating Donor, NGO, and System Admin views.'
      ]
    },
    {
      id: 2,
      category: 'java',
      title: 'Travo Ride Booking App',
      subtitle: 'Premium Transport Solution',
      image: projectTravo,
      tags: ['Flutter', 'Spring Boot', 'MySQL', 'WebSockets', 'Google Maps'],
      github: 'https://github.com/ManishCode4u',
      demo: 'https://github.com/ManishCode4u',
      desc: 'Travo is a robust, enterprise-grade ride-hailing and fleet management ecosystem. It provides real-time route calculations, driver-passenger pairing, and instant messaging interfaces.',
      architecture: {
        frontend: 'Flutter mobile client utilizing BLoC pattern and Google Maps widgets.',
        backend: 'Java Spring Boot MVC, Spring Security, WebSocket server for socket connections.',
        database: 'MySQL RDS with relational tracking of driver profiles and billing histories.'
      },
      challenges: [
        'Developed real-time coordinate streaming over WebSockets with automatic disconnection retries.',
        'Integrated Google Matrix API to calculate fares dynamically depending on real-time traffic.',
        'Configured strict multi-threaded safety for driver queue status lists on the Spring Boot server.'
      ]
    },
    {
      id: 3,
      category: 'java',
      title: 'Sentiment Analysis System',
      subtitle: 'AI Text Analytics Dashboard',
      image: projectSentiment,
      tags: ['Java', 'React.js', 'Spring Boot', 'Python', 'NLTK', 'MySQL'],
      github: 'https://github.com/ManishCode4u',
      demo: 'https://github.com/ManishCode4u',
      desc: 'An automated analytics product that scans client feedback data, evaluates emotion metrics, identifies central keywords, and maps performance graphs for business insights.',
      architecture: {
        frontend: 'React client incorporating Recharts for interactive analytics visualization.',
        backend: 'Spring Boot REST endpoint piping inputs to Python NLTK sentiment parser processes.',
        database: 'MySQL storing historical scores for chronological trend reporting.'
      },
      challenges: [
        'Optimized Python-Java IPC pipeline, allowing multi-document processing asynchronously.',
        'Designed custom sentiment categorization algorithms handling sarcastic phrasing.',
        'Configured detailed CSV/PDF export microservices compiling full statistical reports.'
      ]
    },
    {
      id: 4,
      category: 'web',
      title: 'Interactive 3D Portfolio',
      subtitle: 'Founder & Engineer Showcase',
      image: projectPortfolio,
      tags: ['React', 'GSAP', 'Three.js', 'Vanilla CSS', 'Lenis Scroll'],
      github: 'https://github.com/ManishCode4u',
      demo: 'https://github.com/ManishCode4u',
      desc: 'A premium, custom-branded 3D portfolio website engineered to showcase skills, services, projects, and certifications in an interactive format.',
      architecture: {
        frontend: 'React with custom CSS layout architecture, Three.js shaders, and GSAP timelines.',
        backend: 'Static serverless hosting (Netlify/Vercel) for high speed global delivery.',
        database: 'None (Local static JSON assets providing speed and offline security).'
      },
      challenges: [
        'Engineered an interactive 3D WebGL background and tech sphere with smooth frame-rates on mobile.',
        'Constructed custom-written CSS styling system avoiding utility-class bundle bloat.',
        'Integrated Lenis smooth scrolling alongside GSAP ScrollTrigger to ensure liquid animations.'
      ]
    },
    {
      id: 5,
      category: 'web',
      title: 'Enterprise Business Solutions',
      subtitle: 'High-Conversion Startup Landing Page',
      image: projectBusiness,
      tags: ['HTML5', 'CSS3', 'JavaScript', 'GSAP', 'Stripe API'],
      github: 'https://github.com/ManishCode4u',
      demo: 'https://github.com/ManishCode4u',
      desc: 'A Stripe-inspired SaaS landing page template and corporate portfolio built for conversion, speed, and high-quality branding appearance.',
      architecture: {
        frontend: 'Pure semantic HTML5 layout styled with responsive Vanilla CSS grids.',
        backend: 'Serverless functions handling Stripe payment checkouts and newsletter registers.',
        database: 'Direct linking with Airtable API for low-code user data management.'
      },
      challenges: [
        'Achieved 100/100 Lighthouse performance and accessibility marks on desktop.',
        'Crafted premium glassmorphism layouts and line-drawing SVG grids mimicking Stripe.',
        'Designed multi-tier subscription modals routing checkouts securely through Stripe API.'
      ]
    }
  ];

  const filteredProjects = projectsList.filter(
    (project) => filter === 'all' || project.category === filter
  );

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  const handleOpenModal = (project) => {
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  return (
    <section id="projects">
      <div style={{ textAlign: 'center' }}>
        <span className="section-tag">Showcase</span>
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-subtitle" style={{ margin: '0 auto 40px' }}>
          Explore my recent software projects, ranging from mobile ride-booking apps to full-scale web platforms.
        </p>
      </div>

      {/* Category Tabs */}
      <div 
        style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          gap: '12px', 
          marginBottom: '40px',
          flexWrap: 'wrap'
        }}
      >
        {[
          { id: 'all', label: 'All Projects' },
          { id: 'java', label: 'Java / Spring Boot' },
          { id: 'mern', label: 'MERN Stack' },
          { id: 'web', label: 'Web & UI' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleFilterChange(tab.id)}
            style={{
              padding: '10px 24px',
              borderRadius: '25px',
              border: filter === tab.id ? '1px solid var(--accent-blue)' : '1px solid var(--glass-border)',
              background: filter === tab.id ? 'rgba(37, 99, 235, 0.15)' : 'var(--glass-bg)',
              color: filter === tab.id ? 'var(--accent-blue)' : 'var(--primary)',
              fontWeight: 600,
              fontSize: '0.9rem',
              cursor: 'pointer',
              transition: 'var(--transition-snappy)',
              backdropFilter: 'blur(8px)'
            }}
            onMouseEnter={(e) => {
              if (filter !== tab.id) {
                e.currentTarget.style.borderColor = 'rgba(37, 99, 235, 0.4)';
                e.currentTarget.style.background = 'var(--glass-bg-hover)';
              }
            }}
            onMouseLeave={(e) => {
              if (filter !== tab.id) {
                e.currentTarget.style.borderColor = 'var(--glass-border)';
                e.currentTarget.style.background = 'var(--glass-bg)';
              }
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {filteredProjects.map((project) => (
          <div key={project.id} className="project-card-reveal">
            <div 
              className="glass-card project-card"
              onClick={() => handleOpenModal(project)}
            >
              <div className="project-img-container">
                <img 
                  src={project.image} 
                  alt={`${project.title} Preview Mockup`} 
                  className="project-image"
                  loading="lazy"
                />
              </div>
              <div className="project-content">
                <span style={{ fontSize: '0.85rem', color: 'var(--accent-blue)', fontWeight: 600 }}>
                  {project.subtitle}
                </span>
                <h3 className="project-title">{project.title}</h3>
                
                <div className="project-tags">
                  {project.tags.slice(0, 4).map((tag, idx) => (
                    <span key={idx} className="project-tag">{tag}</span>
                  ))}
                  {project.tags.length > 4 && (
                    <span className="project-tag">+{project.tags.length - 4}</span>
                  )}
                </div>
                
                <p style={{ fontSize: '0.9rem', color: 'var(--secondary)', lineClamp: 3, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {project.desc}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Project Modal */}
      {selectedProject && (
        <div 
          className="project-modal-backdrop"
          onClick={handleCloseModal}
        >
          <div 
            className="glass-panel project-modal"
            onClick={(e) => e.stopPropagation()}
            style={{ border: '1px solid var(--glass-border-blue)', background: 'var(--bg-base)', zIndex: 999 }}
          >
            <button className="project-modal-close" onClick={handleCloseModal}>
              <X size={20} />
            </button>
            
            <img 
              src={selectedProject.image} 
              alt={selectedProject.title} 
              className="modal-img"
            />
            
            <div className="modal-content">
              <div>
                <span style={{ fontSize: '0.9rem', color: 'var(--accent-blue)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  {selectedProject.subtitle}
                </span>
                <h3 className="modal-title">{selectedProject.title}</h3>
              </div>
              
              <div className="project-tags" style={{ margin: '4px 0' }}>
                {selectedProject.tags.map((tag, idx) => (
                  <span key={idx} className="project-tag" style={{ fontSize: '0.85rem', padding: '6px 14px', borderRadius: '20px' }}>{tag}</span>
                ))}
              </div>
              
              <p style={{ fontSize: '1.05rem', color: 'var(--secondary)', lineHeight: '1.6' }}>
                {selectedProject.desc}
              </p>
              
              {/* Architecture Section */}
              <div className="glass-card" style={{ background: 'rgba(255,255,255,0.02)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary)' }}>
                  <Code size={18} style={{ color: 'var(--accent-blue)' }} />
                  <span>Technical Architecture</span>
                </h4>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.95rem' }}>
                  <div><strong>Frontend:</strong> {selectedProject.architecture.frontend}</div>
                  <div><strong>Backend API:</strong> {selectedProject.architecture.backend}</div>
                  <div><strong>Database:</strong> {selectedProject.architecture.database}</div>
                </div>
              </div>

              {/* Challenges Resolved */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <h4 style={{ color: 'var(--primary)' }}>Key Challenges Resolved</h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {selectedProject.challenges.map((challenge, idx) => (
                    <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.95rem' }}>
                      <CheckCircle size={16} style={{ color: 'var(--accent-blue)', marginTop: '4px', flexShrink: 0 }} />
                      <span>{challenge}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTAs */}
              <div className="modal-actions">
                <a 
                  href={selectedProject.demo} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn-primary"
                >
                  <span>Live Demo</span>
                  <ExternalLink size={16} />
                </a>
                <a 
                  href={selectedProject.github} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn-secondary"
                >
                  <Github size={16} />
                  <span>View Repository</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
