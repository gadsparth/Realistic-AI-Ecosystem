import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function PipelineConnector({ height = 140, pulseDelay = 0 }) {
  const pulseRef = useRef(null);

  useEffect(() => {
    const pulse = pulseRef.current;
    if (!pulse) return;

    // Direct loop animation of the light node running top to bottom
    const anim = gsap.to(pulse, {
      y: height,
      duration: 2.2,
      repeat: -1,
      ease: "none",
      delay: pulseDelay
    });

    return () => {
      anim.kill();
    };
  }, [height, pulseDelay]);

  return (
    <div className="relative w-full flex justify-center pointer-events-none" style={{ height }}>
      <svg className="w-10 h-full overflow-visible" viewBox={`0 0 40 ${height}`} fill="none">
        {/* Decorative ambient path */}
        <path
          d={`M20,0 L20,${height}`}
          stroke="#1e1b4b"
          strokeWidth="6"
          strokeLinecap="round"
          className="opacity-20"
        />
        {/* Glow pipeline path */}
        <path
          d={`M20,0 L20,${height}`}
          stroke="url(#connector-grad)"
          strokeWidth="2.5"
          strokeDasharray="8 6"
          strokeLinecap="round"
          className="opacity-75"
        />
        {/* Flowing particle circle */}
        <circle
          ref={pulseRef}
          cx="20"
          cy="0"
          r="4.5"
          fill="#38bdf8"
          className="shadow-[0_0_15px_#38bdf8]"
          style={{ filter: 'drop-shadow(0 0 8px #38bdf8)' }}
        />
        
        <defs>
          <linearGradient id="connector-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c084fc" />
            <stop offset="50%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
