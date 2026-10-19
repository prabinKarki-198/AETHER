import React from 'react';
import { ShieldCheck, Cpu, Terminal, ArrowUp, Globe2, Radio } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black border-t border-white/10 text-neutral-400 py-16 relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/[0.08]">
          
          {/* Brand & Manifesto */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-7 h-7 rounded-sm bg-neutral-900 border border-aether-amber/40 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-aether-amber shadow-[0_0_8px_#f59e0b]" />
              </div>
              <span className="font-display font-bold text-xl tracking-wider text-white">
                AETHER<span className="text-aether-amber font-mono text-sm ml-0.5">·01</span>
              </span>
            </div>
            
            <p className="font-sans text-sm text-neutral-400 max-w-sm leading-relaxed mb-6">
              Next-generation autonomous cognitive humanoid architecture. Pioneering the threshold between synthetic silicon neural processing and compliant real-world physical actuation.
            </p>

            <div className="flex items-center gap-2 font-mono text-xs text-neutral-500">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>GLOBAL RECEPTOR NETWORK: SYNCHRONIZED</span>
            </div>
          </div>

          {/* Technical Links */}
          <div className="md:col-span-2">
            <div className="font-mono text-xs uppercase tracking-widest text-white mb-4">
              Architecture
            </div>
            <ul className="space-y-2.5 font-mono text-xs text-neutral-400">
              <li><a href="#overview" className="hover:text-aether-amber transition-colors">Overview</a></li>
              <li><a href="#neural-core" className="hover:text-aether-amber transition-colors">Neural Core</a></li>
              <li><a href="#engineering" className="hover:text-aether-amber transition-colors">Exploded View</a></li>
              <li><a href="#craftsmanship" className="hover:text-aether-amber transition-colors">Metallurgy</a></li>
              <li><a href="#specs" className="hover:text-aether-amber transition-colors">Datasheet</a></li>
            </ul>
          </div>

          {/* Research & Compliance */}
          <div className="md:col-span-3">
            <div className="font-mono text-xs uppercase tracking-widest text-white mb-4">
              Standards & Safety
            </div>
            <ul className="space-y-2.5 font-mono text-xs text-neutral-400">
              <li className="flex items-center gap-2">
                <span className="text-aether-amber">✓</span> ISO 10218-1 Industrial Safety
              </li>
              <li className="flex items-center gap-2">
                <span className="text-aether-amber">✓</span> ISO 13849 Category 4 / PL e
              </li>
              <li className="flex items-center gap-2">
                <span className="text-aether-amber">✓</span> AS9100D Aerospace Tolerance
              </li>
              <li className="flex items-center gap-2">
                <span className="text-aether-amber">✓</span> NIST Cybersecurity Framework
              </li>
            </ul>
          </div>

          {/* Quick Back to Top */}
          <div className="md:col-span-2 flex flex-col justify-between items-start md:items-end">
            <button
              onClick={scrollToTop}
              className="p-3 rounded-sm bg-neutral-900 border border-white/10 hover:border-aether-amber text-neutral-400 hover:text-white transition-all flex items-center gap-2.5 font-mono text-xs cursor-pointer group"
            >
              <span>Return to Top</span>
              {/* Robotic Head Mini Icon */}
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-neutral-400 group-hover:stroke-aether-amber transition-colors">
                <path d="M7 6C7 4.34315 8.34315 3 10 3H14C15.6569 3 17 4.34315 17 6V15C17 16.6569 15.6569 18 14 18H10C8.34315 18 7 16.6569 7 15V6Z" strokeWidth="1.6" />
                <rect x="9" y="8" width="6" height="2" rx="0.5" className="fill-aether-cyan" />
                <path d="M10 18L9 21M14 18L15 21" strokeWidth="1.4" strokeLinecap="round" />
                <path d="M12 21L12 18M10.5 19.5L12 18L13.5 19.5" className="stroke-aether-amber" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div className="font-mono text-[10px] text-neutral-600 mt-6 md:mt-0 text-left md:text-right">
              <div>LAT // 37.7749° N</div>
              <div>LABS: SF · TOKYO · ZURICH</div>
            </div>
          </div>

        </div>

        {/* Bottom Legal / Patent Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-neutral-500 text-center sm:text-left">
          <div>
            © 2026 AETHER ROBOTICS CORP. ALL RIGHTS RESERVED. PATENTS PENDING WORLDWIDE.
          </div>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-6 gap-y-2">
            <span className="hover:text-neutral-400 cursor-pointer">PRIVACY PROTOCOL</span>
            <span className="hover:text-neutral-400 cursor-pointer">TERMS OF ALLOCATION</span>
            <span className="hover:text-neutral-400 cursor-pointer">SECURITY DISCLOSURE</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
