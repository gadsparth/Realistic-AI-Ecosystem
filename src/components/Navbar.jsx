import { useState, useEffect } from 'react';
import { Cpu } from 'lucide-react';
import MagneticButton from './MagneticButton';

export default function Navbar() {
  const [time, setTime] = useState('');
  const [activeSection, setActiveSection] = useState('hero');

  // Sci-fi Clock updater
  useEffect(() => {
    const updateTime = () => {
      const date = new Date();
      setTime(date.toLocaleTimeString('en-US', { hour12: false }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Monitor active scroll section
  useEffect(() => {
    const sections = ['hero', 'services', 'agentic', 'automation', 'webdev', 'appdev', 'portfolio', 'process', 'contact'];
    
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight / 3;
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { label: 'Services', id: 'services' },
    { label: 'Agentic AI', id: 'agentic' },
    { label: 'Workflows', id: 'automation' },
    { label: 'UI Lab', id: 'webdev' },
    { label: 'Portfolio', id: 'portfolio' },
    { label: 'Contact', id: 'contact' }
  ];

  return (
    <nav className="fixed top-6 left-0 right-0 z-50 px-4 md:px-8 max-w-6xl mx-auto flex items-center justify-between py-3 px-6 rounded-full border border-white/10 bg-black/45 backdrop-blur-xl shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]">
      {/* Brand logo */}
      <div 
        onClick={() => scrollToSection('hero')} 
        className="flex items-center gap-2 cursor-pointer font-heading font-extrabold text-lg text-white tracking-wider hover:opacity-85 transition-opacity"
      >
        <div className="p-1.5 rounded-lg bg-gradient-to-tr from-indigo-500 to-cyan-500 shadow-glow flex items-center justify-center">
          <Cpu className="w-4 h-4 text-white animate-pulse" />
        </div>
        <span>AETHERIA</span>
      </div>

      {/* Nav links */}
      <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
        {navLinks.map((link) => (
          <button
            key={link.id}
            onClick={() => scrollToSection(link.id)}
            className={`cursor-pointer hover:text-white transition-colors duration-250 relative py-1 px-1.5 ${
              activeSection === link.id ? 'text-white' : 'text-slate-400'
            }`}
          >
            {link.label}
            {activeSection === link.id && (
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-full" />
            )}
          </button>
        ))}
      </div>

      {/* System info & CTA */}
      <div className="flex items-center gap-4">
        {/* Time display */}
        <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-md border border-white/5 bg-white/5 font-mono text-xs text-indigo-400 font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
          <span>SYS:{time}</span>
        </div>

        {/* Action Button */}
        <MagneticButton
          onClick={() => scrollToSection('contact')}
          className="px-5 py-2 text-xs font-bold text-white rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] shadow-md transition-shadow"
        >
          Initialize Sync
        </MagneticButton>
      </div>
    </nav>
  );
}
