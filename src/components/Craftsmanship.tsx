import React, { useState } from 'react';

export const Craftsmanship: React.FC = () => {
  const [activeMaterial, setActiveMaterial] = useState<number>(0);

  const materials = [
    {
      id: 'ti-6al-4v',
      code: 'TI-6AL-4V',
      class: 'AEROSPACE METALLURGY',
      title: 'Monolithic Grade-5 Titanium',
      sub: 'Cryo-Annealed Cranial & Cervical Exoskeleton',
      desc: 'Forged from monolithic vacuum-arc-remelted titanium ingots and 5-axis CNC profiled down to a 1.8mm nominal wall thickness. Delivers extraordinary strength-to-density ratio with cryogenic dimensional stability and acoustic vibration attenuation for high-frequency harmonic drives.',
      keyMetrics: [
        { label: 'TENSILE YIELD', val: '950 MPa', sub: 'ASTM B348 standard' },
        { label: 'DENSITY', val: '4.43 g/cm³', sub: '42% lighter than steel' },
        { label: 'CNC TOLERANCE', val: '±0.005 mm', sub: 'Sub-micron repeatability' },
        { label: 'VICKERS HARDNESS', val: '349 HV', sub: 'Surface ion-nitrided' },
      ],
      process: '5-Axis DMG MORI CNC Monoblock Milling · Vacuum Thermal Annealing · Surface Bead-Blast & Passivation',
      diagramType: 'metallurgy',
    },
    {
      id: 'carbon-t1000',
      code: 'TORAY-T1000G',
      class: 'STRUCTURAL COMPOSITE',
      title: 'Toray T1000 Carbon Pre-Preg',
      sub: 'Autoclave-Consolidated Thoracic Spar Matrix',
      desc: 'The thoracic clavicle spars and scapular linkages are laminated using ultra-high-tensile Toray T1000 pre-impregnated carbon fibers. Consolidated under 7-bar hydrostatic pressure at 180°C, the matrix achieves absolute structural stiffness, shielding high-voltage power conduits and optical buses from kinetic shock.',
      keyMetrics: [
        { label: 'TENSILE STRENGTH', val: '7,060 MPa', sub: 'Ultimate filament failure' },
        { label: 'TENSILE MODULUS', val: '294 GPa', sub: 'Zero torsional flex' },
        { label: 'WEAVE GEOMETRY', val: '2x2 TWILL 3K', sub: 'Orthotropic load sharing' },
        { label: 'WEIGHT SAVING', val: '64%', sub: 'Vs aeronautical steel' },
      ],
      process: 'Automated Tape Layup (ATL) · 7-Bar 180°C Autoclave Debulking · Ultrasonic Non-Destructive C-Scan Inspection',
      diagramType: 'composite',
    },
    {
      id: 'hydraulics',
      code: 'DLC-HYDRAULIC-240',
      class: 'PRECISION MECHATRONICS',
      title: 'Hermetic Micro-Hydraulics',
      sub: 'Diamond-DLC Cervical Counterbalance Cylinders',
      desc: 'Custom dual-acting micro-hydraulic cylinders housed in the cervical column deliver 180 Nm of holding torque. Operating with synthetic ester fluid at 240 bar, diamond-like carbon (DLC) piston coatings eliminate stick-slip micro-jitter while drawing near-zero electrical wattage during stationary stabilization.',
      keyMetrics: [
        { label: 'PEAK PRESSURE', val: '240 Bar', sub: 'Proof tested to 420 Bar' },
        { label: 'HOLDING TORQUE', val: '180 Nm', sub: 'Static cervical lock' },
        { label: 'QUIESCENT DRAW', val: '< 0.8 W', sub: 'Passive valve hold' },
        { label: 'SEAL MTBF', val: '100,000 HRS', sub: 'Zero-leakage ceramic' },
      ],
      process: 'Electro-Chemical Honing · Magnetron Sputtered Diamond-Like Carbon · Helium Mass Spectrometer Leak Tested',
      diagramType: 'hydraulics',
    },
  ];

  const current = materials[activeMaterial];

  return (
    <section id="craftsmanship" className="relative py-28 bg-[#030305] border-t border-neutral-800 overflow-hidden scroll-mt-24">
      
      {/* Subtle ambient lighting */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-aether-amber/[0.03] rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.25em] text-neutral-400 uppercase mb-4">
            <span className="text-aether-amber font-bold">04</span>
            <span className="w-6 h-px bg-neutral-800" />
            <span>METALLURGICAL SYNTHESIS & COMPOSITES</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white uppercase tracking-tight leading-[1.08] mb-6">
            MILLED WITH SUB-MICRON PRECISION. <br />
            <span className="text-neutral-400">FORGED FOR CENTURIES.</span>
          </h2>
          <p className="text-neutral-300 text-base sm:text-lg leading-relaxed font-sans">
            Every structural spar, cervical actuator, and cranial shell in AETHER-01 is manufactured according to strict aerospace material protocols. Zero molded polycarbonate plastics. Zero planned obsolescence. Only solid Ti-6Al-4V titanium, autoclave-cured structural carbon, and diamond-coated kinematics.
          </p>
        </div>

        {/* Interactive Material Dissection & Spec Comparator */}
        <div className="border border-neutral-800 bg-neutral-950/90 rounded-sm overflow-hidden shadow-2xl">
          
          {/* Material Category Selector Tabs */}
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-neutral-800 border-b border-neutral-800 bg-[#08080C]">
            {materials.map((mat, idx) => (
              <button
                key={mat.id}
                onClick={() => setActiveMaterial(idx)}
                className={`p-5 text-left transition-all duration-200 cursor-pointer relative ${
                  activeMaterial === idx
                    ? 'bg-neutral-900/90 text-white'
                    : 'text-neutral-400 hover:text-white hover:bg-neutral-900/40'
                }`}
              >
                {activeMaterial === idx && (
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-aether-amber" />
                )}
                <div className="flex items-center justify-between font-mono text-[10px] tracking-wider mb-2">
                  <span className={activeMaterial === idx ? 'text-aether-amber font-semibold' : 'text-neutral-500'}>
                    [ 0{idx + 1} // 03 ]
                  </span>
                  <span className="text-neutral-500">{mat.code}</span>
                </div>
                <div className="font-display font-bold text-base text-white uppercase tracking-wide">
                  {mat.title}
                </div>
                <div className="font-mono text-xs text-neutral-400 mt-0.5">
                  {mat.class}
                </div>
              </button>
            ))}
          </div>

          {/* Active Material Deep-Dive Specification Sheet */}
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-neutral-800">
            
            {/* Left Column: Narrative & Technical Process */}
            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs text-aether-amber mb-3">
                  <span className="w-1.5 h-1.5 bg-aether-amber" />
                  <span>SUBSYSTEM ANALYSIS: {current.code}</span>
                </div>

                <h3 className="font-display font-bold text-2xl sm:text-3xl text-white mb-2 uppercase tracking-tight">
                  {current.title}
                </h3>
                <div className="font-mono text-xs text-neutral-400 mb-6">
                  {current.sub}
                </div>

                <p className="font-sans text-sm sm:text-base text-neutral-300 leading-relaxed mb-8">
                  {current.desc}
                </p>

                <div className="p-4 bg-black/60 border border-neutral-800 rounded-sm mb-6">
                  <div className="font-mono text-[10px] uppercase text-neutral-500 mb-1">
                    MANUFACTURING & METROLOGY PROCESS
                  </div>
                  <div className="font-mono text-xs text-neutral-200">
                    {current.process}
                  </div>
                </div>
              </div>

              <div className="font-mono text-[11px] text-neutral-500 flex items-center justify-between border-t border-neutral-800/80 pt-4">
                <span>ALLOY COMPOSITION: CERTIFIED LOT #2026-AE</span>
                <span className="text-neutral-400">DMG MORI 5-AXIS CNC MILLED</span>
              </div>
            </div>

            {/* Right Column: 4-Cell Engineering Matrix & Microstructure Schematic */}
            <div className="lg:col-span-5 p-6 sm:p-10 bg-[#060609] flex flex-col justify-between">
              
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-neutral-400 mb-4 pb-2 border-b border-neutral-800 flex justify-between items-center">
                  <span>MECHANICAL PROPERTY MATRIX</span>
                  <span className="text-aether-amber font-semibold">TOLERANCE: ±0.005MM</span>
                </div>

                {/* 4 Quantitative Metrics */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {current.keyMetrics.map((metric) => (
                    <div key={metric.label} className="p-4 bg-neutral-950 border border-neutral-800 rounded-sm">
                      <div className="font-mono text-[10px] text-neutral-500 tracking-wider uppercase mb-1">
                        {metric.label}
                      </div>
                      <div className="font-mono text-xl sm:text-2xl font-bold text-white mb-1">
                        {metric.val}
                      </div>
                      <div className="font-sans text-[11px] text-neutral-400">
                        {metric.sub}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Technical Microstructural Wireframe / Laser Metrology Readout */}
                <div className="p-4 bg-black/80 border border-neutral-800/80 rounded-sm">
                  <div className="flex items-center justify-between font-mono text-[10px] text-neutral-400 mb-3">
                    <span className="text-aether-amber uppercase font-semibold">SPECTROGRAPHIC RETICLE</span>
                    <span>100X ELECTRON MICROSCOPY</span>
                  </div>

                  {/* Bespoke Technical SVG Diagram */}
                  <div className="w-full h-24 relative overflow-hidden flex items-center justify-center bg-neutral-950/70 border border-neutral-800">
                    <svg className="w-full h-full stroke-neutral-700" viewBox="0 0 300 80">
                      {/* Grid Lines */}
                      <line x1="0" y1="20" x2="300" y2="20" strokeWidth="0.5" strokeDasharray="2 4" />
                      <line x1="0" y1="40" x2="300" y2="40" strokeWidth="0.8" stroke="#f59e0b" strokeOpacity="0.3" />
                      <line x1="0" y1="60" x2="300" y2="60" strokeWidth="0.5" strokeDasharray="2 4" />
                      <line x1="75" y1="0" x2="75" y2="80" strokeWidth="0.5" strokeDasharray="2 4" />
                      <line x1="150" y1="0" x2="150" y2="80" strokeWidth="0.8" stroke="#f59e0b" strokeOpacity="0.3" />
                      <line x1="225" y1="0" x2="225" y2="80" strokeWidth="0.5" strokeDasharray="2 4" />
                      
                      {/* Stress Wave / Lattice Line */}
                      {activeMaterial === 0 && (
                        <path
                          d="M 10 40 Q 40 15, 75 40 T 150 40 T 225 40 T 290 40"
                          fill="none"
                          stroke="#f59e0b"
                          strokeWidth="1.5"
                        />
                      )}
                      {activeMaterial === 1 && (
                        <g stroke="#06b6d4" strokeWidth="1.2">
                          <line x1="20" y1="15" x2="280" y2="15" />
                          <line x1="20" y1="35" x2="280" y2="35" />
                          <line x1="20" y1="55" x2="280" y2="55" />
                          <line x1="20" y1="75" x2="280" y2="75" />
                          <line x1="50" y1="5" x2="50" y2="75" strokeDasharray="3 3" />
                          <line x1="120" y1="5" x2="120" y2="75" strokeDasharray="3 3" />
                          <line x1="190" y1="5" x2="190" y2="75" strokeDasharray="3 3" />
                          <line x1="260" y1="5" x2="260" y2="75" strokeDasharray="3 3" />
                        </g>
                      )}
                      {activeMaterial === 2 && (
                        <g stroke="#f59e0b" strokeWidth="1.2">
                          <rect x="40" y="25" width="220" height="30" rx="2" fill="none" />
                          <line x1="100" y1="25" x2="100" y2="55" strokeDasharray="2 2" />
                          <line x1="160" y1="25" x2="160" y2="55" strokeWidth="2" stroke="#ffffff" />
                          <line x1="160" y1="40" x2="250" y2="40" strokeWidth="3" stroke="#f59e0b" />
                        </g>
                      )}

                      {/* Optical Caliper Marks */}
                      <circle cx="150" cy="40" r="3" fill="#f59e0b" />
                      <circle cx="150" cy="40" r="8" fill="none" stroke="#f59e0b" strokeWidth="0.8" strokeDasharray="1 2" />
                    </svg>

                    <div className="absolute bottom-1 right-2 font-mono text-[9px] text-neutral-500">
                      LASER INTERFEROMETRY: ZERO BACKLASH
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-neutral-800 flex items-center justify-between font-mono text-[10px] text-neutral-400">
                <span>NON-DESTRUCTIVE TESTING</span>
                <span className="text-white font-medium">100% C-SCAN PASSED</span>
              </div>

            </div>

          </div>

        </div>

        {/* Manufacturing & Metrology Certification Standard Docket */}
        <div className="mt-8 border border-neutral-800 bg-[#060609] p-6 sm:p-8 rounded-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            {/* Custom Coordinate Measuring Reticle */}
            <div className="w-12 h-12 rounded-sm bg-neutral-900 border border-neutral-750 flex items-center justify-center shrink-0">
              <svg viewBox="0 0 24 24" className="w-6 h-6 stroke-aether-amber fill-none" strokeWidth="1.5">
                <circle cx="12" cy="12" r="9" />
                <circle cx="12" cy="12" r="3" />
                <line x1="12" y1="1" x2="12" y2="5" />
                <line x1="12" y1="19" x2="12" y2="23" />
                <line x1="1" y1="12" x2="5" y2="12" />
                <line x1="19" y1="12" x2="23" y2="12" />
              </svg>
            </div>
            <div>
              <div className="font-display font-bold text-white text-lg tracking-tight uppercase">
                COORDINATE MEASURING MACHINE (CMM) LASER INTERFEROMETER CERTIFIED
              </div>
              <div className="font-sans text-xs text-neutral-400 mt-0.5">
                Each titanium cranial segment and carbon joint spar undergoes 48 hours of continuous laser interferometry to verify sub-micron spatial conformity.
              </div>
            </div>
          </div>

          <div className="font-mono text-xs text-neutral-400 shrink-0 border-t md:border-t-0 md:border-l border-neutral-800 pt-4 md:pt-0 md:pl-6">
            <div className="text-[10px] text-neutral-500 uppercase tracking-wider mb-1">AEROSPACE STANDARD</div>
            <div className="text-white font-semibold tracking-wide">DIN EN ISO 9001 // AS9100D</div>
          </div>
        </div>

      </div>
    </section>
  );
};
