/* ==========================================================================
   TECHFEST IIT BOMBAY // CYBORG NEXUS — INTERACTIVE CONTROLLER
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initNeuralCanvas();
  initNavigation();
  initScrollReveal();
  initCoreSpecs();
  initTimeline();
  initSpotlightCards();
  initCyberPassPortal();
});

/* --------------------------------------------------------------------------
   1. Neural Boot Preloader (with Replay support for demo showcases)
   -------------------------------------------------------------------------- */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  const percentEl = document.getElementById('loader-percent');
  const barEl = document.getElementById('loader-bar');
  const logEl = document.getElementById('loader-log');
  const skipBtn = document.getElementById('skip-loader');
  const replayBtn = document.getElementById('replay-loader');

  if (!preloader) return;

  const bootLogs = [
    { at: 0, text: 'INITIALIZING NEURAL INTERFACE...' },
    { at: 28, text: 'SYNCING CORTEX TELEMETRY...' },
    { at: 58, text: 'CALIBRATING CYBORG OPTICS...' },
    { at: 85, text: 'TECHFEST IIT BOMBAY // READY' }
  ];

  let timerId = null;

  function finishBoot() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
    percentEl.textContent = '100%';
    barEl.style.width = '100%';
    logEl.textContent = 'NEXUS LINK ESTABLISHED';
    setTimeout(() => {
      preloader.classList.add('is-hidden');
      document.body.classList.remove('is-loading');
    }, 240);
  }

  function runBoot() {
    if (timerId) clearInterval(timerId);
    let progress = 0;
    preloader.classList.remove('is-hidden');
    document.body.classList.add('is-loading');
    percentEl.textContent = '00%';
    barEl.style.width = '0%';

    timerId = setInterval(() => {
      progress = Math.min(100, progress + Math.floor(Math.random() * 6) + 3);
      percentEl.textContent = `${String(progress).padStart(2, '0')}%`;
      barEl.style.width = `${progress}%`;

      for (let i = bootLogs.length - 1; i >= 0; i--) {
        if (progress >= bootLogs[i].at) {
          logEl.textContent = bootLogs[i].text;
          break;
        }
      }

      if (progress >= 100) {
        finishBoot();
      }
    }, 45);
  }

  skipBtn?.addEventListener('click', finishBoot);
  replayBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    runBoot();
  });

  runBoot();
}

/* --------------------------------------------------------------------------
   2. Ambient Neural Particle Network Canvas
   -------------------------------------------------------------------------- */
function initNeuralCanvas() {
  const canvas = document.getElementById('neural-canvas');
  if (!canvas) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let particles = [];
  const pointer = { x: null, y: null };

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = width < 768 ? 32 : 62;
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      radius: Math.random() * 1.8 + 0.9
    }));
  }

  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
  });
  window.addEventListener('mouseleave', () => {
    pointer.x = null;
    pointer.y = null;
  });

  function render() {
    ctx.clearRect(0, 0, width, height);
    const maxDist = width < 768 ? 110 : 145;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      if (pointer.x !== null) {
        const dx = pointer.x - p.x;
        const dy = pointer.y - p.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 140 && dist > 1) {
          p.x -= (dx / dist) * 0.35;
          p.y -= (dy / dist) * 0.35;
        }
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0, 240, 255, 0.55)';
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dist = Math.hypot(p.x - q.x, p.y - q.y);
        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * 0.24;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(0, 240, 255, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(render);
  }

  resize();
  render();
}

/* --------------------------------------------------------------------------
   3. Sticky Navbar, Mobile Drawer & Scroll-Spy
   -------------------------------------------------------------------------- */
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const toggle = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const mobileLinks = document.querySelectorAll('.mobile-link');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  function closeDrawer() {
    toggle?.classList.remove('is-open');
    drawer?.classList.remove('is-open');
    toggle?.setAttribute('aria-expanded', 'false');
    drawer?.setAttribute('aria-hidden', 'true');
  }

  toggle?.addEventListener('click', () => {
    const isOpen = drawer.classList.toggle('is-open');
    toggle.classList.toggle('is-open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
    drawer.setAttribute('aria-hidden', String(!isOpen));
  });

  mobileLinks.forEach((link) => link.addEventListener('click', closeDrawer));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDrawer();
  });

  window.addEventListener('scroll', () => {
    if (navbar) {
      navbar.classList.toggle('is-scrolled', window.scrollY > 24);
    }

    const scrollPos = window.scrollY + 140;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  });
}

