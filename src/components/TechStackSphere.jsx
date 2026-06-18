import { useEffect, useRef } from 'react';

const TechStackSphere = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationId;

    // Tech stack items to display in the 3D Sphere
    const tags = [
      { text: 'Java', color: '#f89820' },
      { text: 'Spring Boot', color: '#6db33f' },
      { text: 'React', color: '#61dafb' },
      { text: 'Node.js', color: '#339933' },
      { text: 'MongoDB', color: '#47a248' },
      { text: 'MySQL', color: '#00758f' },
      { text: 'GitHub', color: '#181717' },
      { text: 'Git', color: '#f05032' },
      { text: 'Android Studio', color: '#3ddc84' },
      { text: 'Stitch', color: '#ec4899' },
      { text: 'Claude AI', color: '#d97706' },
      { text: 'Gemini', color: '#3b82f6' },
      { text: 'ChatGPT', color: '#10b981' },
      { text: 'Copilot', color: '#059669' },
      { text: 'Perplexity', color: '#00a3ff' },
      { text: 'Gamma AI', color: '#6d28d9' },
      { text: 'Video Editing', color: '#f43f5e' },
      { text: 'JavaScript', color: '#f7df1e' },
      { text: 'Postman', color: '#ff6c37' },
      { text: 'VS Code', color: '#007acc' }
    ];

    // Configure size and scale depending on device
    const computedStyle = getComputedStyle(canvas.parentElement);
    const parentWidth = parseFloat(computedStyle.width) || 400;
    
    // Support High-DPI screens
    const dpr = window.devicePixelRatio || 1;
    canvas.width = parentWidth * dpr;
    canvas.height = 360 * dpr;
    canvas.style.width = `${parentWidth}px`;
    canvas.style.height = `360px`;
    ctx.scale(dpr, dpr);

    const cx = parentWidth / 2;
    const cy = 180;
    const radius = Math.min(cx, cy) * 0.8;

    // Distribute tags uniformly over the sphere surface
    const count = tags.length;
    const items = tags.map((tag, i) => {
      // Golden section spiral distribution for even positioning
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;
      return {
        text: tag.text,
        color: tag.color,
        x: radius * Math.sin(phi) * Math.cos(theta),
        y: radius * Math.sin(phi) * Math.sin(theta),
        z: radius * Math.cos(phi),
      };
    });

    // Rotation variables (speed values)
    let angleX = 0.005; // Continuous default rotation
    let angleY = 0.005;

    let mouseX = 0;
    let mouseY = 0;
    let isHovered = false;

    // Physics helper functions for 3D rotation
    const rotateX = (item, angle) => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const y = item.y * cos - item.z * sin;
      const z = item.y * sin + item.z * cos;
      item.y = y;
      item.z = z;
    };

    const rotateY = (item, angle) => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const x = item.x * cos - item.z * sin;
      const z = item.x * sin + item.z * cos;
      item.x = x;
      item.z = z;
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left - cx;
      mouseY = e.clientY - rect.top - cy;
      isHovered = true;
    };

    const handleMouseLeave = () => {
      isHovered = false;
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    // Main Canvas Render Loop
    const draw = () => {
      ctx.clearRect(0, 0, parentWidth, 360);

      // Determine rotation speeds based on mouse position
      let currentAngleX = angleX;
      let currentAngleY = angleY;

      if (isHovered) {
        // Map mouse distance from center to rotation speeds
        currentAngleX = (mouseY / cy) * 0.03;
        currentAngleY = -(mouseX / cx) * 0.03;
      }

      // Project and render tags
      items.forEach((item) => {
        rotateX(item, currentAngleX);
        rotateY(item, currentAngleY);

        // Focal length perspective calculations
        const focalLength = 300;
        const scale = focalLength / (focalLength + item.z);
        const x2d = item.x * scale + cx;
        const y2d = item.y * scale + cy;

        // Fading opacity based on depth (z coordinate)
        const minZ = -radius;
        const maxZ = radius;
        const normalizedZ = (item.z - minZ) / (maxZ - minZ); // 0 (front) to 1 (back)
        const opacity = 1 - normalizedZ * 0.75; // Front tags are solid, back tags are faint

        // Set font sizing and style
        const baseFontSize = 14;
        const fontSize = Math.max(8, Math.round(baseFontSize * scale));
        
        ctx.font = `800 ${fontSize}px var(--font-heading)`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        // Custom branding glow styling
        ctx.fillStyle = `rgba(37, 99, 235, ${opacity})`;
        
        // Add subtle drop shadow glow behind text
        ctx.shadowColor = 'rgba(37, 99, 235, 0.4)';
        ctx.shadowBlur = scale * 8;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;

        ctx.fillText(item.text, x2d, y2d);
        
        // Reset shadow for next drawings
        ctx.shadowBlur = 0;
      });

      animationId = requestAnimationFrame(draw);
    };

    draw();

    // Responsive adaptation on parent resize
    const handleResize = () => {
      const newWidth = parseFloat(getComputedStyle(canvas.parentElement).width) || 400;
      canvas.width = newWidth * dpr;
      canvas.style.width = `${newWidth}px`;
      ctx.scale(dpr, dpr);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div style={{ width: '100%', maxWidth: '500px', margin: '0 auto', textAlign: 'center' }}>
      <canvas ref={canvasRef} style={{ cursor: 'pointer' }} />
    </div>
  );
};

export default TechStackSphere;
