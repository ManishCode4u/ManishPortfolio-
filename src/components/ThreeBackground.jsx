import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const ThreeBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    // Set up Scene, Camera, and Renderer
    const scene = new THREE.Scene();
    
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 8;

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    // Light sources
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const directionalLight1 = new THREE.DirectionalLight(0x3b82f6, 1.5);
    directionalLight1.position.set(5, 5, 5);
    scene.add(directionalLight1);

    const directionalLight2 = new THREE.DirectionalLight(0x60a5fa, 1.2);
    directionalLight2.position.set(-5, -5, 5);
    scene.add(directionalLight2);

    const pointLight = new THREE.PointLight(0x2563eb, 2, 50);
    pointLight.position.set(0, 0, 2);
    scene.add(pointLight);

    // 1. Floating Particles System
    const particleCount = 120;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleSpeeds = [];

    for (let i = 0; i < particleCount; i++) {
      // Position particles in a large box around the screen
      particlePositions[i * 3] = (Math.random() - 0.5) * 25;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 25;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 10;
      
      // Floating speed values
      particleSpeeds.push({
        x: (Math.random() - 0.5) * 0.005,
        y: (Math.random() - 0.5) * 0.005 + 0.002, // Drift upwards slightly
        z: (Math.random() - 0.5) * 0.002
      });
    }

    particleGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(particlePositions, 3)
    );

    // Canvas circular particle texture helper
    const createParticleTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 16;
      canvas.height = 16;
      const ctx = canvas.getContext('2d');
      const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
      grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
      grad.addColorStop(0.3, 'rgba(96, 165, 250, 0.8)');
      grad.addColorStop(1, 'rgba(37, 99, 235, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 16, 16);
      return new THREE.CanvasTexture(canvas);
    };

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.15,
      map: createParticleTexture(),
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // 2. Floating 3D Geometric Shapes
    // Setup glassmorphism-like materials
    const glassMaterialBlue = new THREE.MeshPhysicalMaterial({
      color: 0x3b82f6,
      roughness: 0.1,
      metalness: 0.1,
      transmission: 0.7,
      ior: 1.5,
      thickness: 1.2,
      transparent: true,
      opacity: 0.55,
      side: THREE.DoubleSide
    });

    const glassMaterialWhite = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.2,
      metalness: 0.05,
      transmission: 0.85,
      ior: 1.3,
      thickness: 0.8,
      transparent: true,
      opacity: 0.45,
      side: THREE.DoubleSide
    });

    // Create 3 shapes: Torus, Sphere, Cone
    const shapes = [];

    // Torus
    const torusGeom = new THREE.TorusGeometry(1.2, 0.4, 16, 100);
    const torusMesh = new THREE.Mesh(torusGeom, glassMaterialBlue);
    torusMesh.position.set(-5, 3, -2);
    scene.add(torusMesh);
    shapes.push({ mesh: torusMesh, rotationSpeed: { x: 0.003, y: 0.005, z: 0.001 }, basePos: { x: -5, y: 3, z: -2 } });

    // Sphere
    const sphereGeom = new THREE.SphereGeometry(0.9, 32, 32);
    const sphereMesh = new THREE.Mesh(sphereGeom, glassMaterialWhite);
    sphereMesh.position.set(6, -2, -1);
    scene.add(sphereMesh);
    shapes.push({ mesh: sphereMesh, rotationSpeed: { x: 0.002, y: 0.003, z: 0.004 }, basePos: { x: 6, y: -2, z: -1 } });

    // Cone
    const coneGeom = new THREE.ConeGeometry(0.8, 1.6, 4);
    const coneMesh = new THREE.Mesh(coneGeom, glassMaterialBlue);
    coneMesh.position.set(-2, -4, 0);
    scene.add(coneMesh);
    shapes.push({ mesh: coneMesh, rotationSpeed: { x: 0.005, y: 0.002, z: 0.003 }, basePos: { x: -2, y: -4, z: 0 } });

    // Handle Interactivity: Mouse and Scroll
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    let scrollY = 0;
    let targetScrollY = 0;

    const handleMouseMove = (event) => {
      mouseX = (event.clientX - window.innerWidth / 2) / 100;
      mouseY = (event.clientY - window.innerHeight / 2) / 100;
    };

    const handleScroll = () => {
      targetScrollY = window.scrollY;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);

    // Handle Resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    // Animation Loop
    let clock = new THREE.Clock();
    let animationFrameId;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse follow
      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      camera.position.x = targetX * 0.5;
      camera.position.y = -targetY * 0.5;
      camera.lookAt(0, 0, 0);

      // Smooth scroll interpolation
      scrollY += (targetScrollY - scrollY) * 0.08;
      
      // Update particles
      const positions = particles.geometry.attributes.position.array;
      for (let i = 0; i < particleCount; i++) {
        // Update positions using individual speeds
        positions[i * 3 + 1] += particleSpeeds[i].y;
        positions[i * 3] += Math.sin(elapsedTime + i) * 0.002;

        // Reset if particles drift too far up
        if (positions[i * 3 + 1] > 12) {
          positions[i * 3 + 1] = -12;
          positions[i * 3] = (Math.random() - 0.5) * 25;
        }
      }
      particles.geometry.attributes.position.needsUpdate = true;

      // Update 3D shapes (rotation, parallax scroll, float bounce)
      shapes.forEach((item, index) => {
        // Rotate shape
        item.mesh.rotation.x += item.rotationSpeed.x;
        item.mesh.rotation.y += item.rotationSpeed.y;
        item.mesh.rotation.z += item.rotationSpeed.z;

        // Parallax effect based on scroll
        const scrollOffset = (scrollY * 0.012) * (index === 0 ? 0.6 : index === 1 ? -0.4 : 0.8);
        
        // Float oscillation
        const bounce = Math.sin(elapsedTime + index * 2) * 0.15;

        item.mesh.position.y = item.basePos.y + bounce - scrollOffset;
        item.mesh.position.x = item.basePos.x + Math.cos(elapsedTime * 0.5 + index) * 0.1;
      });

      // Shifting glow light
      pointLight.position.x = Math.sin(elapsedTime * 0.7) * 4;
      pointLight.position.y = Math.cos(elapsedTime * 0.5) * 4;

      renderer.render(scene, camera);
    };

    animate();

    // Clean up
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      
      // Dispose materials/geometries
      torusGeom.dispose();
      sphereGeom.dispose();
      coneGeom.dispose();
      glassMaterialBlue.dispose();
      glassMaterialWhite.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="canvas-bg-container">
      <canvas ref={canvasRef} />
    </div>
  );
};

export default ThreeBackground;