/* --------------------------------------------------------------------------
   4. Scroll Reveal Animations
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const elements = document.querySelectorAll('[data-reveal]');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   5. Interactive Cybernetic Core Specs Tabs
   -------------------------------------------------------------------------- */
function initCoreSpecs() {
  const specsData = {
    cortex: {
      hud: 'MODULE // NEURAL-CORTEX-X9',
      title: 'Synaptic Neural Cortex v4',
      desc: 'Ultra-low-latency photonic neural bridge capable of processing real-time multi-sensor fusion, swarm robotics kinematics, and adaptive AI inference at the edge.',
      bars: [
        { label: 'Synaptic Bandwidth', val: '96%' },
        { label: 'Thermal Stability', val: '89%' },
        { label: 'Autonomous Precision', val: '94%' }
      ],
      latency: '0.12 ms',
      arch: 'Photonic-RISC',
      sec: 'PQ-256 Mesh'
    },
    chassis: {
      hud: 'MODULE // TITANIUM-EXOSHELL',
      title: 'Bio-Titanium Alloy Chassis',
      desc: 'Aerospace-grade carbon-titanium exoskeleton engineered for extreme kinetic resilience in combat robotics arenas while maintaining featherweight agility.',
      bars: [
        { label: 'Tensile Resilience', val: '98%' },
        { label: 'Impact Absorption', val: '92%' },
        { label: 'Mass Efficiency', val: '91%' }
      ],
      latency: '0.04 ms',
      arch: 'Hex-Carbon Matrix',
      sec: 'ISO-99 Armor'
    },
    telemetry: {
      hud: 'MODULE // QUANTUM-LINK-Q7',
      title: 'Quantum Mesh Telemetry',
      desc: 'Deterministic multi-node wireless telemetry connecting autonomous field units and Campus Ambassador command hubs across the IIT Bombay network.',
      bars: [
        { label: 'Packet Integrity', val: '99%' },
        { label: 'Signal Penetration', val: '93%' },
        { label: 'Mesh Synchronization', val: '97%' }
      ],
      latency: '0.08 ms',
      arch: 'Q-Entangled Bus',
      sec: 'Zero-Trust Hub'
    }
  };

  const tabs = document.querySelectorAll('.core-tab');
  if (!tabs.length) return;

  const hudCode = document.getElementById('core-hud-code');
  const titleEl = document.getElementById('core-title');
  const descEl = document.getElementById('core-desc');
  const latencyEl = document.getElementById('spec-latency');
  const archEl = document.getElementById('spec-arch');
  const secEl = document.getElementById('spec-sec');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.core;
      const data = specsData[key];
      if (!data) return;

      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      hudCode.textContent = data.hud;
      titleEl.textContent = data.title;
      descEl.textContent = data.desc;
      latencyEl.textContent = data.latency;
      archEl.textContent = data.arch;
      secEl.textContent = data.sec;

      data.bars.forEach((bar, idx) => {
        const num = idx + 1;
        document.getElementById(`bar-${num}-label`).textContent = bar.label;
        document.getElementById(`bar-${num}-val`).textContent = bar.val;
        document.getElementById(`bar-${num}-fill`).style.width = bar.val;
      });
    });
  });
}

/* --------------------------------------------------------------------------
   6. Interactive Execution Timeline
   -------------------------------------------------------------------------- */
