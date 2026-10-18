# AETHER-01 // Autonomous Cognitive Humanoid Platform

> **"Beyond automation. Pure cognition."**

[![Vite](https://img.shields.io/badge/Vite-6.4-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=flat-square&logo=react&logoColor=black)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Lenis](https://img.shields.io/badge/Lenis-Smooth_Scroll-000000?style=flat-square)](https://lenis.dev/)
[![Git LFS](https://img.shields.io/badge/Git_LFS-Tracked_Assets-F05032?style=flat-square&logo=git-lfs&logoColor=white)](https://git-lfs.github.com/)

---

## Overview

**AETHER-01** is a cinematic, keynote-grade digital presentation of a fictional next-generation autonomous cognitive humanoid robot. Designed from the ground up to embody the visual and mechatronic authority of premier aerospace laboratories and industrial design institutions (NASA JPL, Leica, Tesla Optimus, teenage engineering).

Rejecting generic SaaS tropes, corporate gradients, and template cards, AETHER-01 presents an authentic industrial architecture: pitch-black obsidian surfaces (`#030305`), monolithic Syne typography, hairline CNC perimeter dividers, real metallurgical specifications, and sub-micron tolerance metrology.

---

## Architectural Systems

```
AETHER-01 PLATFORM ARCHITECTURE
├── 01 // ARCHITECTURAL MANIFEST
│   ├── Bionic Optical Perception (120 Hz Depth LiDAR + RGB-IR)
│   ├── Synaptic Processing Grid (128B Reconfigurable Synapses)
│   └── Kinetic Equilibrium (52 Harmonic Brushless Axes)
├── 02 // NEURAL COMPUTATION & PERCEPTION
│   ├── Titan-Q Neuromorphic Substrate (4.8 PFLOPS Local Inference)
│   ├── Temporal Optical Halo Transceiver (5.4 GHz Lock)
│   └── Deterministic Safety Grid (< 0.4 ms Collision Mitigation)
├── 03 // MECHATRONIC DECOMPOSITION (INTERACTIVE EXPLODED CAD)
│   ├── 60 FPS HTML5 Canvas Dual-Directional Frame Scrubbing
│   └── Kinematic Leader Lines Tracking Real-Time Component Trajectories
├── 04 // METALLURGICAL SYNTHESIS & COMPOSITES
│   ├── Monolithic Grade-5 Ti-6Al-4V Cranial Shell (950 MPa Yield)
│   ├── Toray T1000 Autoclave Pre-Preg Carbon Clavicle Spars (7,060 MPa)
│   ├── Diamond-DLC Hermetic Micro-Hydraulics (240 Bar Peak)
│   └── CMM Laser Interferometer Certification (DIN EN ISO 9001 / AS9100D)
├── 05 // PRECISION DATASHEET & TOLERANCE MATRIX
│   └── 22 Verified Engineering Parameters with ISO 9283 Tolerances
└── 06 // ALLOCATION DOCKET & COMMISSIONING
    ├── Class 01: Founder Specification (Serialized #001-100)
    ├── Class 02: Commercial Fleet Deployment (SLA Hot-Swap)
    ├── Class 03: Cognitive Research Cluster (C++ / ROS 2 API Access)
    └── Military-Spec Pelican Air Flight Crate Manifest
```

---

## Key Creative Engineering Innovations

### 1. Interactive Exploded View Engine (60 FPS)
- **Asset Pipeline**: 50 preloaded volumetric CAD renders tracked via Git LFS.
- **Physics**: Smooth linear interpolation (lerp) scrubbing across assembled and fully deconstructed states.
- **Dynamic Leader Lines**: Mathematical interpolation between assembled anchor coordinates and exploded component locations, updating SVG reticles and monospace labels in real-time.

### 2. Lenis Inertial Smooth Scrolling
- Powered by `lenis` with exponential ease-out curves ($\text{easing}(t) = \min(1, 1.001 - 2^{-10t})$), giving page navigation the fluid, weighted momentum characteristic of high-end design agencies.

### 3. WebGL Dark Ambient Liquid Wave Shader
- GPU fragment shader running on an un-intrusive full-viewport canvas.
- Multi-octave simplex noise calculates liquid metal currents with amber (`#f59e0b`) caustics and cyan (`#06b6d4`) optical caustics reacting dynamically to mouse coordinates.

### 4. Basement.studio Telemetry & Web Audio Synthesis
- Fixed hardware telemetry console displaying real-time FPS counter, scroll depth percentage, global coordinates, and system time.
- Zero-dependency Web Audio API synthesizer generating tactile 12ms mechanical relay clicks on interactions and an 80Hz harmonic servo hum when hovering robot reticles.

---

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18.0.0 or higher)
- [Git](https://git-scm.com/) and [Git LFS](https://git-lfs.github.com/)

### Clone Repository & Pull Git LFS Assets
```bash
git clone https://github.com/prabinKarki-198/AETHER.git
cd AETHER

# Initialize Git LFS and pull high-resolution product frames
git lfs install
git lfs pull
```

### Install Dependencies & Run Locally
```bash
npm install
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build
```bash
npm run build
npm run preview
```

---

## Project Structure

```
d:/Robotics
├── public/
│   ├── assets/
│   │   └── robot/
│   │       ├── robot.png                       # Primary flagship keynote asset (LFS)
│   │       └── exploded-frames/                # 50 volumetric CAD frame sequence (LFS)
│   │           ├── frame_001.jpg
│   │           └── ... (frame_002 to frame_050)
│   └── favicon.svg                             # Temple Core concentric reticle favicon
├── src/
│   ├── components/
│   │   ├── BasementTelemetryBar.tsx            # Live FPS & audio telemetry bar
│   │   ├── Craftsmanship.tsx                   # Material dissection & spec comparator
│   │   ├── ExplodedView.tsx                    # 60fps canvas exploded view visualizer
│   │   ├── Footer.tsx                          # Technical monograph footer & patent bar
│   │   ├── Hero.tsx                            # Monumental keynote hero & 3D viewport
│   │   ├── Navbar.tsx                          # Obsidian CNC navigation header
│   │   ├── NeuralCore.tsx                      # Synaptic compute & perception architecture
│   │   ├── ProductReveal.tsx                   # 3-modality synchronized manifest
│   │   ├── ReservationCTA.tsx                  # Hardware commission terminal & manifest
│   │   ├── RoboticBackToTop.tsx                # Circular progress & android thruster
│   │   ├── ShaderGradientBackground.tsx        # WebGL liquid dark ambient shader
│   │   └── SynapticCanvas.tsx                  # 3D synaptic node canvas
│   ├── utils/
│   │   └── soundEffects.ts                     # Web Audio API mechanical sound synthesis
│   ├── App.tsx                                 # Lenis smooth scroll & application root
│   ├── index.css                               # Tailwind CSS & precision HUD crosshairs
│   └── main.tsx                                # React 18 DOM mount
├── .gitattributes                              # Git LFS tracking rules for images
├── .gitignore                                  # Production clean git exclusions
├── index.html                                  # Keynote metadata, Open Graph & Twitter Cards
├── package.json                                # Dependencies & build scripts
├── tailwind.config.js                          # Syne, Plus Jakarta Sans, JetBrains Mono
└── vite.config.ts                              # Vite production bundler configuration
```

---

## Technical Specifications

| Parameter | Specification | Standard / Tolerance |
| :--- | :--- | :--- |
| **Cranial Plating** | Vacuum-Arc Remelted Ti-6Al-4V Grade-5 Titanium | $\pm 0.005\text{ mm}$ CNC Milled |
| **Thoracic Spars** | Toray T1000 2x2 Twill 3K Pre-Preg Matrix | $7,060\text{ MPa}$ Tensile |
| **Cervical Actuators** | Dual-acting Micro-Hydraulics with DLC Diamond Seals | $240\text{ Bar}$ / $180\text{ Nm}$ |
| **Neural Substrate** | Titan-Q 3nm Cryo-Annealed Neuromorphic Lattice | $4.8\text{ PFLOPS}$ FP8 Equivalence |
| **Kinematic Loop** | End-Effector Tactile Sensor to Harmonic Motor Loop | $0.8\text{ ms}$ Deterministic |
| **Chassis Metrology** | 48-Hour Continuous Laser Interferometer Inspection | DIN EN ISO 9001 / AS9100D |

---

## License & Legal

© 2026 AETHER Robotics Corp. All rights reserved.  
Patents pending worldwide for Autonomous Cognitive Kinematics and Neuromorphic Optical Array Packaging.
