import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const glow = glowRef.current;
    if (!cursor || !glow) return;

    // Use GSAP quickSetter for 60fps cursor movements without triggering React re-renders
    const cursorSetX = gsap.quickSetter(cursor, "x", "px");
    const cursorSetY = gsap.quickSetter(cursor, "y", "px");
    const glowSetX = gsap.quickSetter(glow, "x", "px");
    const glowSetY = gsap.quickSetter(glow, "y", "px");

    const onMouseMove = (e) => {
      cursorSetX(e.clientX - 4);
      cursorSetY(e.clientY - 4);
      
      // Delay the outer glow slightly to create a smooth trail
      gsap.to(glow, {
        x: e.clientX - 20,
        y: e.clientY - 20,
        duration: 0.3,
        ease: "power3.out",
        overwrite: "auto"
      });
    };

    window.addEventListener('mousemove', onMouseMove);

    const onMouseEnterInteractive = () => {
      gsap.to(cursor, { scale: 3, backgroundColor: '#0ea5e9', duration: 0.25 });
      gsap.to(glow, { scale: 1.4, borderColor: '#0ea5e9', backgroundColor: 'rgba(14,165,233,0.06)', duration: 0.25 });
    };

    const onMouseLeaveInteractive = () => {
      gsap.to(cursor, { scale: 1, backgroundColor: '#ffffff', duration: 0.25 });
      gsap.to(glow, { scale: 1, borderColor: 'rgba(255,255,255,0.2)', backgroundColor: 'transparent', duration: 0.25 });
    };

    const updateInteractiveElements = () => {
      const interactives = document.querySelectorAll('button, a, [role="button"], input, textarea, select, .interactive-card');
      interactives.forEach(el => {
        el.addEventListener('mouseenter', onMouseEnterInteractive);
        el.addEventListener('mouseleave', onMouseLeaveInteractive);
      });
    };

    updateInteractiveElements();
    
    // Watch for dynamic elements rendering on screen
    const observer = new MutationObserver(updateInteractiveElements);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      observer.disconnect();
      const interactives = document.querySelectorAll('button, a, [role="button"], input, textarea, select, .interactive-card');
      interactives.forEach(el => {
        el.removeEventListener('mouseenter', onMouseEnterInteractive);
        el.removeEventListener('mouseleave', onMouseLeaveInteractive);
      });
    };
  }, []);

  return (
    <>
      {/* Small interactive center dot */}
      <div 
        ref={cursorRef} 
        className="fixed top-0 left-0 w-2 h-2 bg-white rounded-full pointer-events-none z-[9999] mix-blend-difference"
      />
      {/* Lagging magnetic glow ring */}
      <div 
        ref={glowRef} 
        className="fixed top-0 left-0 w-10 h-10 border border-white/20 rounded-full pointer-events-none z-[9998] transition-colors duration-300 hidden md:block"
      />
    </>
  );
}
