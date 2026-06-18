import { useEffect, useState } from 'react';
import gsap from 'gsap';

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate loading progress
    const duration = 2000; // 2 seconds
    const intervalTime = 20;
    const step = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step;
        if (next >= 100) {
          clearInterval(timer);
          
          // Animate exit once loading hits 100%
          const tl = gsap.timeline({
            onComplete: () => {
              onComplete();
            }
          });
          
          tl.to('.loading-bar-track', {
            opacity: 0,
            scaleX: 0,
            duration: 0.3,
            ease: 'power2.inOut'
          })
          .to('.loading-text-anim', {
            opacity: 0,
            y: -30,
            stagger: 0.1,
            duration: 0.5,
            ease: 'power2.inOut'
          })
          .to('.loading-screen-backdrop', {
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)', // Futuristic slide-up cut
            duration: 0.8,
            ease: 'power4.inOut'
          });

          return 100;
        }
        return next;
      });
    }, intervalTime);

    // Initial entrance GSAP animation for text
    gsap.fromTo('.loading-text-anim', 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, stagger: 0.2, duration: 0.8, ease: 'power3.out' }
    );

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="loading-screen-backdrop">
      {/* Soft blue glowing radial light behind the loading text */}
      <div 
        style={{
          position: 'absolute',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(30px)',
          zIndex: 1
        }}
      />
      
      <div style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
        <h1 className="loading-title-reveal loading-text-anim">
          Manish Gupta
        </h1>
        <p className="loading-subtitle-reveal loading-text-anim">
          Java Full Stack & MERN Developer
        </p>
        
        <div className="loading-bar-track">
          <div 
            className="loading-bar-fill" 
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
