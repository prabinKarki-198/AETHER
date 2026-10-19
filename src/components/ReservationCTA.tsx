import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck, Lock, Box, Cpu } from 'lucide-react';

interface ReservationCTAProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export const ReservationCTA: React.FC<ReservationCTAProps> = () => {
  const [selectedTier, setSelectedTier] = useState<'founder' | 'enterprise' | 'research'>('founder');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [org, setOrg] = useState('');

  const tiers = {
    founder: {
      code: 'SPEC // AE-FOUNDER-100',
      title: 'FOUNDER SPECIFICATION',
      subtitle: 'Serialized #001 through #100 Monolithic Titanium Ingot Engraving',
      pricing: '$185,000 USD',
      pricingNote: 'Fixed single-unit pricing with flight crate inclusion',
      allocationStatus: '82% OF BATCH 01 ALLOCATED',
      timeline: 'DISPATCH: Q3 2026',
      inclusions: [
        'Serialized laser-etched monolithic Ti-6Al-4V cranial plate (#001-100)',
        'Pelican Air custom shock-damped military-spec road transit crate',
        'Dual 400V magnetic rapid-docking charge station',
        'Direct priority OTA microkernel firmware updates with zero latency',
        'On-site factory integration lead engineer for 14-day commissioning',
      ],
    },
    enterprise: {
      code: 'SPEC // AE-FLEET-COMMERCIAL',
      title: 'COMMERCIAL FLEET DEPLOYMENT',
      subtitle: 'Multi-Unit Industrial Automation & Logistics Cluster (3+ Units)',
      pricing: 'VOLUME CONTRACT',
      pricingNote: 'Custom structured deployment with enterprise SLA',
      allocationStatus: 'DISPATCH WINDOW ALLOCATED',
      timeline: 'ROLLOUT: Q4 2026',
      inclusions: [
        'Multi-agent collaborative fleet coordination engine (AETHER-Swarm)',
        'Dual-redundant 4-hour hot-swap spare chassis replacement SLA',
        'Full ISO 10218-1 & ISO 13849 Category 4 / PL e compliance documentation',
        'Automated multi-dock magnetic charging hub infrastructure',
        'Dedicated 24/7 technical operations room engineering support',
      ],
    },
    research: {
      code: 'SPEC // AE-ACADEMIC-CLUSTER',
      title: 'COGNITIVE RESEARCH CLUSTER',
      subtitle: 'Unrestricted Low-Level Kinematic & Neuromorphic Research Access',
      pricing: 'INSTITUTIONAL GRANT',
      pricingNote: 'Subsidized rate for accredited universities and national labs',
      allocationStatus: 'SUBMISSION REVIEW ACTIVE',
      timeline: 'DISPATCH: Q3 2026',
      inclusions: [
        'Unrestricted C++ & ROS 2 Real-Time Kinematic Control API access',
        'Direct 10,000 Hz raw tactile transducer and IMU telemetry feed',
        'Python Neuromorphic SDK with reconfigurable spiking neural network simulator',
        'Full CAD kinematics volumetric models for Isaac Sim and MuJoCo',
        'Annual academic summit presentation seat and joint publication rights',
      ],
    },
  };

