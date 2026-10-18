import React, { useState, useEffect } from 'react';
import { Cpu, Activity, ShieldCheck, Terminal, Layers, Radar, Database, Workflow } from 'lucide-react';

export const NeuralCore: React.FC = () => {
  const [pulseCount, setPulseCount] = useState(128420);
  const [activeFrequency, setActiveFrequency] = useState(820);

  useEffect(() => {
    const interval = setInterval(() => {
      setPulseCount((prev) => prev + Math.floor(Math.random() * 12) + 1);
    }, 400);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="neural-core" className="relative py-28 bg-aether-950 border-t border-white/[0.06] overflow-hidden scroll-mt-24">
      
      {/* Ambient background glows */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-96 h-96 bg-aether-amber/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-aether-cyan/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.25em] text-neutral-400 uppercase mb-4">
              <span className="text-aether-amber font-bold">02</span>
              <span className="w-6 h-px bg-neutral-800" />
              <span>NEURAL COMPUTATION & PERCEPTION</span>
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white uppercase tracking-tight leading-[1.05]">
              SYNAPTIC MOTOR ENGINE & <br />
              <span className="text-aether-amber">SPATIAL PERCEPTION MATRIX.</span>
            </h2>
          </div>
          <div className="max-w-md font-sans text-sm text-neutral-300">
            AETHER-01 computes physics engines inside its cranial core. Zero latency cloud offload, zero telemetry exposure, 100% localized physical reasoning.
          </div>
        </div>

        {/* Cybernetic Hardware Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          
          {/* Card 1: Quantum Neuromorphic Core (Large Highlight) */}
          <div className="md:col-span-8 p-6 sm:p-8 rounded-sm bg-neutral-950/90 border border-white/10 relative group overflow-hidden">
            <div className="hud-corner-tl" />
            <div className="hud-corner-br" />
            
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <div className="font-mono text-[10px] text-aether-amber uppercase tracking-widest font-semibold mb-1">
                  [ PROCESSOR ARCHITECTURE // 01 ]
                </div>
                <h3 className="font-display font-bold text-2xl text-white">
                  Titan-Q Quantum Neuromorphic Substrate
                </h3>
                <p className="font-mono text-xs text-neutral-400 mt-0.5">
                  Cranial Bus Matrix // 3nm Cryo-Annealed Silicon
                </p>
              </div>

              <div className="px-3 py-1.5 bg-black border border-white/10 rounded-sm font-mono text-xs text-aether-amber font-semibold">
                EFFECTIVE CLOCK: {activeFrequency} THz
              </div>
            </div>

            <p className="text-neutral-300 text-sm sm:text-base leading-relaxed mb-6 font-sans">
              Unlike classical CPUs that serialize instructions, Titan-Q computes with asynchronous spiking neural networks. Over 128 billion synthetic synapses communicate via micro-voltage impulses, emulating mammalian motor cortex responses directly above the cervical axis.
            </p>

            {/* Neural Telemetry Meters */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-white/[0.08]">
              <div className="p-3 bg-black/40 rounded border border-white/5">
                <div className="font-mono text-[10px] text-neutral-500 uppercase">Synapses Fired</div>
                <div className="font-mono text-lg font-bold text-white mt-1">
                  {(pulseCount / 1000).toFixed(1)}k /s
                </div>
              </div>
              <div className="p-3 bg-black/40 rounded border border-white/5">
                <div className="font-mono text-[10px] text-neutral-500 uppercase">Thermal Load</div>
                <div className="font-mono text-lg font-bold text-emerald-400 mt-1">
                  38.6 °C
                </div>
              </div>
              <div className="p-3 bg-black/40 rounded border border-white/5">
                <div className="font-mono text-[10px] text-neutral-500 uppercase">Power Envelope</div>
                <div className="font-mono text-lg font-bold text-white mt-1">
                  35 W
                </div>
              </div>
              <div className="p-3 bg-black/40 rounded border border-white/5">
                <div className="font-mono text-[10px] text-neutral-500 uppercase">On-Board VRAM</div>
                <div className="font-mono text-lg font-bold text-aether-cyan mt-1">
                  128 GB HBM3e
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Temple Ring Optical Core (Ambient Ring) */}
          <div className="md:col-span-4 p-6 sm:p-8 rounded-sm bg-neutral-900/60 border border-white/10 hover:border-aether-amber/40 transition-all duration-300 relative group flex flex-col justify-between">
            <div className="hud-corner-tr" />
            <div className="hud-corner-bl" />

            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 rounded bg-aether-amber/10 border border-aether-amber/30 text-aether-amber">
                  <Radar className="w-5 h-5 animate-spin" />
                </div>
                <span className="font-mono text-[10px] text-aether-amber border border-aether-amber/30 px-2 py-0.5 rounded">
                  OPTICAL HUB
                </span>
              </div>

              <h3 className="font-display font-bold text-lg text-white mb-2">
                Temple Core Halo
              </h3>
              <p className="font-sans text-xs text-neutral-400 leading-relaxed mb-4">
                The illuminated circular assembly at the robot's temporal lobe is not decorative. It is an omnidirectional optical transceiver and magnetic field sensor monitoring motor flux and ambient radio spectrum.
              </p>
            </div>

            {/* Glowing Ring Visual Indicator */}
            <div className="relative py-6 flex items-center justify-center">
              <div className="w-28 h-28 rounded-full border-2 border-dashed border-aether-amber/50 animate-radar-sweep flex items-center justify-center">
                <div className="w-20 h-20 rounded-full border border-aether-amber/80 flex items-center justify-center shadow-[0_0_20px_#f59e0b]">
                  <div className="w-8 h-8 rounded-full bg-aether-amber/20 border border-aether-amber flex items-center justify-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-aether-amber shadow-[0_0_8px_#f59e0b]" />
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-white/[0.08] font-mono text-[10px] text-neutral-400 flex justify-between">
              <span>FREQUENCY: 5.4 GHz</span>
              <span className="text-aether-amber">STABLE LOCK</span>
            </div>
          </div>

          {/* Card 3: Real-Time Spatial SLAM Mapping */}
          <div className="md:col-span-4 p-6 rounded-sm bg-neutral-900/60 border border-white/10 hover:border-aether-cyan/40 transition-all duration-300 relative group">
            <div className="hud-corner-tl" />
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded bg-aether-cyan/10 border border-aether-cyan/30 text-aether-cyan">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-display font-semibold text-white text-base">
                  Volumetric 3D SLAM
                </h4>
                <span className="font-mono text-[10px] text-neutral-500">
                  Sub-millimeter Spatial Cloud
                </span>
              </div>
            </div>
            <p className="font-sans text-xs text-neutral-400 leading-relaxed mb-4">
              Reconstructs dynamic multi-room meshes instantly without pre-scans. Tracks 200+ independent moving objects simultaneously.
            </p>
            <div className="font-mono text-xs text-aether-cyan bg-cyan-950/20 p-2.5 rounded border border-cyan-500/20">
              ACCURACY: ±0.15mm // 120 FPS
            </div>
          </div>

          {/* Card 4: Autonomous Decision Latency */}
          <div className="md:col-span-4 p-6 rounded-sm bg-neutral-900/60 border border-white/10 hover:border-aether-amber/40 transition-all duration-300 relative group">
            <div className="hud-corner-tr" />
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded bg-aether-amber/10 border border-aether-amber/30 text-aether-amber">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-display font-semibold text-white text-base">
                  Deterministic Safety Grid
                </h4>
                <span className="font-mono text-[10px] text-neutral-500">
                  ISO 10218-1 / TS 15066
                </span>
              </div>
            </div>
            <p className="font-sans text-xs text-neutral-400 leading-relaxed mb-4">
              Hardware-level torque limiters ensure zero human injury risk. If skin proximity is detected within 50ms, compliance drops to feather-touch.
            </p>
            <div className="font-mono text-xs text-emerald-400 bg-emerald-950/20 p-2.5 rounded border border-emerald-500/20">
              COLLISION RESPONSE: &lt; 0.4ms
            </div>
          </div>

          {/* Card 5: Local Privacy Substrate */}
          <div className="md:col-span-4 p-6 rounded-sm bg-neutral-900/60 border border-white/10 hover:border-white/30 transition-all duration-300 relative group">
            <div className="hud-corner-br" />
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded bg-white/10 border border-white/20 text-white">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-display font-semibold text-white text-base">
                  Zero Cloud Reliance
                </h4>
                <span className="font-mono text-[10px] text-neutral-500">
                  Encrypted Air-Gapped Operation
                </span>
              </div>
            </div>
            <p className="font-sans text-xs text-neutral-400 leading-relaxed mb-4">
              Every sensory frame and voice utterance is parsed on cranial hardware. No telemetry leaves the chassis without signed hardware approval.
            </p>
            <div className="font-mono text-xs text-neutral-300 bg-black/40 p-2.5 rounded border border-white/10">
              ENCRYPTION: QUANTUM-RESISTANT AES-512
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
