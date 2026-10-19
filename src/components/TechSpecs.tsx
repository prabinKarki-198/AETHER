import React, { useState } from 'react';
import { Download } from 'lucide-react';

export const TechSpecs: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'compute' | 'motion' | 'sensors' | 'power'>('all');

  const specCategories = [
    { id: 'all', label: 'ALL PARAMETERS' },
    { id: 'compute', label: 'COGNITIVE & COMPUTE' },
    { id: 'motion', label: 'KINETICS & ACTUATION' },
    { id: 'sensors', label: 'PERCEPTION ARRAY' },
    { id: 'power', label: 'POWER & CHASSIS' },
  ];

  const specs = [
    // Compute
    { category: 'compute', tag: 'CORE-Q3', name: 'Neural Processor', value: 'Titan-Q 3nm Neuromorphic Cryo-Annealed Lattice', tolerance: '±0.001% CLOCK DRIFT' },
    { category: 'compute', tag: 'SYN-128', name: 'Synaptic Capacity', value: '128 Billion Reconfigurable Spiking Synapses', tolerance: 'ASYNCHRONOUS' },
    { category: 'compute', tag: 'INFER-4.8', name: 'Inference Throughput', value: '4.8 PFLOPS (FP8 / INT4 Tensor Equivalence)', tolerance: 'PEAK MATRIX OPS' },
    { category: 'compute', tag: 'MEM-HBM', name: 'On-Board High-Speed Memory', value: '128 GB HBM3e @ 1.2 TB/s Unified Bandwidth', tolerance: 'ECC ERROR RESISTANT' },
    { category: 'compute', tag: 'LAT-0.8', name: 'Kinematic Loop Latency', value: '0.8 ms Tactile Contact to Motor Response', tolerance: 'DETERMINISTIC' },
    { category: 'compute', tag: 'OS-KERN', name: 'Operating System', value: 'AETHER-OS Realtime Microkernel (POSIX-Hardened, SIL-4)', tolerance: 'ZERO PANIC KERNEL' },
    
    // Motion
    { category: 'motion', tag: 'DOF-52', name: 'Total Degrees of Freedom (DoF)', value: '52 Independent High-Torque Harmonic Axes', tolerance: 'CONTINUOUS ENCODER' },
    { category: 'motion', tag: 'CERV-04', name: 'Cervical Spine Motion', value: '4 DoF (Dual micro-hydraulic linear pitch/yaw/roll)', tolerance: '180 NM STATIC' },
    { category: 'motion', tag: 'HAND-16', name: 'Hands & Tactile Dexterity', value: '16 DoF per hand (Force-sensing tactile phalanges)', tolerance: '4,096 SENSORS/PALM' },
    { category: 'motion', tag: 'LOAD-32', name: 'Maximum Continuous Payload', value: '32 kg (Two-handed balanced lift envelope)', tolerance: 'DYNAMIC BALANCED' },
    { category: 'motion', tag: 'REP-0.02', name: 'Repeatability Precision', value: '±0.02 mm at fingertip end-effector', tolerance: 'ISO 9283 VERIFIED' },
    { category: 'motion', tag: 'DRIVE-SH', name: 'Joint Actuator Architecture', value: 'Custom Frameless Brushless DC with Strain-Wave Gearing', tolerance: 'ZERO BACKLASH' },

    // Sensors
    { category: 'sensors', tag: 'VIS-4K', name: 'Visual Perception Array', value: 'Binocular Foveated 4K HDR at 120Hz (Stereo Baseline: 64mm)', tolerance: '140 DB DYNAMIC' },
    { category: 'sensors', tag: 'LIDAR-30', name: 'Spatial Depth LiDAR', value: 'Dual Solid-State Infrared LiDAR (30m Range, 0.2mm Precision)', tolerance: '1,000,000 PTS/SEC' },
    { category: 'sensors', tag: 'AUD-MIC8', name: 'Audio Localization', value: '8-Microphone Beamforming Acoustic Holography Array', tolerance: '360° SPATIAL SPL' },
    { category: 'sensors', tag: 'SKIN-PIEZO', name: 'Tactile Skin Resolution', value: '4,096 Piezoresistive Pressure Cells per Palm', tolerance: '10,000 SAMPLES/SEC' },
    { category: 'sensors', tag: 'IMU-EKF', name: 'Inertial Measurement', value: 'Dual 9-Axis Gyro / Accelerometer with Redundant Kalman Filter', tolerance: 'SIL-3 CERTIFIED' },

    // Power
    { category: 'power', tag: 'ALLOY-TI', name: 'Chassis Metallurgy', value: 'Grade-5 Ti-6Al-4V Plating + Toray T1000 Carbon Clavicle Spars', tolerance: 'AEROSPACE GRADE' },
    { category: 'power', tag: 'DIM-174', name: 'Height / Net Weight', value: '174 cm (5 ft 8.5 in) / 58 kg (128 lbs)', tolerance: '1:1 ERGONOMIC' },
    { category: 'power', tag: 'BATT-SS', name: 'Battery Chemistry', value: 'Solid-State Lithium-Sulfur (2.4 kWh Integral Pack)', tolerance: '450 WH/KG' },
    { category: 'power', tag: 'RUN-18H', name: 'Operational Runtime', value: '16 to 22 Hours Continuous Mixed Cognitive Workload', tolerance: 'AUTONOMOUS RECHARGE' },
    { category: 'power', tag: 'CHG-35M', name: 'Fast Recharge Cycle', value: '0% to 80% in 35 Minutes via Magnetic High-Current Dock', tolerance: '400V DC BUS' },
    { category: 'power', tag: 'IP-65', name: 'Ingress Protection', value: 'IP65 Full Dust Resistance & High-Pressure Water Jet Proof', tolerance: 'EN 60529' },
  ];

  const filteredSpecs = activeCategory === 'all' 
    ? specs 
    : specs.filter(s => s.category === activeCategory);

  return (
    <section id="specs" className="relative py-28 bg-[#030305] border-t border-neutral-800 overflow-hidden scroll-mt-24">
      
      {/* Background ambient lighting */}
      <div className="absolute bottom-1/4 left-10 w-96 h-96 bg-aether-amber/[0.02] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div>
            <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.25em] text-neutral-400 uppercase mb-4">
              <span className="text-aether-amber font-bold">05</span>
              <span className="w-6 h-px bg-neutral-800" />
              <span>PRECISION DATASHEET & TOLERANCE MATRIX</span>
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white uppercase tracking-tight leading-[1.08]">
              TECHNICAL <br />
              <span className="text-aether-amber">
                SPECIFICATIONS
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#engineering"
              className="px-4 py-2.5 bg-neutral-950 hover:bg-neutral-900 border border-neutral-800 hover:border-neutral-600 text-neutral-300 hover:text-white font-mono text-xs uppercase tracking-wider rounded-sm transition-colors flex items-center gap-2 active:translate-y-0.5"
            >
              <Download className="w-3.5 h-3.5 text-aether-amber" />
              <span>Download Engineering Spec Sheet (PDF)</span>
            </a>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-8 border-b border-neutral-800 pb-4">
          {specCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`px-4 py-2 font-mono text-xs uppercase tracking-wider rounded-sm transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-aether-amber text-black font-semibold'
                  : 'bg-neutral-950 text-neutral-400 hover:text-white hover:bg-neutral-900 border border-neutral-850'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* High-Precision Spec Table */}
        <div className="rounded-sm bg-neutral-950 border border-neutral-800 overflow-hidden relative shadow-2xl">
          
          {/* Table Header Bar */}
          <div className="grid grid-cols-12 px-6 py-3.5 bg-[#08080C] border-b border-neutral-800 font-mono text-[11px] uppercase tracking-wider text-neutral-400">
            <div className="col-span-12 sm:col-span-3">SUBSYSTEM // PARAMETER</div>
            <div className="col-span-12 sm:col-span-6 hidden sm:block">ENGINEERING SPECIFICATION</div>
            <div className="col-span-12 sm:col-span-3 hidden sm:block text-right">TOLERANCE / STANDARD</div>
          </div>

          {/* Table Rows */}
          <div className="divide-y divide-neutral-850">
            {filteredSpecs.map((spec) => (
              <div
                key={spec.name}
                className="grid grid-cols-12 px-6 py-4 hover:bg-white/[0.02] transition-colors items-center text-xs sm:text-sm"
              >
                <div className="col-span-12 sm:col-span-3 font-mono text-neutral-300 flex items-center gap-2.5 mb-1 sm:mb-0">
                  <span className="font-mono text-[10px] text-aether-amber font-semibold bg-neutral-900 px-1.5 py-0.5 rounded border border-neutral-800">
                    {spec.tag}
                  </span>
                  <span className="font-medium text-white">{spec.name}</span>
                </div>
                <div className="col-span-12 sm:col-span-6 font-sans text-neutral-200 font-normal">
                  {spec.value}
                </div>
                <div className="col-span-12 sm:col-span-3 font-mono text-xs text-neutral-400 text-left sm:text-right mt-1 sm:mt-0">
                  <span className="text-neutral-400">{spec.tolerance}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Table Footer Bar */}
          <div className="px-6 py-3 bg-[#08080C] border-t border-neutral-800 font-mono text-[10px] text-neutral-400 flex flex-wrap justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 bg-emerald-500" />
              <span>KEYNOTE SPECIFICATION // RELEASE CANDIDATE 1.4</span>
            </div>
            <div className="text-aether-amber font-semibold">ALL METRICS SUBJECTED TO RIGID ISO 9283 PROTOCOLS</div>
          </div>

        </div>

      </div>
    </section>
  );
};
