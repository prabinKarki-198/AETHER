import React, { useState } from 'react';
import { 
  ArrowDown, 
  Cpu, 
  Activity, 
  Disc3, 
  Shield, 
  Sparkles, 
  Eye, 
  Radio, 
  Compass, 
  Zap, 
  Layers, 
  Scan, 
  Crosshair,
  Maximize2 
} from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { SynapticCanvas } from './SynapticCanvas';
import { playMechanicalClick, playServoHum } from '../utils/soundEffects';

interface HeroProps {
  onExploreEngineering: () => void;
  onReserveClick: () => void;
}

interface Hotspot {
  id: string;
  name: string;
  category: string;
  telemetry: string;
  detail: string;
  x: number; // Exact percentage coordinates on robot.png (1024x596)
  y: number;
  badgeAlign: 'left' | 'right';
  color: 'amber' | 'cyan';
}

const HERO_HOTSPOTS: Hotspot[] = [
  {
    id: 'temple-core',
    name: 'TEMPLE OPTICAL CORE',
    category: 'SYNAPTIC TRANSCEIVER',
    telemetry: '820 THz // 99.98% SYNC',
    detail: 'Concentric ring optical transceiver monitoring motor flux and cranial neural compute state.',
    x: 73.5,
    y: 19.5,
    badgeAlign: 'left',
    color: 'amber',
  },
  {
    id: 'optical-sensor',
    name: 'BIONIC OPTIC ARRAY',
    category: 'FOVEATED PERCEPTION',
    telemetry: '144 dB HDR // 120 FPS',
    detail: 'Binocular multi-spectral depth & RGB-IR sensor with real-time stereoscopic parallax.',
    x: 61.0,
    y: 27.5,
    badgeAlign: 'left',
    color: 'cyan',
  },
  {
    id: 'tactile-hand',
    name: 'TACTILE MICRO-SERVOS',
    category: 'COMPLIANT IMPEDANCE',
    telemetry: '0.01N // 10 kHz SAMPLING',
    detail: '16 DoF harmonic phalange servos with sub-milliradian tactile sensitivity feedback.',
    x: 57.8,
    y: 57.0,
    badgeAlign: 'left',
    color: 'cyan',
  },
  {
    id: 'carbon-shoulder',
    name: 'TORAY T1000 ASSEMBLY',
    category: 'BALLISTIC COMPOSITE',
    telemetry: '7,060 MPa // AS9100D',
    detail: 'Autoclave-cured 2x2 twill carbon weave shoulder spar with embedded bus architecture.',
    x: 80.5,
    y: 80.0,
    badgeAlign: 'left',
    color: 'amber',
  },
];

