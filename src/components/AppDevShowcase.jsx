import { useEffect, useRef, useState } from 'react';
import { Bell, MapPin, CreditCard, ShieldCheck } from 'lucide-react';

export default function AppDevShowcase() {
  const containerRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const scrolled = -rect.top;
      const totalScroll = container.offsetHeight - window.innerHeight;
      const rawProgress = Math.max(0, Math.min(1, scrolled / totalScroll));
      
      setProgress(rawProgress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Determine current screen index based on scroll progress
  // 0: Analytics, 1: Maps, 2: Payments
  const screenIdx = progress < 0.35 ? 0 : progress < 0.7 ? 1 : 2;
  const slidePct = screenIdx * -100;

  return (
    <div id="appdev" ref={containerRef} className="relative h-[220vh] w-full bg-[#030303] py-24 px-6">
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center items-center overflow-hidden">
        
        {/* Header */}
        <div className="text-center max-w-xl mb-12 relative z-10">
          <h2 className="text-sm font-mono tracking-widest text-indigo-400 uppercase mb-3">Immersive Mobile Engineering</h2>
          <h3 className="text-3xl md:text-5xl font-heading font-extrabold text-white leading-tight">
            High-Fidelity{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
              Mobile Interactions
            </span>
          </h3>
          <p className="text-slate-400 text-sm md:text-base font-light mt-3">
            Responsive gesture-driven applications responding to scroll progress.
          </p>
        </div>

        {/* Smartphone visual container */}
        <div className="relative w-full max-w-5xl flex flex-col lg:flex-row items-center justify-center gap-12 h-[60vh]">
          
          {/* Left Side Details */}
          <div className="hidden lg:flex flex-col gap-6 w-[340px]">
            <div className={`p-5 rounded-2xl border transition-all duration-300 ${screenIdx === 0 ? 'border-cyan-500/20 bg-cyan-500/5' : 'border-white/5 opacity-40'}`}>
              <div className="flex items-center gap-2 mb-2">
                <Bell className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-bold text-white font-heading">01 / Dynamic Push Engine</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed font-light">
                Contextual notification streams pop and expand based on system triggers.
              </p>
            </div>

            <div className={`p-5 rounded-2xl border transition-all duration-300 ${screenIdx === 1 ? 'border-indigo-500/20 bg-indigo-500/5' : 'border-white/5 opacity-40'}`}>
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="w-4 h-4 text-indigo-400" />
                <span className="text-xs font-bold text-white font-heading">02 / Geospatial Routing</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed font-light">
                Autonomous vector tracing plots tracking logistics in real time.
              </p>
            </div>

            <div className={`p-5 rounded-2xl border transition-all duration-300 ${screenIdx === 2 ? 'border-purple-500/20 bg-purple-500/5' : 'border-white/5 opacity-40'}`}>
              <div className="flex items-center gap-2 mb-2">
                <CreditCard className="w-4 h-4 text-purple-400" />
                <span className="text-xs font-bold text-white font-heading">03 / Biometric Checkout</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed font-light">
                Expanding credential wallets with integrated blockchain ledgers.
              </p>
            </div>
          </div>

          {/* Smartphone viewport and 3D rotation frame */}
          <div className="relative">
            
            {/* Phone shell container with subtle perspective tilt */}
            <div 
              style={{
                transform: `perspective(1200px) rotateY(${-15 + progress * 30}deg) rotateX(${8 - progress * 16}deg) scale(1.02)`,
                transition: 'transform 0.4s ease-out'
              }}
              className="w-[280px] h-[550px] rounded-[48px] border-[5px] border-slate-800 bg-[#09090b] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] overflow-hidden relative p-[6px]"
            >
              {/* Top Notch Dynamic Island */}
              <div className="absolute top-3.5 left-1/2 -translate-x-1/2 w-28 h-6 rounded-full bg-black z-30 flex items-center justify-center overflow-hidden transition-all duration-300">
                {screenIdx === 0 && progress > 0.1 && (
                  <div className="flex items-center gap-1.5 px-3 py-1 bg-black text-cyan-400 font-mono text-[8px] animate-pulse">
                    <span className="w-1 h-1 rounded-full bg-cyan-400 animate-ping" />
                    <span>SYS_SYNC: OK</span>
                  </div>
                )}
              </div>

              {/* Internal Screen content slider */}
              <div className="w-full h-full rounded-[40px] overflow-hidden relative bg-[#050507] z-10 flex">
                <div 
                  className="h-full flex transition-transform duration-500 ease-out" 
                  style={{ width: '300%', transform: `translateX(${slidePct}%)` }}
                >
                  
                  {/* SCREEN 1: Analytics Dashboard */}
                  <div className="w-[268px] h-full flex flex-col p-5 pt-12 text-white flex-shrink-0">
                    <span className="text-[10px] font-mono text-cyan-400 font-semibold uppercase">Security Cloud</span>
                    <h4 className="text-base font-heading font-extrabold mt-1">Cognitive Hub</h4>

                    {/* Popping notification banner */}
                    {progress > 0.12 && (
                      <div className="mt-4 p-3 rounded-xl border border-cyan-500/20 bg-cyan-500/10 backdrop-blur-md flex items-start gap-2.5 animate-[fadeInDown_0.4s_ease-out_forwards]">
                        <Bell className="w-3.5 h-3.5 text-cyan-400 mt-0.5" />
                        <div className="flex flex-col">
                          <span className="text-[9px] font-bold">Threat Detected</span>
                          <span className="text-[8px] text-slate-400 mt-0.5">AI agent successfully quarantined node #483.</span>
                        </div>
                      </div>
                    )}

                    {/* Progress Circle Chart */}
                    <div className="mt-8 flex justify-center">
                      <div className="relative w-28 h-28 rounded-full border border-white/5 flex items-center justify-center bg-white/[0.01]">
                        <div className="flex flex-col items-center">
                          <span className="text-xl font-heading font-extrabold">98.4%</span>
                          <span className="text-[7px] text-slate-500 font-mono">FLOW_HEALTH</span>
                        </div>
                        <svg className="absolute inset-0 w-full h-full -rotate-90">
                          <circle cx="56" cy="56" r="48" fill="none" stroke="#22d3ee" strokeWidth="2.5" strokeDasharray="301" strokeDashoffset={301 - 296 * (progress < 0.35 ? progress * 2.8 : 1)} className="transition-all" />
                        </svg>
                      </div>
                    </div>

                    {/* Status metrics grid */}
                    <div className="grid grid-cols-2 gap-2.5 mt-8">
                      <div className="p-3 border border-white/5 bg-white/[0.01] rounded-xl flex flex-col">
                        <span className="text-[8px] text-slate-500">REQUESTS</span>
                        <span className="text-sm font-bold mt-1">48.2k/s</span>
                      </div>
                      <div className="p-3 border border-white/5 bg-white/[0.01] rounded-xl flex flex-col">
                        <span className="text-[8px] text-slate-500">SAVED_HRS</span>
                        <span className="text-sm font-bold mt-1">8,340h</span>
                      </div>
                    </div>
                  </div>

                  {/* SCREEN 2: Geospatial Map Routing */}
                  <div className="w-[268px] h-full flex flex-col p-5 pt-12 text-white flex-shrink-0 relative overflow-hidden">
                    <span className="text-[10px] font-mono text-indigo-400 font-semibold uppercase">Global Logistics</span>
                    <h4 className="text-base font-heading font-extrabold mt-1">Vector Routing</h4>

                    {/* Mock map rendering */}
                    <div className="mt-6 border border-white/10 rounded-2xl bg-slate-900/30 flex-1 relative overflow-hidden">
                      {/* Grid lines layout */}
                      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:16px_16px]" />

                      {/* Map Pins */}
                      {screenIdx === 1 && (
                        <>
                          <div className="absolute top-1/4 left-1/3 animate-[pinScale_0.5s_ease-out_forwards]">
                            <MapPin className="w-5 h-5 text-indigo-400 filter drop-shadow-[0_0_6px_#818cf8]" />
                          </div>
                          <div className="absolute bottom-1/3 right-1/4 animate-[pinScale_0.5s_ease-out_forwards_0.3s] opacity-0" style={{ animationFillMode: 'forwards' }}>
                            <MapPin className="w-5 h-5 text-cyan-400 filter drop-shadow-[0_0_6px_#22d3ee]" />
                          </div>

                          {/* SVG Connection route */}
                          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 200 300">
                            <path 
                              d="M 66,75 Q 120,120 150,200" 
                              fill="none" 
                              stroke="#818cf8" 
                              strokeWidth="2" 
                              strokeDasharray="100" 
                              strokeDashoffset={100 - 100 * ((progress - 0.35) / 0.35)} 
                            />
                          </svg>
                        </>
                      )}
                    </div>
                  </div>

                  {/* SCREEN 3: Biometric Wallet and Cards */}
                  <div className="w-[268px] h-full flex flex-col p-5 pt-12 text-white flex-shrink-0">
                    <span className="text-[10px] font-mono text-purple-400 font-semibold uppercase">System Checkout</span>
                    <h4 className="text-base font-heading font-extrabold mt-1">Aether Ledger</h4>

                    {/* Biometric Glass Card */}
                    <div className="mt-8 relative h-32 w-full rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-700 p-4 overflow-hidden shadow-2xl">
                      <div className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                        <ShieldCheck className="w-4 h-4 text-purple-200" />
                      </div>
                      <div className="flex flex-col h-full justify-between pt-4">
                        <div className="flex flex-col gap-1">
                          <span className="text-[8px] text-purple-200 font-mono">WALLET_ID</span>
                          <span className="text-xs font-mono font-bold tracking-widest">•••• •••• •••• 8439</span>
                        </div>
                        <div className="flex justify-between items-center text-xs">
                          <span>AETHERIA CORE</span>
                          <span className="font-bold">$42.8M</span>
                        </div>
                      </div>
                    </div>

                    {/* Transaction lines (expanding on scroll) */}
                    <div className="flex flex-col gap-2.5 mt-6">
                      {[
                        { title: 'API Ingestion fee', val: '-$242.04', tag: 'PENDING' },
                        { title: 'GPU Cluster Compute', val: '-$1,894.20', tag: 'RESOLVED' },
                        { title: 'Invoice Handshake', val: '+$12,850.00', tag: 'RESOLVED' }
                      ].map((tx, txIdx) => (
                        <div 
                          key={txIdx} 
                          className="p-3 border border-white/5 bg-white/[0.01] rounded-xl flex justify-between items-center transition-all duration-300"
                        >
                          <div className="flex flex-col gap-0.5">
                            <span className="text-[9px] font-semibold">{tx.title}</span>
                            <span className={`text-[7px] font-mono ${tx.tag === 'PENDING' ? 'text-amber-400' : 'text-emerald-400'}`}>{tx.tag}</span>
                          </div>
                          <span className="text-xs font-bold font-mono">{tx.val}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            </div>

            {/* Glowing backdrop shadow elements */}
            <div className={`absolute -inset-4 bg-indigo-500/10 rounded-[64px] blur-2xl -z-10 transition-opacity duration-300 ${screenIdx === 1 ? 'opacity-100' : 'opacity-0'}`} />
            <div className={`absolute -inset-4 bg-cyan-500/10 rounded-[64px] blur-2xl -z-10 transition-opacity duration-300 ${screenIdx === 0 ? 'opacity-100' : 'opacity-0'}`} />
            <div className={`absolute -inset-4 bg-purple-500/10 rounded-[64px] blur-2xl -z-10 transition-opacity duration-300 ${screenIdx === 2 ? 'opacity-100' : 'opacity-0'}`} />
          </div>

        </div>

      </div>
      
      {/* Dynamic Keyframes styles injection */}
      <style>{`
        @keyframes fadeInDown {
          0% { opacity: 0; transform: translateY(-15px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes pinScale {
          0% { transform: scale(0); opacity: 0; }
          60% { transform: scale(1.25); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
