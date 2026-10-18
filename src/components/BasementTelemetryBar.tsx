import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Activity, Compass, Cpu } from 'lucide-react';
import { isSoundEnabled, toggleSound, playMechanicalClick } from '../utils/soundEffects';

export const BasementTelemetryBar: React.FC = () => {
  const [fps, setFps] = useState<number>(60);
  const [scrollPercent, setScrollPercent] = useState<number>(0);
  const [soundOn, setSoundOn] = useState<boolean>(true);
  const [utcTime, setUtcTime] = useState<string>('');

  useEffect(() => {
    // FPS tracking loop
    let frameCount = 0;
    let lastTime = performance.now();
    let animId: number;

    const measureFps = (now: number) => {
      frameCount++;
      if (now - lastTime >= 1000) {
        setFps(Math.round((frameCount * 1000) / (now - lastTime)));
        frameCount = 0;
        lastTime = now;
      }
      animId = requestAnimationFrame(measureFps);
    };

    animId = requestAnimationFrame(measureFps);

    // Scroll percentage
    const handleScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.round((window.scrollY / maxScroll) * 100) : 0;
      setScrollPercent(pct);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // Clock
    const timer = setInterval(() => {
      const now = new Date();
      setUtcTime(now.toTimeString().split(' ')[0] + ' UTC');
    }, 1000);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('scroll', handleScroll);
      clearInterval(timer);
    };
  }, []);

  const handleSoundToggle = () => {
    const newState = toggleSound();
    setSoundOn(newState);
    if (newState) {
      playMechanicalClick(2200, 0.03);
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-black/90 border-t border-neutral-850 px-4 py-1.5 font-mono text-[10px] text-neutral-400 backdrop-blur-md hidden sm:flex items-center justify-between select-none">
      
      {/* Left: System Status & Live FPS */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 bg-emerald-500 animate-pulse" />
          <span className="text-white font-semibold">AETHER // KERNEL RUNNING</span>
        </div>
        <span className="text-neutral-700">|</span>
        <div className="flex items-center gap-1">
          <Activity className="w-3 h-3 text-aether-amber" />
          <span className="text-neutral-300">{fps} FPS</span>
        </div>
        <span className="text-neutral-700">|</span>
        <div className="text-neutral-400 hidden md:block">
          GPU SHADER: ACTIVE
        </div>
      </div>

      {/* Center: Scroll Depth & Coordinates */}
      <div className="flex items-center gap-4">
        <div>
          TRAJECTORY: <span className="text-aether-amber font-bold">{scrollPercent}%</span>
        </div>
        <span className="text-neutral-700">|</span>
        <div className="text-neutral-500 hidden lg:block">
          37.7749° N · 122.4194° W
        </div>
        <span className="text-neutral-700 hidden lg:inline">|</span>
        <div className="text-neutral-400 hidden lg:block">
          {utcTime || 'SYSTEM TIME'}
        </div>
      </div>

      {/* Right: Sound Synthesizer & Spec Sheet Shortcut */}
      <div className="flex items-center gap-3">
        <button
          onClick={handleSoundToggle}
          className="flex items-center gap-1.5 text-neutral-400 hover:text-white transition-colors cursor-pointer px-1.5 py-0.5 rounded border border-neutral-800 hover:border-neutral-600 active:translate-y-0.5"
          title="Toggle Synthesized Mechanical Audio Feedback"
        >
          {soundOn ? (
            <>
              <Volume2 className="w-3 h-3 text-aether-amber" />
              <span>SFX ON</span>
            </>
          ) : (
            <>
              <VolumeX className="w-3 h-3 text-neutral-500" />
              <span className="text-neutral-500">SFX MUTED</span>
            </>
          )}
        </button>

        <a
          href="#specs"
          className="text-neutral-500 hover:text-aether-amber transition-colors hidden xl:inline"
        >
          [ SPEC // 1.4 ]
        </a>
      </div>

    </div>
  );
};