  const currentTier = tiers[selectedTier];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && name) {
      setFormSubmitted(true);
    }
  };

  return (
    <section id="reservation" className="relative py-28 bg-[#030305] border-t border-neutral-800 overflow-hidden scroll-mt-24">
      
      {/* Studio Radial Backdrop */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[550px] bg-aether-amber/[0.03] rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.25em] text-neutral-400 uppercase mb-4">
            <span className="text-aether-amber font-bold">06</span>
            <span className="w-6 h-px bg-neutral-800" />
            <span>HARDWARE COMMISSION & ALLOCATION DOCKET</span>
          </div>
          
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white uppercase tracking-tight leading-[1.08] mb-6">
            SECURE HARDWARE ALLOCATION. <br />
            <span className="text-aether-amber">PRODUCTION BATCH 01.</span>
          </h2>

          <p className="font-sans text-base sm:text-lg text-neutral-300 leading-relaxed">
            Initial manufacturing run is strictly capped at 250 serialized units globally. Priority allocations are reserved for premier aerospace laboratories, manufacturing consortia, and pioneering cognitive intelligence teams.
          </p>
        </div>

        {/* Unified Hardware Commissioning Terminal */}
        <div className="border border-neutral-800 bg-neutral-950 rounded-sm overflow-hidden shadow-2xl">
          
          {/* Allocation Class Selector */}
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-neutral-800 border-b border-neutral-800 bg-[#08080C]">
            {(['founder', 'enterprise', 'research'] as const).map((tierKey, idx) => {
              const item = tiers[tierKey];
              const isSelected = selectedTier === tierKey;
              return (
                <button
                  key={tierKey}
                  onClick={() => setSelectedTier(tierKey)}
                  className={`p-5 text-left transition-all cursor-pointer relative ${
                    isSelected ? 'bg-neutral-900/90 text-white' : 'text-neutral-400 hover:text-white hover:bg-neutral-900/40'
                  }`}
                >
                  {isSelected && <div className="absolute top-0 left-0 right-0 h-0.5 bg-aether-amber" />}
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-wider mb-2">
                    <span className={isSelected ? 'text-aether-amber font-semibold' : 'text-neutral-500'}>
                      [ CLASS 0{idx + 1} // 03 ]
                    </span>
                    <span className="text-neutral-500">{item.code.split('// ')[1]}</span>
                  </div>
                  <div className="font-display font-bold text-base text-white tracking-wide">
                    {item.title}
                  </div>
                  <div className="font-mono text-xs text-neutral-400 mt-0.5">
                    {item.timeline}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Main Terminal Split View */}
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-neutral-800">
            
            {/* Left Column: Specification Docket & Inclusions */}
            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between font-mono text-xs mb-4">
                  <span className="text-aether-amber font-semibold">[ ALLOCATION PROFILE ]</span>
                  <span className="text-neutral-500">{currentTier.code}</span>
                </div>

                <h3 className="font-display font-bold text-2xl sm:text-3xl text-white mb-2 uppercase tracking-tight">
                  {currentTier.title}
                </h3>
                <div className="font-sans text-xs text-neutral-400 mb-6">
                  {currentTier.subtitle}
                </div>

                {/* Pricing / Quoting Bar */}
                <div className="p-4 bg-black/60 border border-neutral-800 rounded-sm mb-8 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <div>
                    <div className="font-mono text-2xl sm:text-3xl font-bold text-white">
                      {currentTier.pricing}
                    </div>
                    <div className="font-sans text-xs text-neutral-400">
                      {currentTier.pricingNote}
                    </div>
                  </div>
                  <div className="font-mono text-[11px] text-aether-amber bg-neutral-900 px-2.5 py-1 rounded border border-neutral-800 self-start sm:self-center">
                    {currentTier.allocationStatus}
                  </div>
                </div>

                {/* Included Hardware Inclusions Manifest */}
                <div className="space-y-3 mb-8">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-neutral-400 pb-2 border-b border-neutral-800">
                    FLIGHT CRATE HARDWARE MANIFEST & INTEGRATION INCLUSIONS:
                  </div>
                  {currentTier.inclusions.map((inc) => (
                    <div key={inc} className="flex items-start gap-3 text-xs text-neutral-300">
                      <span className="font-mono text-aether-amber text-xs leading-tight shrink-0 font-bold">[✓]</span>
                      <span className="leading-relaxed">{inc}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="font-mono text-[10px] text-neutral-500 pt-4 border-t border-neutral-800/80 flex flex-wrap items-center justify-between gap-2">
                <span>EXPORT COMPLIANCE: EAR99 CERTIFIED</span>
                <span>GLOBAL COURIER FREIGHT VIA INSURED AIR CARGO</span>
              </div>
            </div>

            {/* Right Column: Requisition Form */}
            <div className="lg:col-span-5 p-6 sm:p-10 bg-[#060609] flex flex-col justify-between">
              
              {formSubmitted ? (
                <div className="text-center py-10 my-auto">
                  <div className="w-14 h-14 rounded-sm bg-neutral-900 border border-aether-amber text-aether-amber mx-auto flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-white mb-2 uppercase tracking-tight">
                    COMMISSION DOCKET REGISTERED
                  </h3>
                  <p className="font-sans text-xs text-neutral-300 max-w-sm mx-auto mb-6 leading-relaxed">
                    Thank you, <span className="text-white font-medium">{name}</span>. A designated AETHER robotics partner has received your allocation docket for <span className="text-aether-amber font-mono">{currentTier.title}</span>. We will contact <span className="text-white font-mono">{email}</span> within 24 business hours.
                  </p>
                  <div className="inline-block font-mono text-[11px] text-neutral-400 p-3 bg-black border border-neutral-800 rounded-sm">
                    REQUISITION ID: <span className="text-white font-bold">#AE-2026-{Math.floor(1000 + Math.random() * 9000)}</span>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="flex items-center justify-between border-b border-neutral-800 pb-3 font-mono text-xs text-neutral-400">
                    <span>HARDWARE ALLOCATION FORM</span>
                    <span className="text-aether-amber font-semibold uppercase">
                      SELECTED: {selectedTier.toUpperCase()}
                    </span>
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-wider text-neutral-400 mb-1.5">
                      PRIMARY INVESTIGATOR / EXECUTIVE *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Dr. Marcus Vance"
                      className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 focus:border-aether-amber text-white placeholder-neutral-600 text-xs rounded-sm font-sans focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-wider text-neutral-400 mb-1.5">
                      INSTITUTION / ENTERPRISE NAME *
                    </label>
                    <input
                      type="text"
                      required
                      value={org}
                      onChange={(e) => setOrg(e.target.value)}
                      placeholder="Vance Robotics Institute / Northrop Labs"
                      className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 focus:border-aether-amber text-white placeholder-neutral-600 text-xs rounded-sm font-sans focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-wider text-neutral-400 mb-1.5">
                      INSTITUTIONAL EMAIL *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="marcus@vance-robotics.org"
                      className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 focus:border-aether-amber text-white placeholder-neutral-600 text-xs rounded-sm font-sans focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-3.5 bg-aether-amber hover:bg-amber-400 text-black font-mono font-bold text-xs uppercase tracking-widest rounded-sm transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer active:translate-y-0.5"
                    >
                      <span>TRANSMIT ALLOCATION REQUISITION</span>
                      <ArrowRight className="w-4 h-4 text-black" />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-6 pt-3 font-mono text-[10px] text-neutral-400 border-t border-neutral-850">
                    <span className="flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-aether-amber" />
                      3-Year Monolithic Warranty
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-aether-amber" />
                      Encrypted Air Delivery
                    </span>
                  </div>
                </form>
              )}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
