import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { playMechanicalClick } from '../utils/soundEffects';

export const RoboticBackToTop: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isLaunching, setIsLaunching] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentProgress = totalScroll > 0 ? (window.scrollY / totalScroll) * 100 : 0;
      setScrollProgress(currentProgress);
      setIsVisible(window.scrollY > 320);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    setIsLaunching(true);
    playMechanicalClick(2400, 0.04);
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
    setTimeout(() => {
      setIsLaunching(false);
    }, 800);
  };

  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (scrollProgress / 100) * circumference;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.7, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: 20 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="fixed bottom-6 right-4 sm:bottom-11 sm:right-7 z-50 flex flex-col items-center group select-none"
        >
          {/* Tooltip on Hover (Desktop Only) */}
          <div className="hidden sm:flex absolute bottom-full right-0 mb-3 opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-200 flex-col items-end">
            <div className="px-2.5 py-1 bg-black/90 border border-aether-amber/40 rounded-sm font-mono text-[9px] uppercase tracking-wider text-aether-amber whitespace-nowrap shadow-xl backdrop-blur-md">
              RETURN TO SUMMIT
            </div>
            <div className="w-1.5 h-1.5 bg-aether-amber/40 rotate-45 -mt-0.5 mr-[25px]" />
          </div>

          {/* Main Robotic Interactive Button */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            className="relative w-14 h-14 rounded-full bg-neutral-950/90 border border-white/20 hover:border-aether-amber shadow-[0_4px_30px_rgba(0,0,0,0.8)] hover:shadow-[0_0_25px_rgba(245,158,11,0.4)] flex items-center justify-center cursor-pointer backdrop-blur-md overflow-hidden group/btn transition-colors"
            aria-label="Return to top"
          >
            {/* SVG Circular Scroll Progress Ring */}
            <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none">
              <circle
                cx="28"
                cy="28"
                r={radius}
                className="stroke-neutral-800"
                strokeWidth="2"
                fill="transparent"
              />
              <circle
                cx="28"
                cy="28"
                r={radius}
                className="stroke-aether-amber transition-all duration-150"
                strokeWidth="2.5"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="transparent"
              />
            </svg>

            {/* Ambient Optical Core Glow */}
            <div className="absolute inset-2 rounded-full bg-aether-amber/10 blur-sm group-hover/btn:bg-aether-amber/25 transition-colors" />

            {/* Custom High-Precision Robotic Android Head & Upward Thruster Icon */}
            <motion.svg
              animate={isLaunching ? { y: -28, opacity: [1, 0] } : { y: 0, opacity: 1 }}
              transition={{ duration: 0.5, ease: 'easeIn' }}
              viewBox="0 0 32 32"
              className="w-7 h-7 relative z-10 transition-transform group-hover/btn:-translate-y-0.5"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Outer Cranial Armor Plate */}
              <path
                d="M10 9C10 5.68629 12.6863 3 16 3C19.3137 3 22 5.68629 22 9V17C22 20.3137 19.3137 23 16 23C12.6863 23 10 20.3137 10 17V9Z"
                className="stroke-neutral-300 group-hover/btn:stroke-white transition-colors"
                strokeWidth="1.6"
              />

              {/* Forehead Micro-Sensor Bar */}
              <line
                x1="13"
                y1="6"
                x2="19"
                y2="6"
                className="stroke-neutral-500 group-hover/btn:stroke-aether-amber transition-colors"
                strokeWidth="1.2"
                strokeLinecap="round"
              />

              {/* Illuminated Bionic Eye Visor */}
              <rect
                x="12"
                y="10.5"
                width="8"
                height="2.5"
                rx="1"
                className="fill-aether-cyan group-hover/btn:fill-cyan-300 transition-colors shadow-[0_0_8px_#06b6d4]"
              />

              {/* Temple Core Nodes */}
              <circle cx="8.5" cy="12" r="1.5" className="fill-aether-amber" />
              <circle cx="23.5" cy="12" r="1.5" className="fill-aether-amber" />

              {/* Mechanical Cervical Collar */}
              <path
                d="M13 23.5L12 28M19 23.5L20 28"
                className="stroke-neutral-500 group-hover/btn:stroke-neutral-300 transition-colors"
                strokeWidth="1.4"
                strokeLinecap="round"
              />

              {/* Upward Propulsion Thrust Arrow */}
              <path
                d="M16 27L16 24M14 26L16 24L18 26"
                className="stroke-aether-amber"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.svg>

            {/* Launch Thruster Particle Spark */}
            {isLaunching && (
              <motion.div
                initial={{ opacity: 1, scale: 0.5, y: 0 }}
                animate={{ opacity: 0, scale: 1.8, y: 15 }}
                className="absolute bottom-2 w-2 h-2 rounded-full bg-aether-amber shadow-[0_0_12px_#f59e0b]"
              />
            )}
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
