import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import BackgroundSystem from './components/BackgroundSystem';
import PipelineConnector from './components/PipelineConnector';

import Hero from './components/Hero';
import Services from './components/Services';
import AgenticAI from './components/AgenticAI';
import AutomationWorkflow from './components/AutomationWorkflow';
import WebDevShowcase from './components/WebDevShowcase';
import AppDevShowcase from './components/AppDevShowcase';
import Portfolio from './components/Portfolio';
import Process from './components/Process';
import StatsAndTestimonials from './components/StatsAndTestimonials';
import Contact from './components/Contact';

export default function App() {
  useEffect(() => {
    // Register GSAP plugins
    gsap.registerPlugin(ScrollTrigger);

    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    });

    // Link Lenis scroll progress into GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    // Add Lenis to GSAP ticker
    const gsapTicker = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(gsapTicker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(gsapTicker);
    };
  }, []);

  return (
    <>
      {/* 1. Global Interactivity */}
      <CustomCursor />
      <BackgroundSystem />
      <Navbar />

      {/* 2. Scroll Sections and Connectors */}
      <main className="relative overflow-hidden w-full">
        {/* Section 01: Hero */}
        <Hero />
        
        {/* Section 02: Services */}
        <Services />
        <PipelineConnector height={150} pulseDelay={0} />

        {/* Section 03: Agentic AI */}
        <AgenticAI />
        <PipelineConnector height={150} pulseDelay={0.5} />

        {/* Section 04: Workflows */}
        <AutomationWorkflow />
        <PipelineConnector height={150} pulseDelay={1.0} />

        {/* Section 05: Web Showcase */}
        <WebDevShowcase />
        <PipelineConnector height={150} pulseDelay={0.2} />

        {/* Section 06: App Showcase */}
        <AppDevShowcase />
        <PipelineConnector height={150} pulseDelay={0.7} />

        {/* Section 07: Portfolio */}
        <Portfolio />
        <PipelineConnector height={150} pulseDelay={1.2} />

        {/* Section 08: Process steps */}
        <Process />
        <PipelineConnector height={150} pulseDelay={0.4} />

        {/* Section 09: Stats & Testimonials */}
        <StatsAndTestimonials />

        {/* Section 10: Contact terminal connection */}
        <Contact />
      </main>

      {/* Footer copyright node */}
      <footer className="w-full bg-[#030303] border-t border-white/5 py-8 text-center text-xs font-mono text-slate-600">
        <span>© {new Date().getFullYear()} AETHERIA COGNITIVE SYSTEMS INC. ALL RIGHTS RESERVED.</span>
      </footer>
    </>
  );
}
