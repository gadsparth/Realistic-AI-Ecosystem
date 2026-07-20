import { useState } from 'react';
import { ArrowUpRight, BarChart, HardDrive, Cpu, Terminal } from 'lucide-react';
import TiltCard from './TiltCard';
import MagneticButton from './MagneticButton';

export default function Portfolio() {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const projects = [
    {
      title: 'Aether Analytics',
      url: 'https://aether.agency/analytics',
      stack: ['Next.js', 'FastAPI', 'PyTorch'],
      services: ['Agentic Pipelines', 'Compute Optimization'],
      results: '+380% Operational Efficiency',
      icon: BarChart,
      color: 'from-blue-600/30 to-indigo-600/30',
      gradient: 'from-blue-400 to-indigo-400'
    },
    {
      title: 'Quant Ledger',
      url: 'https://aether.agency/quant',
      stack: ['Rust', 'WebSockets', 'Spanner'],
      services: ['Algorithmic Database', 'Data Pipelines'],
      results: '2.4ms Core Latency Achieved',
      icon: HardDrive,
      color: 'from-purple-600/30 to-indigo-600/30',
      gradient: 'from-purple-400 to-indigo-400'
    },
    {
      title: 'Nexus CRM System',
      url: 'https://aether.agency/nexus',
      stack: ['React Native', 'GPT-4o API', 'n8n'],
      services: ['Decision Automations', 'Cognitive Agents'],
      results: '82% Sales Conversion Boost',
      icon: Cpu,
      color: 'from-pink-600/30 to-rose-600/30',
      gradient: 'from-pink-400 to-rose-400'
    }
  ];

  return (
    <section id="portfolio" className="relative min-h-screen py-24 px-6 max-w-7xl mx-auto flex flex-col justify-center">
      
      {/* Title */}
      <div className="text-center md:text-left mb-16 max-w-2xl">
        <h2 className="text-sm font-mono tracking-widest text-indigo-400 uppercase mb-4">Case Log</h2>
        <h3 className="text-3xl md:text-5xl font-heading font-extrabold text-white leading-tight">
          Systems We Have{' '}
          <span className="bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
            Deployed to Production
          </span>
        </h3>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {projects.map((project, idx) => {
          const ProjectIcon = project.icon;
          const isHovered = hoveredIdx === idx;

          return (
            <TiltCard
              key={idx}
              intensity={10}
              className="relative group cursor-default h-[460px] rounded-3xl"
            >
              {/* Outer Glow Wrapper */}
              <div 
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="relative w-full h-full rounded-[24px] border border-white/5 bg-[#09090b]/80 backdrop-blur-xl transition-all duration-300 overflow-hidden flex flex-col justify-between shadow-2xl"
                style={{
                  boxShadow: isHovered 
                    ? `0 25px 50px -12px rgba(129, 140, 248, 0.15), inset 0 1px 1px rgba(255,255,255,0.08)` 
                    : 'inset 0 1px 1px rgba(255,255,255,0.03)'
                }}
              >
                {/* Spotlight Cursor Glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle 200px at var(--mx, 50%) var(--my, 50%), rgba(129,140,248,0.1), transparent)`
                  }}
                />

                {/* Mock Browser Title Bar */}
                <div className="px-4 py-3 border-b border-white/5 bg-black/30 flex items-center justify-between">
                  <div className="flex gap-1.5 items-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-rose-500/40" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500/40" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/40" />
                  </div>
                  <span className="text-[9px] font-mono text-slate-500 truncate max-w-[130px]">
                    {project.url}
                  </span>
                  <div className="w-4 h-4 rounded-full flex items-center justify-center bg-white/5">
                    <Terminal className="w-2.5 h-2.5 text-indigo-400" />
                  </div>
                </div>

                {/* Main Viewport Mock Content */}
                <div className="flex-1 p-6 relative flex flex-col justify-center items-center overflow-hidden">
                  
                  {/* Decorative glowing network graphic inside browser */}
                  <div className={`w-32 h-32 rounded-full bg-gradient-to-tr ${project.color} filter blur-xl opacity-30 absolute pointer-events-none transition-transform duration-700 ${isHovered ? 'scale-125' : 'scale-100'}`} />

                  <div className="relative z-10 flex flex-col items-center text-center">
                    <div className={`p-4 rounded-2xl bg-white/[0.02] border border-white/5 mb-4 transition-transform duration-500 ${isHovered ? 'scale-110 rotate-3' : ''}`}>
                      <ProjectIcon className="w-8 h-8 text-indigo-400" />
                    </div>
                    <h4 className="text-xl font-heading font-extrabold text-white mb-2">{project.title}</h4>
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 border border-emerald-500/20 rounded-md">
                      {project.results}
                    </span>
                  </div>

                </div>

                {/* Hover Slider Sheet: Slides up from bottom of card */}
                <div 
                  className="absolute bottom-0 left-0 right-0 border-t border-indigo-500/20 bg-black/95 backdrop-blur-md p-6 flex flex-col justify-between transition-transform duration-300 z-20"
                  style={{
                    transform: isHovered ? 'translateY(0)' : 'translateY(100%)',
                    height: '240px'
                  }}
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-mono text-slate-500 uppercase font-bold tracking-wider">Parameters</span>
                      <ArrowUpRight className="w-4 h-4 text-indigo-400 animate-pulse" />
                    </div>

                    {/* Services */}
                    <div className="flex flex-col gap-1.5">
                      <span className="text-[10px] text-slate-400 font-bold uppercase font-heading">Solutions Provided</span>
                      <div className="flex flex-wrap gap-1.5">
                        {project.services.map((srv, sIdx) => (
                          <span key={sIdx} className="text-[9px] bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 font-semibold px-2 py-0.5 rounded-full">
                            {srv}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Tech Stack */}
                    <div className="flex flex-col gap-1.5 mt-2">
                      <span className="text-[10px] text-slate-400 font-bold uppercase font-heading">Tech Stack</span>
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tck, tIdx) => (
                          <span key={tIdx} className="text-[9px] bg-white/5 border border-white/5 text-slate-300 px-2 py-0.5 rounded-md">
                            {tck}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* CTA button inside sheet */}
                  <div className="border-t border-white/5 pt-4">
                    <MagneticButton 
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-semibold text-xs flex items-center justify-center gap-1.5"
                    >
                      <span>Explore System</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </MagneticButton>
                  </div>
                </div>

              </div>
            </TiltCard>
          );
        })}
      </div>

    </section>
  );
}
