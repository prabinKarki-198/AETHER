import React, { useState } from 'react';
import { Eye, Brain, Compass, Cpu, Zap, Radio, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const ProductReveal: React.FC = () => {
  const [activeModality, setActiveModality] = useState(0);

  const modalities = [
    {
      id: 'vision',
      title: 'Bionic Optical Perception',
      badge: 'SENSOR ARRAY',
      icon: Eye,
      tagline: 'Multi-spectral 360° depth & RGB-IR sensing at 120Hz',
      specs: [
        { label: 'Spatial Resolution', val: '0.2mm @ 3 meters' },
        { label: 'Latency to Perception', val: '0.8 ms' },
        { label: 'Dynamic Range', val: '144 dB HDR' },
      ],
      description:
        'Dual solid-state LiDAR emitter arrays coupled with binocular foveated camera lenses recreate the physical surroundings in photorealistic sub-millimeter 3D point clouds in real-time.',
    },
    {
      id: 'neural',
      title: 'Synaptic Processing Grid',
      badge: 'COGNITIVE CORE',
      icon: Brain,
      tagline: 'Neuromorphic ternary computing architecture',
      specs: [
        { label: 'Active Synapses', val: '128 Billion' },
        { label: 'Inference Precision', val: 'FP8 / INT4 Hybrid' },
        { label: 'Energy Efficiency', val: '45W Peak Compute' },
      ],
      description:
        'The glowing Temple Core houses our proprietary neuromorphic coprocessor, executing local transformer models without cloud dependency, preserving total autonomous agency in isolated environments.',
    },
    {
      id: 'kinetic',
      title: 'Kinetic Equilibrium & Dexterity',
      badge: 'ACTUATION',
      icon: Compass,
      tagline: 'Harmonic drives with sub-milliradian torque feedback',
      specs: [
        { label: 'Degrees of Freedom', val: '52 Independent Axes' },
        { label: 'Finger Tip Sensitivity', val: '0.01 Newton' },
        { label: 'Max Payload', val: '32 kg Continuous' },
      ],
      description:
        'Direct-drive brushless micro-servos paired with carbon-fiber reinforced titanium joints achieve compliant force feedback, capable of threading a needle or handling delicate glassware without crushing.',
    },
  ];

  return (
    <section id="manifest" className="relative py-28 bg-aether-950 border-t border-white/[0.06] overflow-hidden scroll-mt-24">
      {/* Background glow lines */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-aether-amber/40 to-transparent" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-aether-amber/5 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.25em] text-neutral-400 uppercase mb-4">
            <span className="text-aether-amber font-bold">01</span>
            <span className="w-6 h-px bg-neutral-800" />
            <span>ARCHITECTURAL MANIFEST</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white uppercase tracking-tight leading-[1.05] mb-6">
            A Mind Engineered For <br />
            <span className="text-neutral-400">Unstructured Environments.</span>
          </h2>
          <p className="text-neutral-300 text-base sm:text-lg leading-relaxed font-sans">
            Traditional industrial robots are blind executors of static pre-recorded paths. AETHER-01 models cause, physical compliance, and dynamic contact forces: reformulating movement trajectories at 1,000 Hz as real-world obstacles emerge.
          </p>
        </div>

        {/* Interactive Modality Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Modality Selector Tabs */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {modalities.map((item, index) => {
              const isActive = activeModality === index;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveModality(index)}
                  className={`text-left p-5 rounded-sm border transition-colors duration-150 relative cursor-pointer ${
                    isActive
                      ? 'bg-neutral-900 border-aether-amber shadow-[0_0_20px_rgba(245,158,11,0.15)]'
                      : 'bg-neutral-950/80 border-white/[0.08] hover:border-neutral-700 hover:bg-neutral-900/60'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-aether-amber font-semibold">
                      [ {item.badge} ]
                    </span>
                    <span className={`font-mono text-[10px] ${isActive ? 'text-white font-bold' : 'text-neutral-600'}`}>
                      0{index + 1} // 03
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-white mb-1">
                    {item.title}
                  </h3>
                  
                  <p className="font-sans text-xs text-neutral-400 leading-normal">
                    {item.tagline}
                  </p>
                </button>
              );
            })}
          </div>


          {/* Active Modality Detail Panel with AnimatePresence */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-sm bg-neutral-900/70 border border-white/10 flex flex-col justify-between relative overflow-hidden">
            <div className="hud-corner-tl" />
            <div className="hud-corner-tr" />
            <div className="hud-corner-bl" />
            <div className="hud-corner-br" />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeModality}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4 mb-6 font-mono text-xs text-neutral-400">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    STATUS: SYNCHRONIZED ARCHITECTURE
                  </span>
                  <span className="text-aether-amber font-mono">
                    {modalities[activeModality].id.toUpperCase()}_PIPELINE_V3
                  </span>
                </div>

                <h4 className="font-display text-2xl font-bold text-white mb-4">
                  {modalities[activeModality].title}
                </h4>
                
                <p className="text-neutral-300 text-base leading-relaxed mb-8">
                  {modalities[activeModality].description}
                </p>

                {/* Technical Spec Matrix */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                  {modalities[activeModality].specs.map((spec, i) => (
                    <motion.div 
                      key={i} 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.08, duration: 0.3 }}
                      className="p-3.5 bg-black/50 border border-white/10 rounded-sm"
                    >
                      <div className="font-mono text-[10px] text-neutral-500 uppercase tracking-wider mb-1">
                        {spec.label}
                      </div>
                      <div className="font-mono text-base font-bold text-white">
                        {spec.val}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Simulated Realtime Telemetry Bar */}
            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-neutral-400">
              <div className="flex items-center gap-3">
                <Zap className="w-4 h-4 text-aether-amber" />
                <span>FAULT TOLERANCE: TRIPLE-REDUNDANT</span>
              </div>
              <div className="flex items-center gap-2 text-aether-amber">
                <CheckCircle2 className="w-4 h-4" />
                <span>CALIBRATED TO ZERO RUNTIME DRIFT</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