export const Hero: React.FC<HeroProps> = ({ onExploreEngineering, onReserveClick }) => {
  const [sensorMode, setSensorMode] = useState<'optical' | 'thermal' | 'lattice'>('optical');
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);
  const [showAllLandmarks, setShowAllLandmarks] = useState(true);

  const selectedHotspot = HERO_HOTSPOTS.find((h) => h.id === activeHotspot);
  const selectedIndex = HERO_HOTSPOTS.findIndex((h) => h.id === activeHotspot);

  // Framer Motion 3D Tilt Spring Physics
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 120 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section 
      id="overview"
      className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden bg-aether-950 bg-grid-tech"
    >
      {/* 3D Interactive Synaptic Canvas in Background */}
      <SynapticCanvas />

      {/* Cinematic Studio Lighting Backdrops */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-aether-amber/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/4 w-[400px] h-[400px] bg-aether-cyan/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 bg-radial-vignette pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 xl:gap-12 items-center">
          
          {/* Left Column: Narrative & Engineering Credibility (6 Columns) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center lg:pr-4"
          >
            
            {/* Architectural Classification Datum (Strictly Single Line, Zero Awkward Wrapping) */}
            <div className="flex items-center gap-2.5 sm:gap-3 font-mono text-[10px] sm:text-[11px] tracking-wider text-neutral-400 uppercase mb-6 sm:mb-8 whitespace-nowrap">
              <span className="text-aether-amber font-bold shrink-0">[ SPEC // AE-01 ]</span>
              <span className="w-4 sm:w-6 h-px bg-neutral-800 shrink-0" />
              <span className="shrink-0 text-neutral-300">AUTONOMOUS COGNITIVE HUMANOID</span>
              <span className="text-neutral-600 hidden xl:inline shrink-0">// REV 2.4</span>
            </div>

            {/* Monumental Monolithic Headline (Sized with generous clearance to prevent any viewport overlap) */}
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-4xl xl:text-[2.85rem] 2xl:text-[3.6rem] tracking-tight text-white uppercase leading-[0.96] mb-8">
              BEYOND<br />
              AUTOMATION.<br />
              <span className="text-aether-amber">PURE COGNITION.</span>
            </h1>

            {/* Precision Engineering Narrative (Concrete mechatronics copy, zero generic buzzwords) */}
            <p className="text-base sm:text-lg text-neutral-300 font-sans max-w-xl leading-relaxed mb-10">
              AETHER-01 executes localized physical reasoning without cloud latency or offload dependencies. Engineered with an on-device cryo-annealed neuromorphic lattice and 52 harmonic brushless axes, it models causal physics, dynamic contact compliance, and autonomous spatial trajectory planning at 1,000 Hz.
            </p>

            {/* Integrated Monolithic Telemetry Datum Array (Replaces 3-box SaaS icon row with unified hardware instrument) */}
            <div className="grid grid-cols-3 divide-x divide-white/10 border border-white/10 rounded-sm bg-neutral-950/90 max-w-lg mb-10 shadow-2xl">
              <div className="p-2.5 sm:p-4">
                <div className="font-mono text-[9px] sm:text-[10px] text-neutral-400 uppercase tracking-widest mb-1 sm:mb-1.5">
                  COMPUTE
                </div>
                <div className="font-mono text-base sm:text-2xl font-bold text-white">
                  4.8 <span className="text-[10px] sm:text-xs font-normal text-neutral-400">PFLOPS</span>
                </div>
                <div className="font-mono text-[8px] sm:text-[9px] text-neutral-400 mt-0.5 sm:mt-1 truncate">Neuromorphic Lattice</div>
              </div>

              <div className="p-2.5 sm:p-4">
                <div className="font-mono text-[9px] sm:text-[10px] text-neutral-400 uppercase tracking-widest mb-1 sm:mb-1.5">
                  ACTUATION
                </div>
                <div className="font-mono text-base sm:text-2xl font-bold text-white">
                  52 <span className="text-[10px] sm:text-xs font-normal text-neutral-400">DoF</span>
                </div>
                <div className="font-mono text-[8px] sm:text-[9px] text-neutral-400 mt-0.5 sm:mt-1 truncate">Harmonic Servos</div>
              </div>

              <div className="p-2.5 sm:p-4">
                <div className="font-mono text-[9px] sm:text-[10px] text-neutral-400 uppercase tracking-widest mb-1 sm:mb-1.5">
                  REFLEX
                </div>
                <div className="font-mono text-base sm:text-2xl font-bold text-white">
                  1.2 <span className="text-[10px] sm:text-xs font-normal text-neutral-400">ms</span>
                </div>
                <div className="font-mono text-[8px] sm:text-[9px] text-neutral-400 mt-0.5 sm:mt-1 truncate">Sub-Synaptic Loop</div>
              </div>
            </div>

            {/* High-Precision Industrial CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <motion.button
                onClick={onReserveClick}
                whileTap={{ scale: 0.98 }}
                className="px-7 py-3.5 bg-aether-amber hover:bg-amber-400 text-black font-mono font-bold text-xs uppercase tracking-wider transition-colors duration-150 flex items-center justify-center gap-2.5 cursor-pointer shadow-[0_0_25px_rgba(245,158,11,0.3)] active:translate-y-0.5"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-black" />
                <span>COMMISSION BATCH 01 ALLOCATION</span>
              </motion.button>

              <motion.button
                onClick={onExploreEngineering}
                whileTap={{ scale: 0.98 }}
                className="px-6 py-3.5 bg-neutral-900 border border-neutral-700 hover:border-white text-white font-mono text-xs uppercase tracking-wider transition-colors duration-150 flex items-center justify-center gap-2 cursor-pointer active:translate-y-0.5"
              >
                <span>INSPECT DECONSTRUCTION</span>
                <ArrowDown className="w-3.5 h-3.5 text-aether-amber" />
              </motion.button>
            </div>

          </motion.div>

          {/* Right Column: Hero Visual & Robot Silhouette Presentation (6 Columns, Right-Anchored, Widescreen) */}
          <div 
            className="lg:col-span-6 relative flex items-center justify-center lg:justify-end"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            {/* Ambient Optical Halo matching the robot's circular glowing core */}
            <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full border border-aether-amber/30 pointer-events-none animate-radar-sweep" />
            <div className="absolute w-80 h-80 sm:w-[440px] sm:h-[440px] rounded-full border border-white/5 pointer-events-none" />
            <div className="absolute w-48 h-48 rounded-full bg-aether-amber/20 blur-3xl pointer-events-none animate-pulse-subtle" />

            {/* 3D Motion Container with Spring Perspective (Wider Width & Sleeker Horizontal Footprint) */}
            <motion.div 
              style={{
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }}
              className="relative w-full max-w-2xl lg:max-w-[560px] xl:max-w-[620px] 2xl:max-w-[660px] mx-auto lg:ml-auto lg:mr-0"
            >
              {/* Technical Framing Box - Solid Obsidian with Hairline CNC Border */}
              <div className="relative p-2 rounded-sm bg-[#060609] border border-neutral-800 shadow-[0_25px_60px_rgba(0,0,0,0.95)]">
                <div className="hud-corner-tl" />
                <div className="hud-corner-tr" />
                <div className="hud-corner-bl" />
                <div className="hud-corner-br" />

                {/* Top Control Header: Multi-Spectrum Filter Selector & Landmark Toggle (Responsive Wrap) */}
                <div className="flex flex-wrap items-center justify-between px-3 sm:px-3.5 py-1.5 sm:py-2 border-b border-white/[0.08] font-mono text-[10px] text-neutral-400 gap-y-2 gap-x-3 bg-black/60">
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="w-1.5 h-1.5 bg-aether-amber shrink-0 animate-pulse" />
                    <span className="text-white font-semibold tracking-wider text-[10px] whitespace-nowrap">DIAGNOSTIC VIEWPORT</span>
                  </div>

                  {/* Mode & Landmark Toggles (Exact Original Sizing, Wraps Cleanly on Narrow Screens) */}
                  <div className="flex items-center gap-1.5 shrink-0 flex-wrap">
                    <button
                      onClick={() => {
                        playMechanicalClick(2100, 0.03);
                        setShowAllLandmarks(!showAllLandmarks);
                      }}
                      className={`px-2 py-0.5 rounded text-[9px] uppercase tracking-wider border transition-colors cursor-pointer flex items-center gap-1 active:translate-y-0.5 whitespace-nowrap shrink-0 ${
                        showAllLandmarks
                          ? 'bg-aether-amber/20 border-aether-amber/60 text-aether-amber'
                          : 'bg-black/40 border-white/10 text-neutral-400 hover:text-white'
                      }`}
                    >
                      <Crosshair className="w-2.5 h-2.5 shrink-0" />
                      <span className="whitespace-nowrap">{showAllLandmarks ? 'HUD RETICLES ON' : 'HUD RETICLES OFF'}</span>
                    </button>

                    <div className="flex items-center gap-0.5 bg-black/60 p-0.5 rounded border border-white/10 shrink-0">
                      <button
                        onClick={() => {
                          playMechanicalClick(1800, 0.02);
                          setSensorMode('optical');
                        }}
                        className={`px-2 py-0.5 rounded text-[9px] uppercase tracking-wider transition-colors cursor-pointer active:translate-y-0.5 whitespace-nowrap ${
                          sensorMode === 'optical'
                            ? 'bg-aether-amber text-black font-bold'
                            : 'text-neutral-400 hover:text-white'
                        }`}
                      >
                        OPTICAL
                      </button>
                      <button
                        onClick={() => {
                          playMechanicalClick(1600, 0.02);
                          setSensorMode('thermal');
                        }}
                        className={`px-2 py-0.5 rounded text-[9px] uppercase tracking-wider transition-colors cursor-pointer active:translate-y-0.5 whitespace-nowrap ${
                          sensorMode === 'thermal'
                            ? 'bg-amber-500 text-black font-bold'
                            : 'text-neutral-400 hover:text-white'
                        }`}
                      >
                        THERMAL
                      </button>
                      <button
                        onClick={() => {
                          playMechanicalClick(2400, 0.02);
                          setSensorMode('lattice');
                        }}
                        className={`px-2 py-0.5 rounded text-[9px] uppercase tracking-wider transition-colors cursor-pointer active:translate-y-0.5 whitespace-nowrap ${
                          sensorMode === 'lattice'
                            ? 'bg-aether-cyan text-black font-bold'
                            : 'text-neutral-400 hover:text-white'
                        }`}
                      >
                        NEURAL
                      </button>
                    </div>
                  </div>
                </div>

                {/* Expanded Height Viewport Ratio (+75px Height for Commanding Presence) */}
                <div className="relative w-full aspect-[1024/625] min-h-[250px] sm:min-h-0 overflow-hidden bg-black/95 flex items-center justify-center select-none group">
                  
                  {/* Base Product Image */}
                  <img
                    src="/assets/robot/robot.png"
                    alt="AETHER-01 Autonomous Cognitive Humanoid Robot"
                    className={`w-full h-full object-cover object-center filter transition-all duration-500 ${
                      sensorMode === 'thermal'
                        ? 'hue-rotate-[-30deg] contrast-150 saturate-200'
                        : sensorMode === 'lattice'
                        ? 'contrast-125 saturate-50 brightness-95'
                        : 'drop-shadow-[0_20px_50px_rgba(0,0,0,0.95)]'
                    }`}
                    loading="eager"
                  />

                  {/* Animated Sweeping Laser Line across the Robot Viewport */}
                  <motion.div
                    animate={{
                      top: ['0%', '100%', '0%'],
                      opacity: [0.3, 0.7, 0.3],
                    }}
                    transition={{
                      duration: 6,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-aether-amber/80 to-transparent pointer-events-none z-10 shadow-[0_0_8px_#f59e0b]"
                  />

                  {/* Thermal False-Color Layer if Active */}
                  {sensorMode === 'thermal' && (
                    <div className="absolute inset-0 bg-gradient-to-t from-amber-950/40 via-red-950/20 to-transparent mix-blend-color-dodge pointer-events-none z-10" />
                  )}

                  {/* Neural Lattice Grid if Active */}
                  {sensorMode === 'lattice' && (
                    <div className="absolute inset-0 bg-grid-tech opacity-60 mix-blend-screen pointer-events-none z-10" />
                  )}

                  {/* Subtle Scanlines Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60 pointer-events-none z-10" />

                  {/* Dedicated Holographic Tactical Subsystem Readout (Anchored safely in open left studio space) */}
                  <div className="absolute top-2 left-2 sm:top-3 sm:left-3 z-20 max-w-[170px] xs:max-w-[210px] sm:max-w-none sm:w-64 pointer-events-none">
                    <AnimatePresence mode="wait">
                      {selectedHotspot ? (
                        <motion.div
                          key={selectedHotspot.id}
                          initial={{ opacity: 0, y: 4, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -4, scale: 0.96 }}
                          transition={{ duration: 0.18 }}
                          className={`p-2 sm:p-3 rounded-sm bg-black/95 border backdrop-blur-md shadow-2xl relative ${
                            selectedHotspot.color === 'amber'
                              ? 'border-aether-amber shadow-[0_0_20px_rgba(245,158,11,0.2)]'
                              : 'border-aether-cyan shadow-[0_0_20px_rgba(6,182,212,0.2)]'
                          }`}
                        >
                          <div className="hud-corner-tl" />
                          <div className="hud-corner-br" />

                          <div className="flex items-center justify-between font-mono text-[8px] sm:text-[9px] uppercase tracking-widest text-neutral-400 mb-1">
                            <span className="flex items-center gap-1 sm:gap-1.5 text-neutral-300">
                              <Crosshair className={`w-2.5 h-2.5 ${selectedHotspot.color === 'amber' ? 'text-aether-amber' : 'text-aether-cyan'}`} />
                              <span className="truncate max-w-[80px] xs:max-w-none">{selectedHotspot.category}</span>
                            </span>
                            <span className={`font-bold flex items-center gap-1 ${selectedHotspot.color === 'amber' ? 'text-aether-amber' : 'text-aether-cyan'}`}>
                              <span className={`w-1.5 h-1.5 rounded-full animate-ping ${selectedHotspot.color === 'amber' ? 'bg-aether-amber' : 'bg-aether-cyan'}`} />
                              LIVE // 0{selectedIndex + 1}
                            </span>
                          </div>

                          <div className="font-display font-semibold text-[11px] sm:text-xs text-white leading-tight">
                            {selectedHotspot.name}
                          </div>

                          <p className="font-sans text-[9px] sm:text-[10px] text-neutral-300 leading-tight mt-1 mb-1.5 line-clamp-2 sm:line-clamp-none">
                            {selectedHotspot.detail}
                          </p>

                          <div className={`font-mono text-[8px] sm:text-[9px] p-1 sm:p-1.5 rounded bg-black/80 border flex items-center justify-between ${
                            selectedHotspot.color === 'amber'
                              ? 'border-aether-amber/30 text-amber-300'
                              : 'border-aether-cyan/30 text-cyan-300'
                          }`}>
                            <div className="flex items-center gap-1 sm:gap-1.5">
                              <Activity className="w-2.5 h-2.5 animate-pulse shrink-0" />
                              <span className="truncate">{selectedHotspot.telemetry}</span>
                            </div>
                            <span className="text-[7px] sm:text-[8px] text-neutral-500 uppercase hidden xs:inline">TELEMETRY</span>
                          </div>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="idle"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="p-1.5 sm:p-2.5 rounded-sm bg-black/80 border border-white/10 backdrop-blur-sm"
                        >
                          <div className="flex items-center justify-between font-mono text-[8px] sm:text-[9px] uppercase tracking-widest text-neutral-400">
                            <span className="flex items-center gap-1.5 text-neutral-300">
                              <Disc3 className="w-2.5 h-2.5 text-aether-amber animate-spin shrink-0" />
                              <span className="hidden xs:inline">SYNAPTIC </span>RADAR
                            </span>
                            <span className="text-aether-amber font-semibold">STANDBY</span>
                          </div>
                          <p className="font-mono text-[8px] sm:text-[9px] text-neutral-400 mt-0.5 sm:mt-1">
                            <span className="sm:hidden">TAP RETICLE TO INSPECT</span>
                            <span className="hidden sm:inline">HOVER RETICLE TO INSPECT SUBSYSTEM</span>
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Dynamic Cybernetic Laser Vector tracking active hotspot */}
                  {selectedHotspot && (
                    <svg className="absolute inset-0 w-full h-full pointer-events-none z-15">
                      <line
                        x1="32%"
                        y1="16%"
                        x2={`${selectedHotspot.x}%`}
                        y2={`${selectedHotspot.y}%`}
                        stroke={selectedHotspot.color === 'amber' ? 'rgba(245, 158, 11, 0.7)' : 'rgba(6, 182, 212, 0.7)'}
                        strokeWidth="1.2"
                        strokeDasharray="4 2"
                      />
                      <circle
                        cx={`${selectedHotspot.x}%`}
                        cy={`${selectedHotspot.y}%`}
                        r="14"
                        fill="none"
                        stroke={selectedHotspot.color === 'amber' ? '#f59e0b' : '#06b6d4'}
                        strokeWidth="1"
                        strokeDasharray="2 2"
                        className="animate-spin"
                      />
                    </svg>
                  )}

                  {/* HIGH-PRECISION CYBERNETIC RETICLES */}
                  {showAllLandmarks && HERO_HOTSPOTS.map((hotspot, idx) => {
                    const isSelected = activeHotspot === hotspot.id;
                    const isAmber = hotspot.color === 'amber';
                    const hasSelection = Boolean(activeHotspot);

                    return (
                      <div
                        key={hotspot.id}
                        onMouseEnter={() => {
                          playServoHum(0.04);
                          setActiveHotspot(hotspot.id);
                        }}
                        onMouseLeave={() => setActiveHotspot(null)}
                        onClick={() => {
                          playMechanicalClick(2200, 0.03);
                          setActiveHotspot(isSelected ? null : hotspot.id);
                        }}
                        className={`absolute z-20 cursor-pointer transition-opacity duration-300 ${
                          hasSelection && !isSelected ? 'opacity-35 hover:opacity-100' : 'opacity-100'
                        }`}
                        style={{
                          left: `${hotspot.x}%`,
                          top: `${hotspot.y}%`,
                          transform: 'translate(-50%, -50%)',
                        }}
                      >
                        {/* High-Tech Multi-Ring Cybernetic Reticle */}
                        <div className="relative w-8 h-8 flex items-center justify-center group/reticle">
                          
                          {/* Outer Rotating Segmented Reticle Ring */}
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                            className={`absolute inset-0 rounded-full border border-dashed transition-all duration-300 ${
                              isAmber
                                ? isSelected ? 'border-aether-amber scale-150 shadow-[0_0_15px_#f59e0b]' : 'border-amber-400/60 group-hover/reticle:border-aether-amber group-hover/reticle:scale-125'
                                : isSelected ? 'border-aether-cyan scale-150 shadow-[0_0_15px_#06b6d4]' : 'border-cyan-400/60 group-hover/reticle:border-aether-cyan group-hover/reticle:scale-125'
                            }`}
                          />

                          {/* Pulsing Sonar Ring Wave */}
                          <div className={`absolute inset-0 rounded-full border animate-ping pointer-events-none ${
                            isAmber ? 'border-aether-amber/40' : 'border-aether-cyan/40'
                          }`} />

                          {/* Center Cybernetic Micro-Core */}
                          <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center transition-all duration-300 ${
                            isAmber
                              ? 'bg-aether-amber/40 border border-aether-amber shadow-[0_0_10px_#f59e0b]'
                              : 'bg-aether-cyan/40 border border-aether-cyan shadow-[0_0_10px_#06b6d4]'
                          }`}>
                            <div className={`w-1.5 h-1.5 rounded-full ${
                              isAmber ? 'bg-amber-300' : 'bg-cyan-200'
                            }`} />
                          </div>

                          {/* Micro Crosshair Ticks (N, S, E, W) */}
                          <div className="absolute -top-1 w-0.5 h-1.5 bg-white/70" />
                          <div className="absolute -bottom-1 w-0.5 h-1.5 bg-white/70" />
                          <div className="absolute -left-1 h-0.5 w-1.5 bg-white/70" />
                          <div className="absolute -right-1 h-0.5 w-1.5 bg-white/70" />

                          {/* Micro Index Pill */}
                          <div className="absolute -bottom-3.5 px-1 py-0.2 rounded bg-black/85 border border-white/20 font-mono text-[8px] text-neutral-300 tracking-tighter pointer-events-none">
                            0{idx + 1}
                          </div>
                        </div>

                      </div>
                    );
                  })}

                </div>

                {/* Sub-Viewport Diagnostic Status Bar (Strictly Single Line & Fully Responsive) */}
                <div className="flex items-center justify-between px-2.5 py-1.5 sm:px-3.5 sm:py-2 border-t border-white/[0.08] font-mono text-[9px] sm:text-[10px] text-neutral-400 bg-neutral-950/90 whitespace-nowrap overflow-hidden gap-2">
                  <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                    <div className="flex items-center gap-1 text-neutral-300 shrink-0">
                      <Activity className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-aether-amber animate-pulse shrink-0" />
                      <span className="whitespace-nowrap">PENSIVE POSE</span>
                    </div>
                    <span className="text-neutral-700 shrink-0 hidden sm:inline">|</span>
                    <span className="text-neutral-400 hidden sm:inline whitespace-nowrap shrink-0">52 DoF CALIBRATED</span>
                  </div>

                  {/* Realtime Waveform Equalizer */}
                  <div className="hidden lg:flex items-center gap-1.5 bg-black/60 px-2 py-0.5 rounded border border-white/10 font-mono text-[9px] text-neutral-400 shrink-0">
                    <span className="text-aether-amber font-bold whitespace-nowrap">SYNAPSE FLUX:</span>
                    <div className="flex items-end gap-0.5 h-3 shrink-0">
                      <span className="w-0.5 bg-aether-amber h-2 animate-pulse" />
                      <span className="w-0.5 bg-aether-amber h-3 animate-pulse delay-75" />
                      <span className="w-0.5 bg-aether-amber h-1.5 animate-pulse delay-150" />
                      <span className="w-0.5 bg-aether-amber h-2.5 animate-pulse delay-100" />
                      <span className="w-0.5 bg-aether-amber h-2 animate-pulse" />
                    </div>
                  </div>

                  <button
                    onClick={onExploreEngineering}
                    className="text-white hover:text-aether-amber transition-colors flex items-center gap-1 sm:gap-1.5 cursor-pointer font-medium shrink-0 whitespace-nowrap px-2 py-0.5 sm:px-0 sm:py-0 rounded bg-white/[0.04] sm:bg-transparent border border-white/10 sm:border-transparent active:scale-95"
                  >
                    <Layers className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-aether-amber shrink-0" />
                    <span className="whitespace-nowrap text-[8.5px] sm:text-[10px]">EXPLODE 3D CAD</span>
                  </button>
                </div>
              </div>

            </motion.div>

          </div>

        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-neutral-500 font-mono text-[10px] tracking-widest uppercase select-none z-10">
        <span>Scroll to Explore</span>
        <ArrowDown className="w-3.5 h-3.5 text-aether-amber animate-bounce" />
      </div>
    </section>
  );
};
