import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Layers, RefreshCw, Play, Pause, Sparkles, SlidersHorizontal, Activity } from 'lucide-react';

// Frame 1 is normal assembled robot.
// Frame 24 is maximum exploded view with full component separation.
// We preload all frames and map 0%..100% explosion cleanly to frames 0..23.
const TOTAL_FRAMES = 50;
const MAX_EXPLODE_INDEX = 23; // Frame 24 (0-indexed 23)

interface Callout {
  id: string;
  name: string;
  detail: string;
  subDetail: string;
  assembledX: number; // Anchor dot on physical component in assembled pose (Frame 1)
  assembledY: number;
  explodedX: number;  // Anchor dot on separated component in max exploded pose (Frame 24)
  explodedY: number;
  labelX: number;     // Monospace CAD tag position (% from left)
  labelY: number;     // Monospace CAD tag position (% from top)
  align: 'left' | 'right';
  minProgress: number; // Separation threshold to fade in
}

const CALLOUTS: Callout[] = [
  {
    id: 'titanium-shell',
    name: 'Grade-5 Titanium Shell',
    detail: 'Brushed Ti-6Al-4V Cranial Faceplate',
    subDetail: '1.8mm CNC-milled impact envelope',
    assembledX: 62.0,
    assembledY: 36.0,
    explodedX: 23.0,
    explodedY: 32.0,
    labelX: 2,
    labelY: 10,
    align: 'left',
    minProgress: 0.65,
  },
  {
    id: 'optical-array',
    name: 'Bionic Optical Array',
    detail: 'Binocular Foveated Sensors',
    subDetail: '144dB HDR multi-spectral perception',
    assembledX: 60.5,
    assembledY: 29.5,
    explodedX: 37.0,
    explodedY: 28.0,
    labelX: 2,
    labelY: 32,
    align: 'left',
    minProgress: 0.65,
  },
  {
    id: 'tactile-actuators',
    name: 'Tactile Micro-Actuators',
    detail: 'Articulated Finger Micro-Servos',
    subDetail: 'Sub-millinewton haptic compliance feedback',
    assembledX: 57.5,
    assembledY: 56.5,
    explodedX: 9.0,
    explodedY: 65.0,
    labelX: 2,
    labelY: 54,
    align: 'left',
    minProgress: 0.65,
  },
  {
    id: 'quantum-core',
    name: 'Quantum Neural Processor',
    detail: 'Cryo-Annealed Sternum Core',
    subDetail: '128-Billion synapse neuromorphic engine',
    assembledX: 64.0,
    assembledY: 72.0,
    explodedX: 51.0,
    explodedY: 79.5,
    labelX: 2,
    labelY: 76,
    align: 'left',
    minProgress: 0.65,
  },
  {
    id: 'neural-temple',
    name: 'Neural Temple Core',
    detail: 'Glowing Circular Transceiver Core',
    subDetail: 'Concentric 820 THz optical halo',
    assembledX: 72.5,
    assembledY: 21.5,
    explodedX: 79.5,
    explodedY: 22.5,
    labelX: 79,
    labelY: 8,
    align: 'right',
    minProgress: 0.65,
  },
  {
    id: 'neck-hydraulics',
    name: 'Neck Hydraulic Actuators',
    detail: 'Cervical Linear Micro-Pistons',
    subDetail: '180 Nm holding torque dynamic stabilization',
    assembledX: 63.0,
    assembledY: 52.0,
    explodedX: 57.0,
    explodedY: 53.0,
    labelX: 79,
    labelY: 46,
    align: 'right',
    minProgress: 0.65,
  },
  {
    id: 'carbon-shoulder',
    name: 'Carbon-Fiber Weave',
    detail: 'Toray T1000 Woven Ballistic Spar',
    subDetail: '7,060 MPa autoclave composite cage',
    assembledX: 79.5,
    assembledY: 77.5,
    explodedX: 92.5,
    explodedY: 81.0,
    labelX: 79,
    labelY: 76,
    align: 'right',
    minProgress: 0.65,
  },
];

