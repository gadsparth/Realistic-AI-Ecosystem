import { useEffect, useRef, useState } from 'react';
import { Eye, Zap } from 'lucide-react';

export default function WebDevShowcase() {
  const containerRef = useRef(null);
  const [stage, setStage] = useState(1); // 1: Wireframe, 2: Components, 3: Layout, 4: Finished

  useEffect(() => {
    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const scrolled = -rect.top;
      const totalScroll = container.offsetHeight - window.innerHeight;
      const progress = Math.max(0, Math.min(1, scrolled / totalScroll));

      // Map progress to 4 distinct assembly stages
      if (progress < 0.25) {
        setStage(1); // Wireframes
      } else if (progress < 0.55) {
        setStage(2); // Components
      } else if (progress < 0.8) {
        setStage(3); // Layouts
      } else {
        setStage(4); // Finished
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const stagesInfo = [
    { num: '01', title: 'Interactive Wireframes', desc: 'Skeletal schematics defining core interaction points.' },
    { num: '02', title: 'Component Injection', desc: 'Modular components and layout assets drop into place.' },
    { num: '03', title: 'Layout Construction', desc: 'Typographic weights, grid systems, and spacing align.' },
    { num: '04', title: 'Luxury Aesthetics', desc: 'Glass filters, glow layers, and animations activate.' }
  ];

  return (
    <div id="webdev" ref={containerRef} className="relative h-[220vh] w-full bg-[#030303] py-24 px-6">
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center items-center overflow-hidden">
        
        {/* Layout header */}
        <div className="text-center max-w-xl mb-12 relative z-10">
          <h2 className="text-sm font-mono tracking-widest text-indigo-400 uppercase mb-3">Self-Assembling Interfaces</h2>
          <h3 className="text-3xl md:text-5xl font-heading font-extrabold text-white leading-tight">
            Design Reacting to{' '}
            <span className="bg-gradient-to-r from-pink-400 to-indigo-400 bg-clip-text text-transparent">
              Scroll Physics
            </span>
          </h3>
        </div>

        {/* Dynamic mockup showcase container */}
        <div className="relative w-full max-w-5xl flex flex-col lg:flex-row gap-8 items-center justify-center h-[60vh]">
          
          {/* Left panel: Stage indicator logs */}
          <div className="w-full lg:w-[350px] flex flex-col gap-4">
            {stagesInfo.map((info, idx) => {
              const currentIdx = idx + 1;
              const isActive = stage >= currentIdx;
              const isCurrent = stage === currentIdx;

              return (
                <div 
                  key={idx}
                  className={`p-4 rounded-2xl border transition-all duration-300 ${
                    isCurrent 
                      ? 'border-indigo-500 bg-indigo-500/5 shadow-[0_0_15px_rgba(99,102,241,0.15)] scale-105' 
                      : isActive 
                        ? 'border-white/10 opacity-70' 
                        : 'border-white/5 opacity-20'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`font-mono text-sm font-bold ${isActive ? 'text-indigo-400' : 'text-slate-600'}`}>{info.num}</span>
                    <h4 className={`text-sm font-heading font-bold ${isActive ? 'text-white' : 'text-slate-600'}`}>{info.title}</h4>
                  </div>
                  <p className="text-[11px] text-slate-500 font-light mt-1.5 leading-relaxed pl-7">
                    {info.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Right panel: The self-assembling web interface */}
          <div className="flex-1 w-full h-full relative flex justify-center items-center">
            {/* Ambient glows that appear in finished stage */}
            <div className={`absolute w-[60%] h-[60%] bg-indigo-500/10 rounded-full blur-[80px] transition-opacity duration-700 pointer-events-none ${stage === 4 ? 'opacity-100' : 'opacity-0'}`} />

            {/* Dashboard Mockup Shell */}
            <div 
              className={`w-full max-w-xl rounded-2xl border transition-all duration-500 overflow-hidden flex flex-col ${
                stage === 1 
                  ? 'border-slate-800 bg-transparent h-[360px]' 
                  : stage === 2 
                    ? 'border-slate-700 bg-slate-950/40 h-[380px]' 
                    : stage === 3 
                      ? 'border-white/10 bg-slate-900/60 backdrop-blur-sm h-[400px]' 
                      : 'border-indigo-500/20 bg-[#09090b]/85 backdrop-blur-xl shadow-glow h-[420px]'
              }`}
            >
              {/* Header Bar */}
              <div className={`px-4 py-3 border-b flex items-center justify-between transition-colors ${
                stage === 1 ? 'border-slate-800' : 'border-white/5'
              }`}>
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-800" />
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-800" />
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-800" />
                </div>
                <div className={`w-36 h-3 rounded-full transition-all ${
                  stage === 1 ? 'bg-slate-800' : 'bg-white/5'
                }`} />
                <div className={`w-6 h-6 rounded transition-all ${
                  stage === 1 ? 'bg-slate-800' : 'bg-indigo-500/20 flex items-center justify-center'
                }`}>
                  {stage > 1 && <Eye className="w-3.5 h-3.5 text-indigo-400" />}
                </div>
              </div>

              {/* Main Body */}
              <div className="flex-1 p-5 flex gap-4 overflow-hidden">
                
                {/* Mockup Sidebar */}
                <div className={`w-28 border-r pr-3 flex flex-col gap-2.5 transition-colors ${
                  stage === 1 ? 'border-slate-800' : 'border-white/5'
                }`}>
                  {[1, 2, 3].map((nav) => (
                    <div 
                      key={nav} 
                      className={`h-6 rounded flex items-center gap-2 px-1.5 transition-all ${
                        stage === 1 
                          ? 'bg-transparent border border-slate-800' 
                          : stage === 2 
                            ? 'bg-slate-900/40' 
                            : 'bg-white/[0.02]' 
                      }`}
                    >
                      <div className={`w-3.5 h-3.5 rounded-sm transition-all ${stage === 1 ? 'bg-slate-800' : 'bg-indigo-400/20'}`} />
                      <div className={`h-2 rounded-full flex-1 transition-all ${stage === 1 ? 'bg-slate-800' : 'bg-slate-600'}`} />
                    </div>
                  ))}
                </div>

                {/* Mockup Dashboard Content */}
                <div className="flex-1 flex flex-col gap-4 overflow-hidden">
                  
                  {/* Banner block */}
                  <div className={`p-4 rounded-xl border flex justify-between items-center transition-all ${
                    stage === 1 
                      ? 'border-slate-800 bg-transparent' 
                      : stage === 2 
                        ? 'border-slate-700 bg-slate-900/40' 
                        : 'border-white/5 bg-white/[0.01]'
                  }`}>
                    <div className="flex flex-col gap-2">
                      <div className={`h-3 rounded-full w-24 transition-all ${stage === 1 ? 'bg-slate-800' : 'bg-white'}`} />
                      <div className={`h-2 rounded-full w-36 transition-all ${stage === 1 ? 'bg-slate-800' : 'bg-slate-500'}`} />
                    </div>
                    {stage > 2 && (
                      <div className="w-8 h-8 rounded-full bg-cyan-400/10 flex items-center justify-center">
                        <Zap className="w-4 h-4 text-cyan-400 animate-pulse" />
                      </div>
                    )}
                  </div>

                  {/* Grid elements */}
                  <div className="grid grid-cols-2 gap-4 flex-1">
                    
                    {/* Chart block */}
                    <div className={`p-4 rounded-xl border flex flex-col justify-between transition-all ${
                      stage === 1 
                        ? 'border-slate-800 bg-transparent' 
                        : stage === 2 
                          ? 'border-slate-700 bg-slate-900/40' 
                          : 'border-white/5 bg-white/[0.01]'
                    }`}>
                      <div className={`h-2.5 rounded-full w-12 transition-all ${stage === 1 ? 'bg-slate-800' : 'bg-slate-400'}`} />
                      
                      {/* Live chart lines/bars in finished stage */}
                      {stage > 2 ? (
                        <div className="flex gap-2 items-end h-16 pt-2">
                          {[40, 70, 50, 90, 60].map((val, bIdx) => (
                            <div 
                              key={bIdx} 
                              className={`w-full rounded-t-sm transition-all duration-700 ${stage === 4 ? 'bg-indigo-400' : 'bg-slate-700'}`}
                              style={{ height: stage === 4 ? `${val}%` : '15%' }}
                            />
                          ))}
                        </div>
                      ) : (
                        <div className="h-10 border border-dashed border-slate-800 rounded flex items-center justify-center font-mono text-[9px] text-slate-800">
                          [CHART_GRID]
                        </div>
                      )}
                    </div>

                    {/* Stats numeric block */}
                    <div className={`p-4 rounded-xl border flex flex-col justify-between transition-all ${
                      stage === 1 
                        ? 'border-slate-800 bg-transparent' 
                        : stage === 2 
                          ? 'border-slate-700 bg-slate-900/40' 
                          : 'border-white/5 bg-white/[0.01]'
                    }`}>
                      <div className={`h-2.5 rounded-full w-16 transition-all ${stage === 1 ? 'bg-slate-800' : 'bg-slate-400'}`} />
                      
                      {stage > 2 ? (
                        <div className="flex flex-col gap-1.5 mt-2">
                          <span className={`text-xl font-heading font-extrabold leading-none transition-colors ${stage === 4 ? 'text-white' : 'text-slate-400'}`}>
                            {stage === 4 ? '$142,830' : '$00,000'}
                          </span>
                          <span className="text-[9px] text-emerald-400 font-mono">+12.4% vs prev</span>
                        </div>
                      ) : (
                        <div className="h-10 border border-dashed border-slate-800 rounded flex items-center justify-center font-mono text-[9px] text-slate-800">
                          [METRIC_BLOK]
                        </div>
                      )}
                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
