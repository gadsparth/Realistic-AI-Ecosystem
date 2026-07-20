import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { User, Cpu, ShieldAlert, Database, Mail, Calendar, MessageSquare, CreditCard, CheckCircle } from 'lucide-react';

export default function AutomationWorkflow() {
  const containerRef = useRef(null);
  const pathRef = useRef(null);
  const pulseRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    { label: 'Lead Ingestion', desc: 'New contact triggers webhooks', icon: User, color: 'text-blue-400' },
    { label: 'AI Agent Triage', desc: 'Reads data & categorizes lead intent', icon: Cpu, color: 'text-indigo-400' },
    { label: 'Decision Engine', desc: 'Evaluates workflow path & priority', icon: ShieldAlert, color: 'text-purple-400' },
    { label: 'CRM Sync', desc: 'Updates pipeline details & history', icon: Database, color: 'text-cyan-400' },
    { label: 'Email Dispatch', desc: 'Delivers personalized contextual deck', icon: Mail, color: 'text-pink-400' },
    { label: 'Calendar Book', desc: 'Schedules introductory consult slot', icon: Calendar, color: 'text-emerald-400' },
    { label: 'Slack Alert', desc: 'Pings team with full lead dossier', icon: MessageSquare, color: 'text-rose-400' },
    { label: 'Payment Setup', desc: 'Generates automated billing contract', icon: CreditCard, color: 'text-amber-400' },
    { label: 'Flow Completed', desc: 'Process archives and handshakes', icon: CheckCircle, color: 'text-teal-400' }
  ];

  useEffect(() => {
    const container = containerRef.current;
    const path = pathRef.current;
    const pulse = pulseRef.current;
    if (!container || !path || !pulse) return;

    // Get total path length
    const pathLength = path.getTotalLength();
    
    // Set initial dash variables
    path.style.strokeDasharray = pathLength;
    path.style.strokeDashoffset = pathLength;

    const handleScroll = () => {
      const rect = container.getBoundingClientRect();
      const scrolled = -rect.top;
      const totalScroll = container.offsetHeight - window.innerHeight;
      const progress = Math.max(0, Math.min(1, scrolled / totalScroll));

      // 1. Animate path drawing on scroll
      const offset = pathLength * (1 - progress);
      path.style.strokeDashoffset = offset;

      // 2. Position the energy pulse dot on the path
      const point = path.getPointAtLength(progress * pathLength);
      pulse.setAttribute('cx', point.x);
      pulse.setAttribute('cy', point.y);
      pulse.setAttribute('opacity', progress > 0.02 && progress < 0.98 ? 1 : 0);

      // 3. Highlight nodes based on progress segment
      const stepProgress = Math.floor(progress * steps.length);
      setActiveStep(Math.max(0, Math.min(steps.length - 1, stepProgress)));
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // init call

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div id="automation" ref={containerRef} className="relative h-[200vh] w-full bg-[#030303] py-24 px-6">
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center items-center overflow-hidden">
        
        {/* Header */}
        <div className="text-center max-w-xl mb-12 relative z-10">
          <h2 className="text-sm font-mono tracking-widest text-indigo-400 uppercase mb-3">Orchestration Schematic</h2>
          <h3 className="text-3xl md:text-5xl font-heading font-extrabold text-white leading-tight">
            Autonomous Workflows{' '}
            <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
              Executing Live
            </span>
          </h3>
          <p className="text-slate-400 text-sm md:text-base font-light mt-3">
            Scroll down to watch a lead convert through our fully autonomous ecosystem.
          </p>
        </div>

        {/* Serpentine Workflow Grid and SVG Path overlay */}
        <div className="relative w-full max-w-4xl h-[55vh] flex justify-center items-center">
          
          {/* Connecting SVG energy pipeline */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible" viewBox="0 0 800 400" fill="none">
            {/* Background path trail */}
            <path
              d="M 100,60 L 700,60 C 740,60 740,180 700,180 L 100,180 C 60,180 60,300 100,300 L 700,300"
              stroke="rgba(255,255,255,0.03)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Animated drawing pipeline */}
            <path
              ref={pathRef}
              d="M 100,60 L 700,60 C 740,60 740,180 700,180 L 100,180 C 60,180 60,300 100,300 L 700,300"
              stroke="url(#automation-flow-grad)"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="filter drop-shadow-[0_0_8px_rgba(99,102,241,0.5)]"
            />
            {/* Flowing energy dot */}
            <circle
              ref={pulseRef}
              cx="100"
              cy="60"
              r="6"
              fill="#22d3ee"
              className="filter drop-shadow-[0_0_12px_#22d3ee]"
            />
            
            <defs>
              <linearGradient id="automation-flow-grad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="50%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
            </defs>
          </svg>

          {/* Workflow nodes */}
          <div className="absolute inset-0 w-full h-full grid grid-rows-3 grid-cols-3 items-center">
            
            {/* Step Positions corresponding to coordinates in SVG:
                Row 1 (left to right): col 0, 1, 2 [x: 100, 400, 700. y: 60]
                Row 2 (right to left): col 2, 1, 0 [x: 700, 400, 100. y: 180]
                Row 3 (left to right): col 0, 1, 2 [x: 100, 400, 700. y: 300]
            */}
            {steps.map((step, idx) => {
              const Icon = step.icon;
              // Map index to serpentine position
              let row = Math.floor(idx / 3);
              let col = idx % 3;
              if (row === 1) {
                col = 2 - col; // Reverse flow in middle row
              }

              const isActive = activeStep >= idx;
              const isCurrent = activeStep === idx;

              return (
                <div
                  key={idx}
                  style={{
                    gridRowStart: row + 1,
                    gridColumnStart: col + 1,
                  }}
                  className="flex justify-center"
                >
                  <div 
                    className={`w-[190px] md:w-[220px] rounded-2xl border p-4 bg-[#09090b]/80 backdrop-blur-md transition-all duration-300 flex items-center gap-3 relative z-10 ${
                      isCurrent 
                        ? 'border-indigo-500 bg-[#09090b]/90 shadow-[0_0_20px_rgba(99,102,241,0.2)] scale-105' 
                        : isActive 
                          ? 'border-emerald-500/30 bg-[#09090b]/80' 
                          : 'border-white/5 bg-[#09090b]/40 opacity-40'
                    }`}
                  >
                    {/* Glowing dot status */}
                    {isActive && (
                      <span className={`absolute top-2 right-2 w-2 h-2 rounded-full ${isCurrent ? 'bg-indigo-400 animate-ping' : 'bg-emerald-500'}`} />
                    )}

                    {/* Icon container */}
                    <div className={`p-2.5 rounded-lg border ${
                      isCurrent 
                        ? 'bg-indigo-500/10 border-indigo-500/25' 
                        : isActive 
                          ? 'bg-emerald-500/10 border-emerald-500/20' 
                          : 'bg-white/5 border-white/5'
                    }`}>
                      <Icon className={`w-4 h-4 ${isCurrent ? 'text-indigo-400' : isActive ? 'text-emerald-400' : 'text-slate-500'}`} />
                    </div>

                    {/* Meta info */}
                    <div className="flex flex-col">
                      <span className={`text-xs font-bold font-heading ${isActive ? 'text-white' : 'text-slate-500'}`}>{step.label}</span>
                      <span className="text-[9px] text-slate-500 font-light mt-0.5 leading-snug truncate w-[110px] md:w-[130px]">
                        {isCurrent ? "Processing payload..." : step.desc}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* Console diagnostics HUD */}
        <div className="mt-8 flex gap-4 text-[10px] font-mono text-slate-600 bg-white/[0.01] border border-white/5 rounded-full px-5 py-2">
          <span>PIPELINE_STATUS: <span className="text-indigo-400 font-bold">FLOWING</span></span>
          <span>•</span>
          <span>ACTIVE_NODE: <span className="text-white font-bold">0{activeStep + 1} / 09</span></span>
          <span>•</span>
          <span>LATENCY: <span className="text-emerald-400 font-bold">4.2ms</span></span>
        </div>

      </div>
    </div>
  );
}
