# Techfest IIT Bombay — Cyborg-Themed Landing Page

A responsive, futuristic **Cyborg-Themed Landing Page** built for the **Techfest IIT Bombay Campus Ambassador Program** task. Designed with clean semantic HTML5, modern CSS3 HUD aesthetics, and zero-dependency Vanilla JavaScript.

## Features

- **Neural Boot Preloader**: Techfest-inspired interactive loading sequence with animated SVG HUD rings, live diagnostic log feed, progress percentage, bypass option, and footer replay button.
- **Responsive Design**: Fluid layout across mobile (`360px+`), tablet (`768px+`), and desktop (`1220px+`) viewports, including a slide-down mobile navigation drawer.
- **Ambient Neural Network Canvas**: Real-time interactive `<canvas>` particle mesh with cursor response and `prefers-reduced-motion` support.
- **Interactive Cybernetic Core Diagnostics**: Switch between *Neural Cortex*, *Bio-Titanium*, and *Quantum Link* subsystems to inspect live animated telemetry bars and specs.
- **Spotlight Arena Cards & Mission Timeline**: Cursor-reactive cybernetic spotlight cards and tabbed execution phases.
- **Live Holographic Cyber-Pass Generator**: Real-time 3D-tilt Campus Ambassador / Operative pass preview that updates dynamically as you fill in your registration details.

## Project Structure

```text
├── index.html          # Semantic HTML5 structure & preloader
├── css/
│   └── styles.css      # Cyborg HUD design system & responsive breakpoints
├── js/
│   └── main.js         # Preloader, canvas particles, tabs, timeline & Cyber-Pass
└── assets/
    ├── cyborg-hero.jpg # Custom cybernetic android hero artwork
    └── cyber-core.jpg  # Custom 3D quantum neural core render
```

## Quick Start / GitHub Pages

1. Clone or download the repository.
2. Open `index.html` directly in any modern browser, or serve locally:
   ```bash
   npx serve .
   ```
3. To deploy for your Techfest submission, push this repository to GitHub and enable **Settings → Pages → Deploy from branch (`main`)**.
