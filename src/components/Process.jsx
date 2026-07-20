import { useEffect, useRef, useState } from 'react';
import { Compass, Layout, Cpu, Activity, Send, Target } from 'lucide-react';

export default function Process() {
  const containerRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    { num: '01', title: 'Discovery & Audit', desc: 'Analyzing current infrastructure bottlenecks and cognitive flow opportunities.', icon: Target },
    { num: '02', title: 'Strategy Architecture', desc: 'Drafting structured system blueprints, dataset layouts, and integration grids.', icon: Compass },
    { num: '03', title: 'Interface Design', desc: 'Crafting luxury, glassmorphic layout mockups with integrated micro-motions.', icon: Layout },
    { num: '04', title: 'Fullstack Dev', desc: 'Developing clean React, Next.js, and GSAP solutions powered by hardware acceleration.', icon: Cpu },
    { num: '05', title: 'AI Orchestration', desc: 'Injecting agentic networks, cognitive LLM nodes, and custom vector databases.', icon: Cpu },
    { num: '06', title: 'System Validation', desc: 'Stress testing latency loops, webhook integrity, and security endpoints.', icon: Activity },
    { num: '07', title: 'Launch & Handoff', desc: 'Connecting endpoints to prod environments, executing final handshakes.', icon: Send }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const scrolled = -rect.top;
      const totalScroll = container.offsetHeight - window.innerHeight;
      const progress = Math.max(0, Math.min(1, scrolled / totalScroll));

      // Map progress to steps indices
      const index = Math.floor(progress * steps.length);
      setActiveStep(Math.max(0, Math.min(steps.length - 1, index)));
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div id="process" ref={containerRef} className="relative h-[200vh] w-full bg-[#030303] py-24 px-6">
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center items-center overflow-hidden">
        
        {/* Header */}
        <div className="text-center max-w-xl mb-12 relative z-10">
          <h2 className="text-sm font-mono tracking-widest text-indigo-400 uppercase mb-3">Deployment Protocol</h2>
          <h3 className="text-3xl md:text-5xl font-heading font-extrabold text-white leading-tight">
            Our Orchestrated{' '}
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Development Path
            </span>
          </h3>
        </div>

        {/* Steps Grid Layout */}
        <div className="relative w-full max-w-4xl h-[60vh] flex flex-col md:flex-row justify-center items-center gap-8">
          
          {/* Left panel: Vertical connected list */}
          <div className="flex-1 flex flex-col gap-3.5 max-h-[50vh] overflow-y-auto pr-4 scrollbar-thin">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isActive = activeStep >= idx;
              const isCurrent = activeStep === idx;

              return (
                <div
                  key={idx}
                  className={`p-4 rounded-2xl border transition-all duration-300 flex items-start gap-4 ${
                    isCurrent 
                      ? 'border-indigo-500 bg-indigo-500/5 shadow-[0_0_15px_rgba(99,102,241,0.15)] scale-102' 
                      : isActive 
                        ? 'border-white/10 opacity-70' 
                        : 'border-white/5 opacity-20'
                  }`}
                >
                  {/* Step Num Tag */}
                  <span className={`font-mono text-xs font-bold mt-1 ${isActive ? 'text-indigo-400' : 'text-slate-600'}`}>
                    {step.num}
                  </span>

                  {/* Icon */}
                  <div className={`p-2 rounded-lg border mt-0.5 ${
                    isCurrent 
                      ? 'bg-indigo-500/10 border-indigo-500/25 text-indigo-400' 
                      : isActive 
                        ? 'bg-white/5 border-white/5 text-slate-300' 
                        : 'bg-white/5 border-white/5 text-slate-600'
                  }`}>
                    <Icon className="w-4 h-4" />
                  </div>

                  {/* Copy details */}
                  <div className="flex flex-col">
                    <h4 className={`text-sm font-heading font-bold ${isActive ? 'text-white' : 'text-slate-600'}`}>
                      {step.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 font-light mt-1 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right panel: Giant status interface monitor (HUD) */}
          <div className="flex-1 w-full flex justify-center items-center">
            
            {/* Holographic HUD */}
            <div className="w-[320px] rounded-2xl border border-white/5 bg-[#09090b]/80 backdrop-blur-xl p-6 relative overflow-hidden shadow-2xl">
              
              {/* Scanline reflection overlay */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_50%,transparent_50%)] bg-[size:100%_4px] pointer-events-none" />

              <div className="flex justify-between items-center border-b border-white/5 pb-3 mb-4 font-mono text-[9px] text-slate-500">
                <span>DEPLOYMENT_CONSOLE // PROTOCOL</span>
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-ping" />
              </div>

              {/* Status Graphic */}
              <div className="flex justify-center mb-6">
                <div className="relative w-24 h-24 rounded-full border border-dashed border-white/10 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full border border-indigo-500/20 bg-indigo-500/5 flex items-center justify-center animate-[spin_8s_linear_infinite]">
                    <div className="w-2 h-2 rounded-full bg-indigo-400 absolute top-0" />
                  </div>
                  <span className="text-xs font-mono text-indigo-400 font-bold uppercase z-10">
                    STAGE_{activeStep + 1}
                  </span>
                </div>
              </div>

              {/* Interactive Log Details */}
              <div className="flex flex-col gap-2.5 font-mono text-[9px] text-slate-400">
                <div className="flex justify-between">
                  <span className="text-slate-500">SYSTEM STATE:</span>
                  <span className="text-indigo-400 font-semibold">EXECUTING</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">CURRENT OPERATION:</span>
                  <span className="text-white font-semibold">{steps[activeStep].title.toUpperCase()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">SYNAPSE CODE:</span>
                  <span className="text-cyan-400 font-semibold">AETH_PROTO_0{activeStep + 1}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">COMPLETION:</span>
                  <span className="text-emerald-400 font-semibold">{Math.round(((activeStep + 1) / steps.length) * 100)}%</span>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
