import { useEffect, useRef, useState } from 'react';
import { Quote, Sparkles } from 'lucide-react';
import TiltCard from './TiltCard';

export default function StatsAndTestimonials() {
  const [activeTab, setActiveTab] = useState(0);
  const [statsPercent, setStatsPercent] = useState(0);

  const testimonials = [
    {
      quote: "Aetheria replaced our entire operations desk with an autonomous agentic mesh. Our conversion latency dropped to seconds and cost decreased by 80%.",
      name: "Marcus Vance",
      role: "VP of Product, QuantCorp",
      avatar: "MV"
    },
    {
      quote: "The self-assembling dashboard they designed for our platform feels like something out of science fiction. Our users are completely wowed by the UI flow.",
      name: "Elena Rostova",
      role: "CTO, Veloce.io",
      avatar: "ER"
    }
  ];

  // Animate stats values slowly on render
  useEffect(() => {
    let frame = 0;
    const interval = setInterval(() => {
      frame += 1;
      if (frame <= 100) {
        setStatsPercent(frame);
      } else {
        clearInterval(interval);
      }
    }, 20);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen py-24 px-6 max-w-7xl mx-auto flex flex-col justify-center">
      
      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Side: Stats (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div>
            <h2 className="text-sm font-mono tracking-widest text-indigo-400 uppercase mb-4">Operations Metrics</h2>
            <h3 className="text-3xl md:text-5xl font-heading font-extrabold text-white leading-tight">
              Scale Deployed at{' '}
              <span className="bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
                System Capacity
              </span>
            </h3>
          </div>

          {/* Stats blocks */}
          <div className="flex flex-col gap-6">
            
            {/* Stat 1 */}
            <div className="p-6 rounded-2xl border border-white/5 bg-[#09090b]/80 backdrop-blur-xl relative overflow-hidden">
              <div className="flex justify-between items-end mb-2">
                <span className="text-xs text-slate-500 font-mono">FLOW_AUTOMATION_ACCURACY</span>
                <span className="text-2xl font-heading font-extrabold text-cyan-400">{Math.round(90 + (statsPercent * 0.098))}%</span>
              </div>
              <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-cyan-400 transition-all duration-300"
                  style={{ width: `${90 + (statsPercent * 0.098)}%` }}
                />
              </div>
            </div>

            {/* Stat 2 */}
            <div className="p-6 rounded-2xl border border-white/5 bg-[#09090b]/80 backdrop-blur-xl relative overflow-hidden">
              <div className="flex justify-between items-end mb-2">
                <span className="text-xs text-slate-500 font-mono">COMPUTE_TASKS_SOLVED_DAILY</span>
                <span className="text-2xl font-heading font-extrabold text-indigo-400">12.4M</span>
              </div>
              {/* Micro-bar chart growing */}
              <div className="flex items-end gap-1 h-8 mt-2">
                {[20, 45, 30, 80, 55, 90, 75, 95].map((val, idx) => (
                  <div 
                    key={idx}
                    className="flex-1 bg-indigo-500/20 rounded-t-sm transition-all duration-700"
                    style={{ height: `${val * (statsPercent / 100)}%` }}
                  />
                ))}
              </div>
            </div>

            {/* Stat 3 */}
            <div className="p-6 rounded-2xl border border-white/5 bg-[#09090b]/80 backdrop-blur-xl relative overflow-hidden">
              <div className="flex justify-between items-end">
                <span className="text-xs text-slate-500 font-mono">SECURE_AGENT_NODE_CLUSTERS</span>
                <span className="text-2xl font-heading font-extrabold text-purple-400">450+</span>
              </div>
            </div>

          </div>
        </div>

        {/* Right Side: Holographic Testimonials (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-6 justify-center">
          
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-mono tracking-widest text-slate-500 uppercase">Operational Handshake Reviews</span>
            <div className="flex gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTab(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                    activeTab === idx ? 'bg-indigo-400 w-6' : 'bg-slate-800'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Testimonial tilt glass panel */}
          <TiltCard
            intensity={8}
            className="w-full"
          >
            <div className="relative rounded-3xl border border-indigo-500/20 bg-indigo-950/10 backdrop-blur-xl p-8 md:p-12 overflow-hidden shadow-glow">
              
              {/* Accent top light */}
              <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-indigo-500 to-transparent" />

              {/* Quote icon watermark */}
              <Quote className="absolute top-8 right-8 w-24 h-24 text-indigo-500/5 rotate-12 pointer-events-none" />

              {/* Speech soundwave frequency visualizer */}
              <div className="flex items-center gap-1 mb-8 border-b border-white/5 pb-6">
                <span className="text-[10px] font-mono text-slate-500 uppercase mr-3">Frequency Match</span>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map((bar) => (
                  <div 
                    key={bar}
                    className="w-0.5 bg-indigo-400/80 rounded-full animate-[soundBar_0.8s_ease-in-out_infinite_alternate]"
                    style={{ 
                      height: `${Math.random() * 20 + 4}px`,
                      animationDelay: `${bar * 0.05}s`
                    }}
                  />
                ))}
              </div>

              {/* Testimonial Quote */}
              <p className="text-lg md:text-xl font-light text-slate-200 leading-relaxed mb-8 relative z-10 italic">
                "{testimonials[activeTab].quote}"
              </p>

              {/* Author Info */}
              <div className="flex items-center gap-4 border-t border-white/5 pt-6">
                {/* Hologram Avatar circle */}
                <div className="w-12 h-12 rounded-full border border-indigo-500/30 bg-indigo-500/10 flex items-center justify-center font-heading font-bold text-indigo-400 relative">
                  <span className="absolute inset-0 rounded-full bg-indigo-500/20 animate-ping" />
                  {testimonials[activeTab].avatar}
                </div>
                
                <div className="flex flex-col">
                  <span className="text-sm font-heading font-extrabold text-white">{testimonials[activeTab].name}</span>
                  <span className="text-xs text-indigo-400/80 font-mono mt-0.5">{testimonials[activeTab].role}</span>
                </div>
              </div>

            </div>
          </TiltCard>

        </div>

      </div>

      <style>{`
        @keyframes soundBar {
          0% { transform: scaleY(0.4); }
          100% { transform: scaleY(1.4); }
        }
      `}</style>
    </section>
  );
}
