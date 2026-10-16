'use client';

import { useEffect, useRef } from 'react';

interface Point {
  x: number;
  y: number;
}

interface Connection {
  from: Point;
  to: Point;
  distance: number;
  animationDelay: number;
}

interface SimpleParticlesProps {
  className?: string;
  showLines?: boolean;
}

export function SimpleParticles({ className = '', showLines = false }: SimpleParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);
  const particlesRef = useRef<Point[]>([]);
  const connectionsRef = useRef<Connection[]>([]);
  const animationStartTimeRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      
      canvas.style.width = rect.width + 'px';
      canvas.style.height = rect.height + 'px';
      
      ctx.scale(dpr, dpr);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const particles: Particle[] = [];

    // Particle class
    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      opacity: number;
      color: string;

      constructor() {
        const canvasWidth = canvas?.style.width ? parseInt(canvas.style.width) : (canvas?.width || 800);
        const canvasHeight = canvas?.style.height ? parseInt(canvas.style.height) : (canvas?.height || 600);
        
        this.x = Math.random() * canvasWidth;
        this.y = Math.random() * canvasHeight;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.size = Math.random() * 3 + 1;
        this.opacity = Math.random() * 0.5 + 0.3;
        
        const colors = ['#0A6ED6', '#0C86D9', '#4CC8E8']; // brand-600, brand-500, brand-300
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce off edges
        const canvasWidth = canvas?.style.width ? parseInt(canvas.style.width) : (canvas?.width || 800);
        const canvasHeight = canvas?.style.height ? parseInt(canvas.style.height) : (canvas?.height || 600);
        
        if (this.x < 0 || this.x > canvasWidth) {
          this.vx = -this.vx;
        }
        if (this.y < 0 || this.y > canvasHeight) {
          this.vy = -this.vy;
        }

        // Keep within bounds
        this.x = Math.max(0, Math.min(canvasWidth, this.x));
        this.y = Math.max(0, Math.min(canvasHeight, this.y));
      }

      draw() {
        if (!ctx) return;
        
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // Initialize particles - reduce count on mobile for performance
    const particleCount = window.innerWidth < 768 ? 50 : 100;
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    particlesRef.current = particles;

    // Generate static connections between nearby particles
    function generateConnections() {
      const connections: Connection[] = [];
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 200) {
            connections.push({
              from: particles[i],
              to: particles[j],
              distance: distance,
              animationDelay: Math.random() * 2000 // Random delay up to 2 seconds
            });
          }
        }
      }
      return connections;
    }

    // Draw animated connections
    function drawConnections(currentTime: number) {
      if (!ctx || !showLines) {
        connectionsRef.current = [];
        return;
      }
      
      // Generate connections if not already done or if showLines just became true
      if (connectionsRef.current.length === 0) {
        connectionsRef.current = generateConnections();
        animationStartTimeRef.current = currentTime;
      }

      ctx.strokeStyle = '#10B6E0'; // brand-400 connection lines
      ctx.lineWidth = 1;
      
      const timeSinceStart = currentTime - animationStartTimeRef.current;
      
      connectionsRef.current.forEach((connection) => {
        const animationStart = connection.animationDelay;
        const animationDuration = 1000; // 1 second to draw each line
        
        if (timeSinceStart >= animationStart) {
          const animationProgress = Math.min((timeSinceStart - animationStart) / animationDuration, 1);
          
          // Calculate line progress
          const dx = connection.to.x - connection.from.x;
          const dy = connection.to.y - connection.from.y;
          const currentEndX = connection.from.x + (dx * animationProgress);
          const currentEndY = connection.from.y + (dy * animationProgress);
          
          const opacity = (1 - (connection.distance / 200)) * 0.3 * animationProgress; // Fade in based on distance and progress
          ctx.save();
          ctx.globalAlpha = opacity;
          ctx.beginPath();
          ctx.moveTo(connection.from.x, connection.from.y);
          ctx.lineTo(currentEndX, currentEndY);
          ctx.stroke();
          ctx.restore();
        }
      });
    }

    // Animation loop
    function animate(currentTime: number) {
      if (!ctx) return;

      // Clear canvas
      if (canvas) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }

      // Update and draw particles
      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });

      // Draw connections with animation
      drawConnections(currentTime);

      animationRef.current = requestAnimationFrame(animate);
    }

    animate(performance.now());

    // Mouse interaction
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      particles.forEach(particle => {
        const dx = mouseX - particle.x;
        const dy = mouseY - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 100) {
          const force = (100 - distance) / 100;
          particle.vx += (particle.x - mouseX) * force * 0.01;
          particle.vy += (particle.y - mouseY) * force * 0.01;
        }
      });
    };

    canvas.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      canvas.removeEventListener('mousemove', handleMouseMove);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [showLines]);

  return (
    <canvas 
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full ${className}`}
      style={{ background: 'transparent' }}
    />
  );
}