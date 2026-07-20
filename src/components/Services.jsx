import { useState } from 'react';
import { Cpu, Zap, Compass, Layers, Code, Smartphone } from 'lucide-react';
import TiltCard from './TiltCard';

export default function Services() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const servicesData = [
    {
      title: 'Agentic AI',
      description: 'Engineering self-directed AI agents that construct plans, execute workflows, and optimize operations autonomously.',
      icon: Cpu,
      color: 'from-blue-500 to-indigo-500',
      glowColor: 'rgba(59, 130, 246, 0.15)',
      tech: ['LLM Chains', 'VectorDBs', 'Auto-GPT Systems'],
      animation: 'nodes'
    },
    {
      title: 'AI Automations',
      description: 'Streamlining business pipelines by connecting enterprise tools with cognitive automation engines.',
      icon: Zap,
      color: 'from-purple-500 to-indigo-500',
      glowColor: 'rgba(168, 85, 247, 0.15)',
      tech: ['n8n / Make', 'Langflow', 'API Orchestration'],
      animation: 'pulse'
    },
    {
      title: 'AI Consulting',
      description: 'Formulating robust enterprise AI integration roadmaps, data governance schemes, and scalability audits.',
      icon: Compass,
      color: 'from-indigo-500 to-cyan-500',
      glowColor: 'rgba(99, 102, 241, 0.15)',
      tech: ['Feasibility Audits', 'Data Governance', 'ROI Modeling'],
      animation: 'sweep'
    },
    {
      title: 'Website Design',
      description: 'Crafting luxury, award-winning user interfaces characterized by deep layers, cinematic depth, and micro-motion.',
      icon: Layers,
      color: 'from-pink-500 to-rose-500',
      glowColor: 'rgba(236, 72, 153, 0.15)',
      tech: ['Figma Mastery', '3D Prototyping', 'Cinematic UI/UX'],
      animation: 'layers'
    },
    {
      title: 'Website Development',
      description: 'Developing high-performance, responsive codebases built for smooth interactions and fluid layouts.',
      icon: Code,
      color: 'from-cyan-500 to-blue-500',
      glowColor: 'rgba(6, 182, 212, 0.15)',
      tech: ['React / Next.js', 'Tailwind / CSS4', 'GSAP Animation'],
      animation: 'code'
    },
    {
      title: 'Mobile App Development',
      description: 'Building premium, high-speed applications with native-grade interfaces and interactive layouts.',
      icon: Smartphone,
      color: 'from-emerald-500 to-cyan-500',
      glowColor: 'rgba(16, 185, 129, 0.15)',
      tech: ['React Native', 'Swift / Kotlin', 'Gesture Architectures'],
      animation: 'slide'
    }
  ];

  return (
    <section id="services" className="relative min-h-screen py-24 px-6 max-w-7xl mx-auto flex flex-col justify-center">
      {/* Title Header */}
      <div className="text-center md:text-left mb-16 max-w-2xl">
        <h2 className="text-sm font-mono tracking-widest text-indigo-400 uppercase mb-4">Core Ecosystem</h2>
        <h3 className="text-3xl md:text-5xl font-heading font-extrabold text-white leading-tight">
          Supercharging Businesses with{' '}
          <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Cognitive Capabilities
          </span>
        </h3>
      </div>

      {/* Grid of Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {servicesData.map((service, index) => {
          const Icon = service.icon;
          const isHovered = hoveredIndex === index;

          return (
            <TiltCard
              key={index}
              intensity={12}
              className="relative group cursor-default"
            >
              {/* Main Card Shell */}
              <div 
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="relative h-full rounded-[24px] border border-white/5 bg-[#09090b]/80 backdrop-blur-xl p-8 transition-colors duration-300 hover:border-indigo-500/20 overflow-hidden flex flex-col justify-between"
                style={{
                  boxShadow: isHovered 
                    ? `0 20px 40px -15px ${service.glowColor}, inset 0 1px 1px rgba(255,255,255,0.1)` 
                    : 'inset 0 1px 1px rgba(255,255,255,0.05)'
                }}
              >
                {/* Dynamic Spotlight Glow effect */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle 180px at var(--mx, 50%) var(--my, 50%), ${service.glowColor}, transparent)`
                  }}
                />

                {/* Card Header & Icon */}
                <div>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${service.color} p-0.5 mb-6 flex items-center justify-center shadow-md relative`}>
                    {/* Glowing effect under icon */}
                    <div className={`absolute inset-0 rounded-xl bg-gradient-to-tr ${service.color} opacity-40 blur-md pointer-events-none`} />
                    <Icon className="w-5 h-5 text-white relative z-10" />
                  </div>

                  {/* Title */}
                  <h4 className="text-xl font-heading font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors duration-300">
                    {service.title}
                  </h4>

                  {/* Description */}
                  <p className="text-slate-400 text-sm leading-relaxed mb-6 font-light">
                    {service.description}
                  </p>
                </div>

                {/* Footer details (micro interactive icons/pills) */}
                <div>
                  {/* Dynamic interactive mini visualization */}
                  <div className="h-8 mb-6 flex items-center overflow-hidden border-t border-white/5 pt-4">
                    {service.animation === 'nodes' && (
                      <div className="flex gap-2.5 items-center">
                        <span className={`w-1.5 h-1.5 rounded-full bg-blue-400 ${isHovered ? 'animate-ping' : ''}`} />
                        <span className="w-8 h-[2px] bg-blue-500/20 relative overflow-hidden">
                          <span className={`absolute inset-0 bg-blue-400 ${isHovered ? 'animate-[shimmer_1.2s_infinite]' : ''}`} />
                        </span>
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                      </div>
                    )}

                    {service.animation === 'pulse' && (
                      <div className="flex gap-1.5 items-end h-4">
                        {[1, 2, 3, 4].map((bar) => (
                          <div 
                            key={bar} 
                            className="w-1 bg-purple-500 rounded-t"
                            style={{ 
                              height: isHovered ? `${Math.random() * 100}%` : '40%',
                              transition: 'height 0.3s ease',
                              animation: isHovered ? `pulse 0.7s ease infinite alternate ${bar * 0.1}s` : 'none'
                            }}
                          />
                        ))}
                      </div>
                    )}

                    {service.animation === 'sweep' && (
                      <div className={`w-5 h-5 rounded-full border border-indigo-500/30 relative flex items-center justify-center ${isHovered ? 'animate-spin' : ''}`}>
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 absolute top-0" />
                      </div>
                    )}

                    {service.animation === 'layers' && (
                      <div className="flex flex-col gap-1 w-8">
                        <div className={`h-[2px] bg-pink-500 transition-all ${isHovered ? 'w-full' : 'w-2/3'}`} />
                        <div className={`h-[2px] bg-rose-400 transition-all ${isHovered ? 'w-2/3' : 'w-full'}`} />
                      </div>
                    )}

                    {service.animation === 'code' && (
                      <span className="font-mono text-[10px] text-cyan-400/70">
                        {isHovered ? '<compILING_SYSTEM_UI... />' : '<system_init />'}
                      </span>
                    )}

                    {service.animation === 'slide' && (
                      <div className="w-7 h-4 border border-emerald-500/30 rounded relative overflow-hidden">
                        <div className={`w-3 h-full bg-emerald-500/20 absolute top-0 left-0 transition-all duration-300 ${isHovered ? 'translate-x-4' : 'translate-x-0'}`} />
                      </div>
                    )}
                  </div>

                  {/* Tech stack tags */}
                  <div className="flex flex-wrap gap-2">
                    {service.tech.map((tag, tagIdx) => (
                      <span 
                        key={tagIdx} 
                        className="text-[10px] font-mono tracking-wider font-semibold text-slate-500 bg-white/[0.02] border border-white/5 py-1 px-2 rounded-md hover:text-white transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </TiltCard>
          );
        })}
      </div>
      
      {/* Custom Keyframe animation additions */}
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes pulse {
          0% { height: 15%; }
          100% { height: 100%; }
        }
      `}</style>
    </section>
  );
}
