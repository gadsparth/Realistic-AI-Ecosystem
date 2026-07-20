import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, Terminal } from 'lucide-react';
import MagneticButton from './MagneticButton';

export default function Hero() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const textRef = useRef(null);
  const [activated, setActivated] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Define main network nodes
    const getNodes = (w, h) => [
      { id: 'center', x: w / 2, y: h / 2, size: 10, targetSize: 18, color: '#38bdf8', pulse: 0, opacity: 0.2 },
      { id: 'topLeft', x: w * 0.22, y: h * 0.25, size: 6, targetSize: 12, color: '#818cf8', pulse: 0, opacity: 0.15 },
      { id: 'topRight', x: w * 0.78, y: h * 0.3, size: 6, targetSize: 12, color: '#c084fc', pulse: 0, opacity: 0.15 },
      { id: 'bottomLeft', x: w * 0.18, y: h * 0.72, size: 6, targetSize: 12, color: '#f472b6', pulse: 0, opacity: 0.15 },
      { id: 'bottomRight', x: w * 0.82, y: h * 0.75, size: 6, targetSize: 12, color: '#22d3ee', pulse: 0, opacity: 0.15 },
    ];

    let nodes = getNodes(width, height);

    // Define connection pathways between nodes
    const connections = [
      { from: 'center', to: 'topLeft' },
      { from: 'center', to: 'topRight' },
      { from: 'center', to: 'bottomLeft' },
      { from: 'center', to: 'bottomRight' },
      { from: 'topLeft', to: 'bottomLeft' },
      { from: 'topRight', to: 'bottomRight' }
    ];

    // Energy signal pulses
    let signals = [];

    // Tiny network particles
    const particles = [];
    for (let i = 0; i < 40; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        size: Math.random() * 1.5 + 0.5,
        color: '#ffffff'
      });
    }

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      nodes = getNodes(width, height);
    };
    window.addEventListener('resize', handleResize);

    let progress = 0;
    
    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const scrolled = -rect.top;
      const totalScroll = container.offsetHeight - window.innerHeight;
      const rawProgress = Math.max(0, Math.min(1, scrolled / totalScroll));
      
      progress = rawProgress;
      setScrollProgress(rawProgress);
      setActivated(rawProgress >= 0.75);
    };

    window.addEventListener('scroll', handleScroll);

    let frameId;
    let time = 0;

    const render = () => {
      time += 0.02;
      ctx.clearRect(0, 0, width, height);

      // Camera dynamic scale/zoom based on scroll
      const cameraScale = 0.95 + progress * 0.1;
      const cameraX = (width - width * cameraScale) / 2;
      const cameraY = (height - height * cameraScale) / 2;

      ctx.save();
      ctx.translate(cameraX, cameraY);
      ctx.scale(cameraScale, cameraScale);

      // 1. Draw connections
      connections.forEach((conn) => {
        const node1 = nodes.find(n => n.id === conn.from);
        const node2 = nodes.find(n => n.id === conn.to);
        if (!node1 || !node2) return;

        // Draw connections based on progress
        const dx = node2.x - node1.x;
        const dy = node2.y - node1.y;
        
        ctx.lineWidth = 1.5;
        
        if (progress < 0.75) {
          // Broken states: draw incomplete ends with an empty gap
          const breakRatio = 0.28 + progress * 0.3; // expands as we scroll
          
          // First segment
          ctx.beginPath();
          ctx.moveTo(node1.x, node1.y);
          ctx.lineTo(node1.x + dx * breakRatio, node1.y + dy * breakRatio);
          ctx.strokeStyle = node1.color;
          ctx.globalAlpha = 0.15 + progress * 0.2;
          ctx.stroke();

          // Second segment
          ctx.beginPath();
          ctx.moveTo(node2.x, node2.y);
          ctx.lineTo(node2.x - dx * breakRatio, node2.y - dy * breakRatio);
          ctx.strokeStyle = node2.color;
          ctx.globalAlpha = 0.15 + progress * 0.2;
          ctx.stroke();
        } else {
          // Repaired full connection state
          ctx.beginPath();
          ctx.moveTo(node1.x, node1.y);
          ctx.lineTo(node2.x, node2.y);
          ctx.strokeStyle = `url(#grad-${conn.from}-${conn.to})`;
          
          // Gradient creation dynamically
          const grad = ctx.createLinearGradient(node1.x, node1.y, node2.x, node2.y);
          grad.addColorStop(0, node1.color);
          grad.addColorStop(1, node2.color);
          
          ctx.strokeStyle = grad;
          ctx.globalAlpha = 0.65;
          ctx.stroke();

          // Spawn signal pulse occasionally when repaired
          if (Math.random() < 0.015 && signals.length < 8) {
            signals.push({
              from: node1,
              to: node2,
              p: 0,
              speed: 0.008 + Math.random() * 0.01
            });
          }
        }
      });

      // 2. Animate and draw active signal pulses
      signals.forEach((sig, index) => {
        sig.p += sig.speed;
        if (sig.p >= 1) {
          signals.splice(index, 1);
          return;
        }

        const x = sig.from.x + (sig.to.x - sig.from.x) * sig.p;
        const y = sig.from.y + (sig.to.y - sig.from.y) * sig.p;

        ctx.save();
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#38bdf8';
        ctx.shadowBlur = 12;
        ctx.shadowColor = '#0ea5e9';
        ctx.fill();
        ctx.restore();
      });

      // 3. Draw Nodes
      nodes.forEach((n) => {
        const activeRatio = progress;
        const currentSize = n.size + (n.targetSize - n.size) * activeRatio;
        const pulse = Math.sin(time * 3 + n.size) * (2 + activeRatio * 4);
        
        ctx.save();
        ctx.beginPath();
        ctx.arc(n.x, n.y, currentSize + pulse * 0.3, 0, Math.PI * 2);
        
        // Node Glow styling
        const alpha = 0.2 + activeRatio * 0.65;
        ctx.fillStyle = n.color;
        ctx.globalAlpha = alpha;
        ctx.shadowBlur = 10 + activeRatio * 15;
        ctx.shadowColor = n.color;
        ctx.fill();
        
        // Inner core
        ctx.beginPath();
        ctx.arc(n.x, n.y, currentSize * 0.4, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.globalAlpha = 0.3 + activeRatio * 0.7;
        ctx.fill();
        ctx.restore();
      });

      // 4. Draw Floating Particles (collision/movement checks)
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        // Bounce back from outer bounds
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // If network is broken, particles cannot pass through middle zones
        if (progress < 0.75) {
          const midX = width / 2;
          const midY = height / 2;
          const distToMid = Math.hypot(p.x - midX, p.y - midY);
          
          // Collision boundary: bounce particles away from central pipelines if not active
          if (distToMid < 180) {
            const dx = p.x - midX;
            const dy = p.y - midY;
            p.vx = (dx / distToMid) * 0.7;
            p.vy = (dy / distToMid) * 0.7;
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.2 + progress * 0.4;
        ctx.fill();
      });

      ctx.restore();
      frameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [scrollProgress]);

  // Animate copy entrance when active
  useEffect(() => {
    if (activated) {
      gsap.to(textRef.current, {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power4.out"
      });
    } else {
      gsap.to(textRef.current, {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: "power2.in"
      });
    }
  }, [activated]);

  const scrollToNext = () => {
    const el = document.getElementById('services');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div id="hero" ref={containerRef} className="relative h-[220vh] w-full bg-[#030303]">
      {/* Sticky viewport content */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-center items-center">
        
        {/* Network Canvas */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none" />

        {/* Ambient Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#030303] z-1 pointer-events-none" />

        {/* Cinematic Content overlay */}
        <div 
          ref={textRef} 
          style={{ opacity: 0, transform: 'translateY(40px)' }}
          className="relative z-10 text-center max-w-4xl px-6 flex flex-col items-center select-none"
        >
          {/* Tagline */}
          <div className="mb-6 flex items-center gap-2 px-3 py-1.5 rounded-full border border-indigo-500/20 bg-indigo-500/5 text-indigo-400 font-mono text-xs tracking-wider uppercase">
            <Terminal className="w-3.5 h-3.5 animate-pulse" />
            <span>Autonomous Intelligence Engine Connected</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-heading font-extrabold tracking-tight text-white mb-6 leading-[1.1] max-w-3xl">
            Building Intelligent Systems That{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent filter drop-shadow-[0_0_15px_rgba(99,102,241,0.2)]">
              Think, Automate & Scale
            </span>
          </h1>

          {/* Supporting Text */}
          <p className="text-slate-400 text-base md:text-xl font-light mb-10 max-w-2xl leading-relaxed">
            We engineer premium agentic workflows, self-assembling interfaces, and next-generation automated architectures to scale business operations autonomously.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center gap-5 justify-center">
            <MagneticButton
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 rounded-full bg-white text-black font-semibold text-sm hover:bg-slate-100 shadow-[0_4px_24px_rgba(255,255,255,0.25)] flex items-center gap-2 cursor-pointer transition-transform"
            >
              <span>Start Your AI Journey</span>
              <ArrowRight className="w-4 h-4 text-black" />
            </MagneticButton>

            <MagneticButton
              onClick={scrollToNext}
              className="px-8 py-4 rounded-full border border-white/10 hover:border-white/20 bg-white/5 text-white font-semibold text-sm backdrop-blur-md flex items-center gap-2 cursor-pointer transition-colors"
            >
              <span>View Our Work</span>
            </MagneticButton>
          </div>
        </div>

        {/* Scroll cue indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500 text-xs font-mono tracking-widest uppercase transition-opacity duration-300">
          <span className="animate-bounce">↓</span>
          <span>{activated ? "Discover System" : "Scroll to Repair & Boot"}</span>
          <div className="w-[120px] h-[3px] bg-slate-900 rounded-full overflow-hidden mt-1">
            <div 
              className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 transition-all duration-100 ease-out" 
              style={{ width: `${scrollProgress * 100}%` }}
            />
          </div>
        </div>

      </div>
    </div>
  );
}
