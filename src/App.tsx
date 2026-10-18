import React, { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductReveal } from './components/ProductReveal';
import { NeuralCore } from './components/NeuralCore';
import { ExplodedView } from './components/ExplodedView';
import { Craftsmanship } from './components/Craftsmanship';
import { TechSpecs } from './components/TechSpecs';
import { ReservationCTA } from './components/ReservationCTA';
import { Footer } from './components/Footer';
import { RoboticBackToTop } from './components/RoboticBackToTop';
import { ShaderGradientBackground } from './components/ShaderGradientBackground';
import { BasementTelemetryBar } from './components/BasementTelemetryBar';

export function App() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Initialize Lenis smooth inertial scroll (Studio Freight / Basement.studio style)
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.8,
    });

    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    const animId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(animId);
      lenis.destroy();
    };
  }, []);

  const scrollToEngineering = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo('#engineering', { offset: -60, duration: 1.4 });
    } else {
      const el = document.getElementById('engineering');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToReservation = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo('#reservation', { offset: -60, duration: 1.4 });
    } else {
      const el = document.getElementById('reservation');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#030305] text-aether-silver flex flex-col font-sans selection:bg-aether-amber selection:text-black relative">
      
      {/* 1. WebGL Dark Ambient Liquid Waves (ShaderGradient / Unicorn Studio inspired) */}
      <ShaderGradientBackground />

      {/* 2. Top Fixed Navigation */}
      <Navbar onReserveClick={scrollToReservation} />

      {/* 3. Main Narrative Flow */}
      <main className="flex-1 relative z-10">
        {/* Hero */}
        <Hero 
          onExploreEngineering={scrollToEngineering} 
          onReserveClick={scrollToReservation} 
        />

        {/* Product Reveal */}
        <ProductReveal />

        {/* Neural Core */}
        <NeuralCore />

        {/* Interactive Exploded View */}
        <ExplodedView />

        {/* Craftsmanship & Metallurgy */}
        <Craftsmanship />

        {/* Technical Specifications */}
        <TechSpecs />

        {/* Final Reservation CTA */}
        <ReservationCTA />
      </main>

      {/* 4. Footer */}
      <Footer />

      {/* 5. Floating Robotic Back to Top Action */}
      <RoboticBackToTop />

      {/* 6. Basement.studio-inspired Live Telemetry & Audio Synthesizer Bar */}
      <BasementTelemetryBar />
    </div>
  );
}

export default App;
