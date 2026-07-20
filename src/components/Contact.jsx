import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Send, Terminal } from 'lucide-react';
import MagneticButton from './MagneticButton';

export default function Contact() {
  const containerRef = useRef(null);
  const pathRef = useRef(null);
  const pulseRef = useRef(null);
  
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitActive, setSubmitActive] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const path = pathRef.current;
    const pulse = pulseRef.current;
    if (!container || !path || !pulse) return;

    const pathLength = path.getTotalLength();
    path.style.strokeDasharray = pathLength;
    path.style.strokeDashoffset = pathLength;

    const handleScroll = () => {
      const rect = container.getBoundingClientRect();
      // Calculate scroll progress specifically within the contact section bounds
      const windowHeight = window.innerHeight;
      const progress = Math.max(0, Math.min(1, (windowHeight - rect.top) / rect.height));

      // 1. Draw SVG path
      const offset = pathLength * (1 - progress);
      path.style.strokeDashoffset = offset;

      // 2. Drive pulse position
      const point = path.getPointAtLength(progress * pathLength);
      pulse.setAttribute('cx', point.x);
      pulse.setAttribute('cy', point.y);
      pulse.setAttribute('opacity', progress > 0.05 && progress < 0.95 ? 1 : 0);

      // 3. Activate Submit button when the pipeline connects (progress > 0.9)
      if (progress >= 0.9) {
        if (!submitActive) {
          setSubmitActive(true);
          // Highlight button flash animation
          gsap.to('#dispatch-btn', {
            boxShadow: '0 0 25px rgba(139, 92, 246, 0.6)',
            borderColor: '#8b5cf6',
            duration: 0.4,
            yoyo: true,
            repeat: 1
          });
        }
      } else {
        setSubmitActive(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, [submitActive]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!submitActive) return;
    
    // Animate terminal transaction simulation
    setSent(true);
    setTimeout(() => {
      alert("Dispatch Logged. Cognitive sync initiated.");
      setFormData({ name: '', email: '', message: '' });
      setSent(false);
    }, 1500);
  };

  return (
    <div id="contact" ref={containerRef} className="relative min-h-[140vh] w-full bg-[#030303] py-24 px-6 flex flex-col justify-center items-center">
      
      {/* Visual connecting pipeline top to form */}
      <div className="absolute top-0 w-full flex justify-center pointer-events-none h-[220px]">
        <svg className="w-12 h-full overflow-visible" viewBox="0 0 40 220" fill="none">
          <path
            d="M20,0 L20,220"
            stroke="#1e1b4b"
            strokeWidth="3.5"
            strokeLinecap="round"
            className="opacity-40"
          />
          <path
            ref={pathRef}
            d="M20,0 L20,220"
            stroke="url(#final-connector-grad)"
            strokeWidth="2.5"
            strokeDasharray="6 4"
            strokeLinecap="round"
            className="filter drop-shadow-[0_0_8px_rgba(99,102,241,0.5)]"
          />
          <circle
            ref={pulseRef}
            cx="20"
            cy="0"
            r="5"
            fill="#a855f7"
            className="filter drop-shadow-[0_0_10px_#a855f7]"
          />
          <defs>
            <linearGradient id="final-connector-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0ea5e9" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Main interface layout */}
      <div className="w-full max-w-xl rounded-3xl border border-white/5 bg-[#09090b]/80 backdrop-blur-xl p-8 relative z-10 shadow-2xl mt-48">
        
        {/* Terminal Header */}
        <div className="flex justify-between items-center border-b border-white/5 pb-4 mb-8">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-purple-400" />
            <span className="font-mono text-xs text-slate-400 uppercase tracking-widest">Cognitive Dispatch Terminal</span>
          </div>
          <span className={`w-2 h-2 rounded-full transition-colors duration-300 ${submitActive ? 'bg-purple-500 animate-pulse' : 'bg-slate-800'}`} />
        </div>

        {sent ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-14 h-14 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mb-6">
              <span className="w-2 h-2 rounded-full bg-purple-400 animate-ping" />
            </div>
            <h4 className="text-xl font-heading font-extrabold text-white mb-2">Transmitting Payload...</h4>
            <span className="font-mono text-[10px] text-slate-500">writing_to_ledger_db_v103 // success</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            
            {/* Input Name */}
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider">01 // Agent Identity (Name)</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Marcus Vance"
                className="w-full px-4 py-3 rounded-xl border border-white/5 bg-white/[0.01] focus:outline-none focus:border-purple-500/40 text-slate-200 text-sm font-sans transition-colors"
              />
            </div>

            {/* Input Email */}
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider">02 // Communication Port (Email)</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="e.g. marcus@quantcorp.com"
                className="w-full px-4 py-3 rounded-xl border border-white/5 bg-white/[0.01] focus:outline-none focus:border-purple-500/40 text-slate-200 text-sm font-sans transition-colors"
              />
            </div>

            {/* Input Message */}
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider">03 // Operation Payload (Message)</label>
              <textarea
                required
                rows="4"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Describe your agentic parameters or project parameters..."
                className="w-full px-4 py-3 rounded-xl border border-white/5 bg-white/[0.01] focus:outline-none focus:border-purple-500/40 text-slate-200 text-sm font-sans transition-colors resize-none"
              />
            </div>

            {/* Pipeline Activated Submit Button */}
            <div className="border-t border-white/5 pt-6 mt-2 flex flex-col items-center">
              <MagneticButton
                type="submit"
                disabled={!submitActive}
                id="dispatch-btn"
                className={`w-full py-4 rounded-full font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer transition-all ${
                  submitActive
                    ? 'bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-[0_4px_20px_rgba(139,92,246,0.3)] hover:opacity-90'
                    : 'bg-white/5 border border-white/5 text-slate-600 cursor-not-allowed'
                }`}
              >
                <span>{submitActive ? 'TRANSMIT DISPATCH' : 'NODE LOCKED // CONNECT PIPELINE'}</span>
                <Send className={`w-4 h-4 ${submitActive ? 'text-white' : 'text-slate-600'}`} />
              </MagneticButton>
              
              <span className="text-[9px] font-mono text-slate-600 mt-3 text-center">
                * Scroll to the absolute bottom to sync the final energy node and unlock transmission.
              </span>
            </div>

          </form>
        )}

      </div>
    </div>
  );
}