export const ExplodedView: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loadedCount, setLoadedCount] = useState(0);
  const [isReady, setIsReady] = useState(false);
  
  // Animation / Lerp state
  const targetFrameRef = useRef<number>(0);
  const currentFrameRef = useRef<number>(0);
  const animationFrameIdRef = useRef<number | null>(null);
  const pingPongDirectionRef = useRef<number>(1);
  
  const [displayFrame, setDisplayFrame] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [isPinned, setIsPinned] = useState(false);

  // Preload all 50 frames
  useEffect(() => {
    let mounted = true;
    const loadedImages: HTMLImageElement[] = [];
    let loaded = 0;

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      const frameNum = String(i).padStart(3, '0');
      img.src = `/assets/robot/exploded-frames/frame_${frameNum}.jpg`;
      
      img.onload = () => {
        if (!mounted) return;
        loaded++;
        setLoadedCount(loaded);
        if (loaded === TOTAL_FRAMES) {
          setIsReady(true);
        }
      };

      loadedImages.push(img);
    }

    setImages(loadedImages);

    return () => {
      mounted = false;
    };
  }, []);

  // Main Draw & Lerp Loop
  const renderFrame = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || images.length === 0) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Ping-pong auto-play between 0 (assembled) and MAX_EXPLODE_INDEX (23 - fully exploded)
    if (isAutoPlaying) {
      targetFrameRef.current += 0.25 * pingPongDirectionRef.current;
      if (targetFrameRef.current >= MAX_EXPLODE_INDEX) {
        targetFrameRef.current = MAX_EXPLODE_INDEX;
        pingPongDirectionRef.current = -1;
      } else if (targetFrameRef.current <= 0) {
        targetFrameRef.current = 0;
        pingPongDirectionRef.current = 1;
      }
    }

    // Smooth Lerp Spring
    const diff = targetFrameRef.current - currentFrameRef.current;
    currentFrameRef.current += diff * 0.14;

    const roundedFrame = Math.max(0, Math.min(MAX_EXPLODE_INDEX, Math.round(currentFrameRef.current)));
    setDisplayFrame(roundedFrame);

    const activeImg = images[roundedFrame];
    if (activeImg && activeImg.complete && activeImg.naturalWidth > 0) {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      
      if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, rect.width, rect.height);

      const imgAspect = activeImg.naturalWidth / activeImg.naturalHeight;
      const canvasAspect = rect.width / rect.height;

      let drawWidth = rect.width;
      let drawHeight = rect.height;
      let offsetX = 0;
      let offsetY = 0;

      if (canvasAspect > imgAspect) {
        drawHeight = rect.height;
        drawWidth = drawHeight * imgAspect;
        offsetX = (rect.width - drawWidth) / 2;
      } else {
        drawWidth = rect.width;
        drawHeight = drawWidth / imgAspect;
        offsetY = (rect.height - drawHeight) / 2;
      }

      ctx.drawImage(activeImg, offsetX, offsetY, drawWidth, drawHeight);
      ctx.restore();
    }

    animationFrameIdRef.current = requestAnimationFrame(renderFrame);
  }, [images, isAutoPlaying]);

  useEffect(() => {
    animationFrameIdRef.current = requestAnimationFrame(renderFrame);
    return () => {
      if (animationFrameIdRef.current) {
        cancelAnimationFrame(animationFrameIdRef.current);
      }
    };
  }, [renderFrame]);

  // Mouse Move Scrubbing Handler: maps left (0) to right (MAX_EXPLODE_INDEX)
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isAutoPlaying || isPinned) return;
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const relativeX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    
    // Map X coordinate cleanly to frames 0..MAX_EXPLODE_INDEX
    targetFrameRef.current = relativeX * MAX_EXPLODE_INDEX;
  };

  const handleMouseEnter = () => {
    if (isAutoPlaying || isPinned) return;
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    if (isAutoPlaying || isPinned) return;
    setIsHovered(false);
    // Smoothly retract back to frame 0 (normal assembled robot)
    targetFrameRef.current = 0;
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    targetFrameRef.current = val;
    setIsPinned(true);
    setIsAutoPlaying(false);
  };

  const progress = displayFrame / MAX_EXPLODE_INDEX;

  return (
    <section id="engineering" className="relative py-28 bg-aether-950 border-t border-white/[0.06] overflow-hidden scroll-mt-24">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[450px] bg-aether-amber/[0.04] rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute inset-0 bg-radial-vignette pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div>
            <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.25em] text-neutral-400 uppercase mb-4">
              <span className="text-aether-amber font-bold">03</span>
              <span className="w-6 h-px bg-neutral-800" />
              <span>MECHATRONIC DECOMPOSITION</span>
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white uppercase tracking-tight leading-[1.08]">
              INTERACTIVE <br />
              <span className="text-aether-amber">
                EXPLODED ARCHITECTURE
              </span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
            <div className="px-3.5 py-2 bg-neutral-950 border border-neutral-800 rounded-sm font-mono text-[11px] text-neutral-300 flex items-center gap-2.5">
              <span className="w-1.5 h-1.5 bg-aether-amber animate-pulse shrink-0" />
              <span className="tracking-wide">HOVER / SCRUB TO SEPARATE CHASSIS</span>
            </div>

            <button
              onClick={() => {
                setIsAutoPlaying(!isAutoPlaying);
                setIsPinned(false);
              }}
              className="px-4 py-2 bg-neutral-950 hover:bg-neutral-900 border border-neutral-800 hover:border-neutral-600 text-white font-mono text-xs uppercase tracking-wider rounded-sm transition-colors flex items-center justify-center gap-2 cursor-pointer active:translate-y-0.5"
            >
              {isAutoPlaying ? <Pause className="w-3.5 h-3.5 text-aether-amber" /> : <Play className="w-3.5 h-3.5 text-aether-amber" />}
              <span>{isAutoPlaying ? 'Pause Cycle' : 'Auto Deconstruct'}</span>
            </button>
          </div>
        </div>

        {/* Main Interactive Stage */}
        <div 
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className="relative w-full max-w-5xl mx-auto rounded-sm bg-neutral-950/80 border border-white/15 p-2 sm:p-4 shadow-2xl transition-all duration-300 group select-none"
        >
          {/* Corner HUD Bracket accents */}
          <div className="hud-corner-tl" />
          <div className="hud-corner-tr" />
          <div className="hud-corner-bl" />
          <div className="hud-corner-br" />

          {/* Top Telemetry Header Bar */}
          <div className="flex flex-wrap items-center justify-between px-3 py-2 border-b border-white/[0.08] font-mono text-[11px] text-neutral-400 gap-2">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 text-neutral-300">
                <Layers className="w-3.5 h-3.5 text-aether-amber" />
                EXPLODED CAD VISUALIZER
              </span>
              <span className="text-neutral-600 hidden sm:inline">|</span>
              <span className="text-neutral-400 hidden sm:inline">SERIES // AE-01-EXP</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-neutral-400">
                SEPARATION:{' '}
                <span className="text-aether-amber font-bold">
                  {(progress * 100).toFixed(0)}%
                </span>
              </div>
              <div className="text-neutral-400">
                FRAME:{' '}
                <span className="text-white font-bold">
                  {String(displayFrame + 1).padStart(3, '0')}
                </span>{' '}
                / {MAX_EXPLODE_INDEX + 1}
              </div>
            </div>
          </div>

          {/* Canvas Viewing Stage with Preloader & Leader Lines */}
          <div className="relative w-full aspect-[16/9] bg-black/95 overflow-hidden flex items-center justify-center">
            
            {/* Preloader if assets are buffering */}
            {!isReady && (
              <div className="absolute inset-0 z-30 bg-black/95 flex flex-col items-center justify-center gap-4">
                <div className="w-12 h-12 rounded-full border-2 border-dashed border-aether-amber animate-spin" />
                <div className="font-mono text-xs text-neutral-400 tracking-wider">
                  PRELOADING VOLUMETRIC SCHEMATICS: {Math.round((loadedCount / TOTAL_FRAMES) * 100)}%
                </div>
                <div className="w-48 h-1 bg-neutral-900 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-aether-amber transition-all duration-150" 
                    style={{ width: `${(loadedCount / TOTAL_FRAMES) * 100}%` }}
                  />
                </div>
              </div>
            )}

            {/* The 60fps HTML5 Canvas */}
            <canvas
              ref={canvasRef}
              className="w-full h-full object-contain cursor-crosshair z-10"
            />

            {/* Subtle Grid overlay for technical blueprint look */}
            <div className="absolute inset-0 bg-grid-tech opacity-35 pointer-events-none z-10" />

            {/* Dynamic Precision Callout Labels with SVG Leader Lines (Fade in when exploded) */}
            {CALLOUTS.map((callout) => {
              const isVisible = progress >= callout.minProgress;
              const opacity = Math.min(1, Math.max(0, (progress - callout.minProgress) / 0.22));

              // Dynamic Kinematic Tracking: interpolate anchor dot from assembled pose to exploded pose
              const currentX = callout.assembledX + (callout.explodedX - callout.assembledX) * progress;
              const currentY = callout.assembledY + (callout.explodedY - callout.assembledY) * progress;

              return (
                <div
                  key={callout.id}
                  className="absolute pointer-events-none z-20 transition-opacity duration-300 hidden md:block"
                  style={{
                    inset: 0,
                    opacity: isVisible ? opacity : 0,
                  }}
                >
                  {/* SVG Leader Line connecting component anchor (currentX, currentY) to label (labelX, labelY) */}
                  <svg className="absolute inset-0 w-full h-full">
                    {/* Glowing reticle at the physical component */}
                    <circle
                      cx={`${currentX}%`}
                      cy={`${currentY}%`}
                      r="4"
                      fill="#f59e0b"
                      className="shadow-[0_0_10px_#f59e0b]"
                    />
                    <circle
                      cx={`${currentX}%`}
                      cy={`${currentY}%`}
                      r="9"
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth="1.2"
                      strokeDasharray="2 2"
                      opacity="0.9"
                    />
                    
                    {/* Connecting Leader Line to Card Edge */}
                    <line
                      x1={`${currentX}%`}
                      y1={`${currentY}%`}
                      x2={`${callout.align === 'left' ? callout.labelX + 17 : callout.labelX}%`}
                      y2={`${callout.labelY + 2.5}%`}
                      stroke="rgba(245, 158, 11, 0.65)"
                      strokeWidth="1.2"
                      strokeDasharray="4 2"
                    />
                    <circle
                      cx={`${callout.align === 'left' ? callout.labelX + 17 : callout.labelX}%`}
                      cy={`${callout.labelY + 2.5}%`}
                      r="2.5"
                      fill="#f59e0b"
                    />
                  </svg>

                  {/* Monospace Callout Badge */}
                  <div
                    className={`absolute p-2.5 rounded-sm bg-black/92 border border-aether-amber/40 backdrop-blur-md w-52 shadow-2xl ${
                      callout.align === 'right' ? 'text-right' : 'text-left'
                    }`}
                    style={{
                      left: `${callout.labelX}%`,
                      top: `${callout.labelY}%`,
                    }}
                  >
                    <div className="font-mono text-[9px] uppercase tracking-widest text-aether-amber font-semibold">
                      [ {callout.name} ]
                    </div>
                    <div className="font-display font-medium text-xs text-white mt-0.5 leading-snug">
                      {callout.detail}
                    </div>
                    <div className="font-mono text-[9px] text-neutral-400 mt-1 leading-tight">
                      {callout.subDetail}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Watermark / State Badge */}
            <div className="absolute bottom-3 left-3 z-20 pointer-events-none font-mono text-[10px] text-neutral-400 bg-black/75 px-2.5 py-1 rounded border border-white/10">
              STATE: {progress > 0.08 ? (progress > 0.8 ? 'MAX_SEPARATION_INSPECT' : 'TRANSLATIONAL_EXPANSION') : 'NORMAL_ASSEMBLED_REST'}
            </div>

          </div>

          {/* Bottom Interactive Scrub Control Bar */}
          <div className="mt-3 pt-3 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 px-2">
            
            {/* Scrubber Slider */}
            <div className="w-full sm:flex-1 flex items-center gap-3">
              <span className="font-mono text-[10px] uppercase text-neutral-500 whitespace-nowrap shrink-0">
                0% Assembled
              </span>
              <input
                type="range"
                min={0}
                max={MAX_EXPLODE_INDEX}
                value={displayFrame}
                onChange={handleSliderChange}
                onInput={handleSliderChange}
                className="w-full h-1.5 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-aether-amber focus:outline-none"
              />
              <span className="font-mono text-[10px] uppercase text-aether-amber font-semibold whitespace-nowrap shrink-0">
                100% Exploded
              </span>
            </div>

            {/* Reset Button */}
            <button
              onClick={() => {
                targetFrameRef.current = 0;
                setIsPinned(false);
                setIsAutoPlaying(false);
              }}
              className="w-full sm:w-auto px-3 py-1.5 sm:py-1 bg-black/50 hover:bg-neutral-800 border border-white/10 text-neutral-400 hover:text-white font-mono text-[11px] uppercase tracking-wider rounded transition-colors flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
            >
              <RefreshCw className="w-3 h-3 text-aether-amber" />
              <span>Reset to Neutral</span>
            </button>

          </div>

        </div>

        {/* Revealed Components Technical Specification Strip */}
        <div className="mt-14 max-w-5xl mx-auto border border-neutral-800 bg-neutral-950/80 rounded-sm overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-neutral-800">
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10px] text-aether-amber uppercase tracking-wider font-semibold">[ SUBSYSTEM // 01 ]</span>
                <span className="font-mono text-[10px] text-neutral-500">200K HRS</span>
              </div>
              <h4 className="font-display font-bold text-white text-base tracking-tight mb-2 uppercase">
                INTERNAL MECHATRONICS
              </h4>
              <p className="font-sans text-xs text-neutral-300 leading-relaxed">
                Brushless frameless torque servos, closed cooling loops, and zero-backlash strain-wave reducers rated for 200,000 continuous hours without maintenance.
              </p>
            </div>

            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10px] text-aether-amber uppercase tracking-wider font-semibold">[ SUBSYSTEM // 02 ]</span>
                <span className="font-mono text-[10px] text-neutral-500">TI-6AL-4V</span>
              </div>
              <h4 className="font-display font-bold text-white text-base tracking-tight mb-2 uppercase">
                HARMONIC CRANIAL SHIELD
              </h4>
              <p className="font-sans text-xs text-neutral-300 leading-relaxed">
                Aerospace Grade-5 titanium plates dissipate thermal radiation from the optical compute node while isolating sensory cameras from high-current magnetic flux.
              </p>
            </div>

            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10px] text-aether-amber uppercase tracking-wider font-semibold">[ SUBSYSTEM // 03 ]</span>
                <span className="font-mono text-[10px] text-neutral-500">10,000 HZ</span>
              </div>
              <h4 className="font-display font-bold text-white text-base tracking-tight mb-2 uppercase">
                TACTILE MOTOR FEEDBACK
              </h4>
              <p className="font-sans text-xs text-neutral-300 leading-relaxed">
                Each distal phalanx embeds miniature piezoelectric force arrays delivering 10,000 samples/sec continuous contact impedance telemetry.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
