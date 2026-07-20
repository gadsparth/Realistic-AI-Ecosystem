import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { BrainCircuit, Check } from 'lucide-react';

export default function AgenticAI() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [insights, setInsights] = useState([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight * 0.85);

    let animationFrameId;
    let time = 0;

    // Generate random floating particles
    const particleCount = 45;
    const particles = [];
    
    // Generate target coordinates for the "Organized Neural Net" grid
    const layers = [4, 6, 8, 6, 4]; // Nodes per layer
    const layerCount = layers.length;
    const layerSpacing = width * 0.65 / (layerCount - 1);
    const startX = width * 0.18;

    const organizedPositions = [];
    layers.forEach((nodeCount, layerIdx) => {
      const x = startX + layerIdx * layerSpacing;
      const verticalSpacing = height * 0.55 / (nodeCount - 1);
      const startY = height * 0.225;

      for (let i = 0; i < nodeCount; i++) {
        const y = startY + i * verticalSpacing;
        organizedPositions.push({ x, y, layer: layerIdx });
      }
    });

    // Make sure we have enough particles to match the organized positions
    for (let i = 0; i < particleCount; i++) {
      const targetPos = organizedPositions[i % organizedPositions.length];
      
      particles.push({
        // Random starting positions
        rx: Math.random() * width,
        ry: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        
        // Organized grid target coordinates
        tx: targetPos.x + (Math.random() - 0.5) * 15, // slight organic jitter
        ty: targetPos.y + (Math.random() - 0.5) * 15,
        layer: targetPos.layer,
        
        // Render variables
        size: Math.random() * 2 + 1.5,
        pulseSpeed: 0.05 + Math.random() * 0.05,
        glowIntensity: 0,
        label: ['PARSE', 'REASON', 'EXECUTE', 'QUERY', 'DECIDE', 'OPTIMIZE', 'LEARN'][Math.floor(Math.random() * 7)]
      });
    }

    // Active impulses
    let impulses = [];

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight * 0.85;
    };
    window.addEventListener('resize', handleResize);

    // Scroll progress trigger mapping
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
    };
    window.addEventListener('scroll', handleScroll);

    // Handle interactive impulses on click
    const handleCanvasClick = (e) => {
      const rect = canvas.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;

      // Find closest node
      let closestNode = null;
      let minDist = Infinity;
      particles.forEach((p) => {
        // Current position based on scroll interpolation
        const currentX = p.rx * (1 - progress) + p.tx * progress;
        const currentY = p.ry * (1 - progress) + p.ty * progress;
        const d = Math.hypot(clickX - currentX, clickY - currentY);
        if (d < minDist) {
          minDist = d;
          closestNode = p;
        }
      });

      if (closestNode && minDist < 150) {
        // Spawn cascading energy pulse starting from the clicked node
        closestNode.glowIntensity = 1.8;
        
        // Add text log
        setInsights(prev => [
          { 
            time: new Date().toLocaleTimeString(), 
            action: `synapse_trigger_${closestNode.label.toLowerCase()}`, 
            status: 'RESOLVED' 
          },
          ...prev.slice(0, 4)
        ]);

        // Propagate signals to next layers
        particles.forEach((target) => {
          if (target.layer === closestNode.layer + 1) {
            impulses.push({
              sx: closestNode.rx * (1 - progress) + closestNode.tx * progress,
              sy: closestNode.ry * (1 - progress) + closestNode.ty * progress,
              tx: target.rx * (1 - progress) + target.tx * progress,
              ty: target.ry * (1 - progress) + target.ty * progress,
              targetNode: target,
              pct: 0,
              speed: 0.02 + Math.random() * 0.015
            });
          }
        });
      }
    };
    canvas.addEventListener('click', handleCanvasClick);

    const render = () => {
      time += 0.02;
      ctx.clearRect(0, 0, width, height);

      // 1. Draw Connection Links
      ctx.lineWidth = 1;
      
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        const x1 = p1.rx * (1 - progress) + p1.tx * progress;
        const y1 = p1.ry * (1 - progress) + p1.ty * progress;

        // In disorganized state, connect closest nodes
        // In organized state, connect only adjacent layers (neural network synapses)
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const x2 = p2.rx * (1 - progress) + p2.tx * progress;
          const y2 = p2.ry * (1 - progress) + p2.ty * progress;

          const dist = Math.hypot(x2 - x1, y2 - y1);
          let drawConnection = false;
          let opacity = 0;

          if (progress < 0.4) {
            // Broken floating state connections
            if (dist < 90) {
              drawConnection = true;
              opacity = (90 - dist) / 90 * 0.15;
            }
          } else {
            // Organized network synapse lines
            if (p2.layer === p1.layer + 1 && dist < width * 0.22) {
              drawConnection = true;
              opacity = 0.05 + progress * 0.18;
            }
          }

          if (drawConnection) {
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.strokeStyle = `rgba(129, 140, 248, ${opacity})`;
            ctx.stroke();
          }
        }
      }

      // 2. Animate Impulses
      impulses.forEach((imp, idx) => {
        imp.pct += imp.speed;
        if (imp.pct >= 1) {
          // Glow destination node and delete impulse
          imp.targetNode.glowIntensity = 1.2;
          impulses.splice(idx, 1);
          return;
        }

        const cx = imp.sx + (imp.tx - imp.sx) * imp.pct;
        const cy = imp.sy + (imp.ty - imp.sy) * imp.pct;

        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = '#67e8f9';
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#06b6d4';
        ctx.fill();
        ctx.restore();
      });

      // 3. Draw Nodes
      particles.forEach((p) => {
        // Floating drift logic for state A
        p.rx += p.vx;
        p.ry += p.vy;

        // Screen wraps for free drift
        if (p.rx < 0) p.rx = width;
        if (p.rx > width) p.rx = 0;
        if (p.ry < 0) p.ry = height;
        if (p.ry > height) p.ry = 0;

        // Calculate actual position interpolated based on scroll
        const cx = p.rx * (1 - progress) + p.tx * progress;
        const cy = p.ry * (1 - progress) + p.ty * progress;

        // Decay glow back down to zero
        if (p.glowIntensity > 0) {
          p.glowIntensity -= 0.02;
        }

        const pulse = Math.sin(time * 2 + p.size) * 1.5;
        const size = p.size + pulse;

        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, size + p.glowIntensity * 5, 0, Math.PI * 2);
        
        const alpha = 0.2 + progress * 0.5 + p.glowIntensity * 0.4;
        ctx.fillStyle = progress > 0.65 ? '#818cf8' : '#38bdf8';
        ctx.globalAlpha = alpha;
        ctx.shadowBlur = p.glowIntensity > 0 ? 15 : 6;
        ctx.shadowColor = '#0ea5e9';
        ctx.fill();

        // Node core
        ctx.beginPath();
        ctx.arc(cx, cy, size * 0.4, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.globalAlpha = 0.8;
        ctx.fill();

        // If organized network is complete, render labels on click or high glow
        if (progress > 0.75 && p.glowIntensity > 0.4) {
          ctx.font = '8px monospace';
          ctx.fillStyle = '#67e8f9';
          ctx.globalAlpha = p.glowIntensity;
          ctx.fillText(p.label, cx - 18, cy - 10);
        }

        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      if (canvas) {
        canvas.removeEventListener('click', handleCanvasClick);
      }
    };
  }, [scrollProgress]);

  return (
    <div id="agentic" ref={containerRef} className="relative h-[160vh] w-full bg-[#030303]">
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center items-center overflow-hidden">
        
        {/* Absolute header and information console */}
        <div className="absolute top-24 left-6 md:left-12 max-w-xl z-10 pointer-events-none">
          <div className="flex items-center gap-2 mb-3">
            <BrainCircuit className="w-5 h-5 text-indigo-400 animate-pulse" />
            <span className="text-xs font-mono tracking-widest text-indigo-400 uppercase">System Visualizer // Agentic AI</span>
          </div>
          <h3 className="text-3xl md:text-5xl font-heading font-extrabold text-white mb-4 leading-tight">
            Visualizing AI{' '}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Thought Pathways
            </span>
          </h3>
          <p className="text-slate-400 text-sm md:text-base font-light leading-relaxed">
            {scrollProgress < 0.6 
              ? "Scroll down to align neural circuits and synthesize the network." 
              : "Synaptic connections complete. Click on nodes to propagate cognitive query impulses."
            }
          </p>
        </div>

        {/* Neural Network interactive canvas */}
        <canvas ref={canvasRef} className="block w-full h-[85vh] cursor-crosshair relative z-2" />

        {/* Real-time system console logs */}
        <div className="absolute bottom-12 right-6 md:right-12 w-72 md:w-80 rounded-2xl border border-white/5 bg-[#09090b]/80 backdrop-blur-xl p-5 z-10 font-mono text-[10px] text-slate-400 shadow-2xl">
          <div className="flex justify-between border-b border-white/5 pb-2 mb-3 items-center">
            <span className="text-indigo-400 font-bold uppercase tracking-wider">Network Log Terminal</span>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <div className="flex flex-col gap-2 h-28 overflow-y-auto">
            {insights.length === 0 ? (
              <span className="text-slate-600 italic">SYSTEM IDLE: Click on network nodes to run processes...</span>
            ) : (
              insights.map((log, idx) => (
                <div key={idx} className="flex justify-between items-start">
                  <span className="text-slate-500 font-semibold">{log.time}</span>
                  <span className="text-cyan-400 font-semibold max-w-[140px] truncate">{log.action}</span>
                  <span className="text-emerald-500 bg-emerald-500/10 px-1 rounded-sm border border-emerald-500/20">{log.status}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