function initTimeline() {
  const board = document.getElementById('timeline-board');
  const phaseBtns = document.querySelectorAll('.phase-btn');
  if (!board || !phaseBtns.length) return;

  const phases = {
    phase1: [
      {
        time: 'STAGE 01 // T-MINUS 30 DAYS',
        title: 'Campus Node Activation',
        desc: 'Onboard Campus Ambassadors across engineering institutes and initialize regional Techfest outreach hubs.'
      },
      {
        time: 'STAGE 02 // T-MINUS 21 DAYS',
        title: 'UI & Hardware Prototyping',
        desc: 'Teams submit cyborg interface prototypes, CAD models, and autonomous software simulations.'
      },
      {
        time: 'STAGE 03 // T-MINUS 14 DAYS',
        title: 'Security & Load Audit',
        desc: 'Preliminary stress-testing for autonomous neural agents and zero-day defensive drills.'
      }
    ],
    phase2: [
      {
        time: 'DAY 01 // 09:00 IST',
        title: 'Neural Keynote & Expo',
        desc: 'Opening showcase featuring humanoid robotics demonstrations, brain-computer interfaces, and AI labs.'
      },
      {
        time: 'DAY 01 // 14:30 IST',
        title: 'Mechatronic Qualifiers',
        desc: 'Preliminary combat rounds and high-speed autonomous drone navigation trials in the main dome.'
      },
      {
        time: 'DAY 02 // 11:00 IST',
        title: 'Cyber Grid Hackathon',
        desc: '24-hour continuous CTF and embedded systems exploitation challenge for top cybernetic teams.'
      }
    ],
    phase3: [
      {
        time: 'DAY 03 // 13:00 IST',
        title: 'Robowars Grand Finale',
        desc: 'Championship face-off under full telemetry broadcast with live mechanical diagnostics.'
      },
      {
        time: 'DAY 03 // 17:00 IST',
        title: 'CA Leaderboard Honors',
        desc: 'Recognition ceremony celebrating top-performing Campus Ambassadors and technical contributors.'
      },
      {
        time: 'DAY 03 // 20:00 IST',
        title: 'Convergence Closing Show',
        desc: 'Laser-mapped kinetic projection and autonomous drone light formation over Powai Campus.'
      }
    ]
  };

  function renderPhase(phaseKey) {
    const items = phases[phaseKey] || phases.phase1;
    board.innerHTML = items
      .map(
        (item) => `
        <article class="timeline-item">
          <span class="timeline-item__time">${item.time}</span>
          <h3 class="timeline-item__title">${item.title}</h3>
          <p class="timeline-item__desc">${item.desc}</p>
        </article>
      `
      )
      .join('');
  }

  phaseBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      phaseBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderPhase(btn.dataset.phase);
    });
  });

  renderPhase('phase1');
}

/* --------------------------------------------------------------------------
   7. Card Cursor Spotlight Effect
   -------------------------------------------------------------------------- */
function initSpotlightCards() {
  const cards = document.querySelectorAll('.spotlight-card');
  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    });
  });
}

/* --------------------------------------------------------------------------
   8. Live Cyber-Pass Generator & Form Validation
   -------------------------------------------------------------------------- */
function initCyberPassPortal() {
  const form = document.getElementById('cyber-form');
  const nameInput = document.getElementById('ca-name');
  const instInput = document.getElementById('ca-institute');
  const emailInput = document.getElementById('ca-email');
  const trackSelect = document.getElementById('ca-track');
  const feedback = document.getElementById('form-feedback');

  const passCard = document.getElementById('cyber-pass');
  const passName = document.getElementById('pass-name');
  const passInst = document.getElementById('pass-inst');
  const passTrack = document.getElementById('pass-track');
  const passCode = document.getElementById('pass-code');

  if (!form || !passCard) return;

  function computeCode(seed) {
    let hash = 8049;
    for (let i = 0; i < seed.length; i++) {
      hash = (hash * 31 + seed.charCodeAt(i)) % 9000 + 1000;
    }
    return `TF-30-CYB-${hash}`;
  }

  function syncPass() {
    const rawName = nameInput.value.trim();
    const rawInst = instInput.value.trim();
    const trackVal = trackSelect.value;

    passName.textContent = (rawName || 'SHREYANSH // CA').toUpperCase();
    passInst.textContent = (rawInst || 'IIT BOMBAY NETWORK').toUpperCase();
    passTrack.textContent = trackVal;
    passCode.textContent = computeCode(`${rawName}|${rawInst}|${trackVal}`);
  }

  [nameInput, instInput, trackSelect].forEach((el) => {
    el?.addEventListener('input', syncPass);
    el?.addEventListener('change', syncPass);
  });

  // Subtle 3D tilt on Cyber-Pass hover
  passCard.addEventListener('mousemove', (e) => {
    const rect = passCard.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 12;
    const rotateX = (0.5 - y) * 12;

    passCard.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
    passCard.style.setProperty('--glare-x', `${(x * 100).toFixed(1)}%`);
    passCard.style.setProperty('--glare-y', `${(y * 100).toFixed(1)}%`);
  });

  passCard.addEventListener('mouseleave', () => {
    passCard.style.transform = 'rotateX(0deg) rotateY(0deg)';
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = nameInput.value.trim();
    const inst = instInput.value.trim();
    const email = emailInput.value.trim();

    if (!name || !inst || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      feedback.className = 'form-feedback is-error';
      feedback.textContent = 'ERR // Please enter valid operative name, institute, and neural email.';
      return;
    }

    syncPass();
    feedback.className = 'form-feedback is-success';
    feedback.textContent = `VERIFIED // Cyber-Pass ${passCode.textContent} minted for ${name.toUpperCase()}.`;
  });
}
