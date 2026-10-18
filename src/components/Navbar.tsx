import React, { useState, useEffect } from 'react';
import { Cpu, ShieldCheck, Terminal, Menu, X, ArrowUpRight } from 'lucide-react';
import { playMechanicalClick } from '../utils/soundEffects';

interface NavbarProps {
  onReserveClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onReserveClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Overview', href: '#overview' },
    { label: 'Neural Core', href: '#neural-core' },
    { label: 'Exploded View', href: '#engineering' },
    { label: 'Craftsmanship', href: '#craftsmanship' },
    { label: 'Specifications', href: '#specs' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-aether-950/85 backdrop-blur-md border-b border-white/[0.06] py-3 shadow-2xl'
          : 'bg-transparent border-b border-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo & System Tag */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded-sm bg-neutral-950 border border-neutral-700 flex items-center justify-center relative overflow-hidden group-hover:border-aether-amber transition-colors">
              <div className="w-2.5 h-2.5 rounded-sm bg-aether-amber shadow-[0_0_8px_#f59e0b]" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg tracking-widest text-white group-hover:text-aether-amber transition-colors">
                AETHER<span className="text-aether-amber font-mono text-sm ml-0.5">·01</span>
              </span>
              <span className="font-mono text-[9px] tracking-wider text-neutral-400 uppercase">
                Autonomous Cognition
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-mono text-xs uppercase tracking-wider text-neutral-400 hover:text-white transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-aether-amber hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action & Status */}
          <div className="hidden lg:flex items-center gap-6">
            <div className="flex items-center gap-2 px-2.5 py-1 rounded-sm bg-neutral-950 border border-neutral-800 font-mono text-[11px] text-neutral-400">
              <span className="w-1.5 h-1.5 bg-emerald-500 animate-pulse" />
              <span className="text-neutral-300">CORE ONLINE</span>
              <span className="text-neutral-600">|</span>
              <span className="text-aether-amber">1.2ms</span>
            </div>

            <button
              onClick={() => {
                playMechanicalClick(2000, 0.03);
                onReserveClick();
              }}
              className="px-5 py-2 bg-neutral-950 hover:bg-neutral-900 border border-neutral-700 hover:border-aether-amber text-white font-mono text-xs uppercase tracking-wider rounded-sm transition-all duration-150 flex items-center gap-2 cursor-pointer active:translate-y-0.5"
            >
              <span>Reserve Allocation</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-aether-amber" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={onReserveClick}
              className="px-3 py-1.5 bg-aether-amber/10 border border-aether-amber/40 text-aether-amber font-mono text-[11px] uppercase tracking-wider rounded-sm cursor-pointer"
            >
              Reserve
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-aether-slate hover:text-white border border-white/10 rounded cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-aether-950/95 backdrop-blur-xl border-b border-white/10 px-6 py-6 transition-all">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-mono text-sm tracking-wider uppercase text-neutral-300 hover:text-aether-amber py-2 border-b border-white/[0.04]"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 flex items-center justify-between font-mono text-xs text-neutral-400">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                SYSTEM READY
              </span>
              <span className="text-aether-amber">SYS.VER // 4.8.2</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
