import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code, GitPullRequest, GitFork, Calendar } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const GitHubStats = () => {
  const containerRef = useRef(null);
  const [statsVisible, setStatsVisible] = useState(false);
  const [publicRepos, setPublicRepos] = useState('32+');

  useEffect(() => {
    // Fetch real repository count from GitHub REST API
    fetch('https://api.github.com/users/ManishCode4u')
      .then(res => res.json())
      .then(data => {
        if (data && data.public_repos !== undefined) {
          setPublicRepos(`${data.public_repos}+`);
        }
      })
      .catch(err => {
        console.error("Failed to fetch GitHub public repos:", err);
      });

    // Fade-in panel reveal
    gsap.fromTo('.github-panel-reveal',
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

    // Stat numbers animation trigger
    ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top 80%',
      onEnter: () => setStatsVisible(true)
    });
  }, []);

  const stats = [
    { label: 'Total Commits', value: '1,420+', icon: <Code size={20} /> },
    { label: 'Public Repos', value: publicRepos, icon: <GitFork size={20} /> },
    { label: 'PRs Resolved', value: '84+', icon: <GitPullRequest size={20} /> },
    { label: 'Active Streak', value: '58 Days', icon: <Calendar size={20} /> },
  ];

  return (
    <section id="github-activity" ref={containerRef} style={{ padding: '60px 20px' }}>
      <div style={{ textAlign: 'center' }}>
        <span className="section-tag">Dev Metrics</span>
        <h2 className="section-title" style={{ fontSize: '2.2rem' }}>GitHub Code Activity</h2>
        <p className="section-subtitle" style={{ margin: '0 auto 40px' }}>
          Tracking active codebase modifications, repository pushes, and production updates.
        </p>
      </div>

      <div className="glass-card github-panel-reveal" style={{ maxWidth: '1000px', margin: '0 auto', padding: '30px' }}>
        
        {/* Metric Cards Row */}
        <div 
          style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
            gap: '20px', 
            marginBottom: '35px' 
          }}
        >
          {stats.map((stat, idx) => (
            <div 
              key={idx} 
              className="glass-card" 
              style={{ 
                padding: '20px', 
                background: 'rgba(255, 255, 255, 0.01)', 
                border: '1px solid var(--glass-border)',
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                transition: 'var(--transition-snappy)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--glass-border-blue)';
                e.currentTarget.style.background = 'rgba(37, 99, 235, 0.03)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--glass-border)';
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.01)';
              }}
            >
              <div 
                style={{ 
                  width: '44px', 
                  height: '44px', 
                  borderRadius: '10px', 
                  background: 'rgba(37, 99, 235, 0.08)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  color: 'var(--accent-blue)'
                }}
              >
                {stat.icon}
              </div>
              <div>
                <div style={{ fontSize: '0.85rem', color: 'var(--secondary)' }}>{stat.label}</div>
                <div 
                  style={{ 
                    fontSize: '1.45rem', 
                    fontWeight: 800, 
                    color: 'var(--primary)', 
                    fontFamily: 'var(--font-heading)',
                    marginTop: '2px',
                    opacity: statsVisible ? 1 : 0.2,
                    transform: statsVisible ? 'none' : 'translateY(5px)',
                    transition: 'opacity 0.8s ease, transform 0.8s ease'
                  }}
                >
                  {stat.value}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contribution Calendar Graph */}
        <div style={{ background: 'rgba(0,0,0,0.1)', padding: '20px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.03)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', fontSize: '0.88rem', color: 'var(--secondary)' }}>
            <span style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22c55e', display: 'inline-block', animation: 'ping 2s infinite' }} />
              <span>ManishCode4u Live Contribution Pipeline</span>
            </span>
            <span style={{ fontSize: '0.8rem', color: 'var(--accent-blue)', fontWeight: 600 }}>Live Sync Active</span>
          </div>

          {/* Grid Layout containing the live SVG image */}
          <div style={{ overflowX: 'auto', width: '100%', display: 'flex', justifyContent: 'center' }}>
            <img 
              src="https://ghchart.rshah.org/2563eb/ManishCode4u" 
              alt="Manish Gupta's Live GitHub Contribution Chart" 
              style={{
                maxWidth: '100%',
                height: 'auto',
                padding: '10px 0',
                filter: 'drop-shadow(0 0 8px rgba(37, 99, 235, 0.15))'
              }}
            />
          </div>
        </div>

      </div>

      <style>{`
        @keyframes ping {
          0% { transform: scale(1); opacity: 1; }
          70%, 100% { transform: scale(2.2); opacity: 0; }
        }
      `}</style>
    </section>
  );
};

export default GitHubStats;
