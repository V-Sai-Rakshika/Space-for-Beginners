// ============================================
// 1. PLANET DATA
// This is your data layer. In production,
// this moves to /data/planets.json and gets
// fetched via getStaticProps in Next.js.
// ============================================
const PLANETS = [
  {
    id: "mercury",
    name: "Mercury",
    number: "01",
    type: "terrestrial",
    typeLabel: "Terrestrial Planet",
    color: "#b5b5b5",
    accentColor: "#9e9e9e",
    sphereClass: "sphere-mercury",
    distanceFromSun: "57.9M km",
    orbitalPeriod: "88 Earth days",
    diameter: "4,879 km",
    moons: 0,
    gravity: "3.7 m/s²",
    temperature: "−180 to 430°C",
    dayLength: "59 Earth days",
    yearLength: "88 Earth days",
    description:
      "The smallest planet in our solar system and closest to the Sun. Mercury is a rocky world with extreme temperature swings, no significant atmosphere, and a surface scarred by billions of years of meteorite impacts.",
    funFact:
      "A year on Mercury is shorter than a day — it completes two orbits of the Sun for every three of its own rotations.",
    knownMoons: [],
  },
  {
    id: "venus",
    name: "Venus",
    number: "02",
    type: "terrestrial",
    typeLabel: "Terrestrial Planet",
    color: "#f5d76e",
    accentColor: "#f5a623",
    sphereClass: "sphere-venus",
    distanceFromSun: "108.2M km",
    orbitalPeriod: "225 Earth days",
    diameter: "12,104 km",
    moons: 0,
    gravity: "8.87 m/s²",
    temperature: "465°C (avg)",
    dayLength: "243 Earth days",
    yearLength: "225 Earth days",
    description:
      "Often called Earth's twin due to similar size, Venus is a world of extremes. Its thick CO₂ atmosphere creates a runaway greenhouse effect, making it hotter than Mercury despite being farther from the Sun.",
    funFact:
      "Venus rotates backwards compared to most planets — the Sun rises in the west and sets in the east.",
    knownMoons: [],
  },
  {
    id: "earth",
    name: "Earth",
    number: "03",
    type: "terrestrial",
    typeLabel: "Terrestrial Planet",
    color: "#4fc3f7",
    accentColor: "#00c6ff",
    sphereClass: "sphere-earth",
    distanceFromSun: "149.6M km",
    orbitalPeriod: "365.25 days",
    diameter: "12,742 km",
    moons: 1,
    gravity: "9.81 m/s²",
    temperature: "−88 to 58°C",
    dayLength: "24 hours",
    yearLength: "365.25 days",
    description:
      "Our home — and the only known planet to harbour life. Earth's liquid water, protective magnetosphere, and oxygen-rich atmosphere create the conditions for extraordinary biological diversity.",
    funFact:
      "Earth is the densest planet in the solar system, and the only one not named after a mythological deity.",
    knownMoons: ["Moon"],
  },
  {
    id: "mars",
    name: "Mars",
    number: "04",
    type: "terrestrial",
    typeLabel: "Terrestrial Planet",
    color: "#ef6c00",
    accentColor: "#ff4d6d",
    sphereClass: "sphere-mars",
    distanceFromSun: "227.9M km",
    orbitalPeriod: "687 Earth days",
    diameter: "6,779 km",
    moons: 2,
    gravity: "3.72 m/s²",
    temperature: "−125 to 20°C",
    dayLength: "24h 37m",
    yearLength: "687 Earth days",
    description:
      "The Red Planet hosts the solar system's largest volcano (Olympus Mons) and longest canyon (Valles Marineris). Evidence points to ancient liquid water — making Mars the best candidate for past extraterrestrial life.",
    funFact:
      "Olympus Mons is three times the height of Mount Everest and so wide it would cover the entire state of France.",
    knownMoons: ["Phobos", "Deimos"],
  },
  {
    id: "jupiter",
    name: "Jupiter",
    number: "05",
    type: "gas-giant",
    typeLabel: "Gas Giant",
    color: "#c8a96e",
    accentColor: "#f5a623",
    sphereClass: "sphere-jupiter",
    distanceFromSun: "778.5M km",
    orbitalPeriod: "11.9 Earth years",
    diameter: "139,820 km",
    moons: 95,
    gravity: "24.79 m/s²",
    temperature: "−108°C (cloud top)",
    dayLength: "9h 55m",
    yearLength: "11.9 Earth years",
    description:
      "The largest planet — so massive it could contain all other planets combined. Jupiter's Great Red Spot is a storm that has raged for over 350 years. Its powerful gravity acts as a shield, deflecting comets away from the inner solar system.",
    funFact:
      "Jupiter has 95 confirmed moons. Its moon Europa is considered the most promising place to search for extraterrestrial life.",
    knownMoons: ["Io", "Europa", "Ganymede", "Callisto", "+91 more"],
  },
  {
    id: "saturn",
    name: "Saturn",
    number: "06",
    type: "gas-giant",
    typeLabel: "Gas Giant",
    color: "#e8d5a3",
    accentColor: "#f5a623",
    sphereClass: "sphere-saturn",
    hasRings: true,
    distanceFromSun: "1.43B km",
    orbitalPeriod: "29.5 Earth years",
    diameter: "116,460 km",
    moons: 146,
    gravity: "10.44 m/s²",
    temperature: "−138°C (cloud top)",
    dayLength: "10h 42m",
    yearLength: "29.5 Earth years",
    description:
      "Saturn's iconic ring system — spanning 282,000 km but only 10–100m thick — is made almost entirely of ice and rock. Despite its enormous size, Saturn is the least dense planet and would float on water.",
    funFact:
      "Saturn's moon Titan has a thick atmosphere, liquid methane lakes, and may harbour life in forms we don't yet understand.",
    knownMoons: ["Titan", "Enceladus", "Mimas", "Rhea", "+142 more"],
  },
  {
    id: "uranus",
    name: "Uranus",
    number: "07",
    type: "ice-giant",
    typeLabel: "Ice Giant",
    color: "#7de8e8",
    accentColor: "#00c6ff",
    sphereClass: "sphere-uranus",
    distanceFromSun: "2.87B km",
    orbitalPeriod: "84 Earth years",
    diameter: "50,724 km",
    moons: 28,
    gravity: "8.69 m/s²",
    temperature: "−195°C (avg)",
    dayLength: "17h 14m",
    yearLength: "84 Earth years",
    description:
      "Uranus is unique: it rotates on its side, with its axis tilted 97.77°. This means its poles receive more sunlight than its equator over the course of an orbit. Its blue-green colour comes from methane in its atmosphere.",
    funFact:
      "Uranus was the first planet discovered with a telescope, by William Herschel in 1781. He initially thought it was a comet.",
    knownMoons: ["Miranda", "Ariel", "Umbriel", "Titania", "Oberon"],
  },
  {
    id: "neptune",
    name: "Neptune",
    number: "08",
    type: "ice-giant",
    typeLabel: "Ice Giant",
    color: "#5c6bc0",
    accentColor: "#7b2fff",
    sphereClass: "sphere-neptune",
    distanceFromSun: "4.50B km",
    orbitalPeriod: "165 Earth years",
    diameter: "49,528 km",
    moons: 16,
    gravity: "11.15 m/s²",
    temperature: "−200°C (avg)",
    dayLength: "16h 6m",
    yearLength: "165 Earth years",
    description:
      "The most distant planet, Neptune has the strongest winds in the solar system — reaching 2,100 km/h. Its vivid blue colour is deeper than Uranus's due to an unknown atmospheric component. Neptune was predicted mathematically before it was observed.",
    funFact:
      "Neptune has completed only one full orbit of the Sun since its discovery in 1846 — it takes 165 Earth years to go around.",
    knownMoons: ["Triton", "Nereid", "Proteus", "+13 more"],
  },
];

// ============================================
// 2. STARFIELD CANVAS
// Creates a parallax multi-layer star system.
// Three layers at different speeds + sizes.
// ============================================
function initStarfield() {
  const canvas = document.getElementById("star-canvas");
  const ctx = canvas.getContext("2d");
  let W,
    H,
    stars = [];
  let mouseX = 0,
    mouseY = 0;

  // Resize handler — always fill viewport
  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
    buildStars();
  }

  // Build star data across three depth layers
  function buildStars() {
    stars = [];
    const counts = [300, 150, 60]; // bg, mid, fg layer counts
    const sizes = [0.5, 1.0, 1.8];
    const speeds = [0.15, 0.3, 0.5]; // parallax speed multiplier

    for (let layer = 0; layer < 3; layer++) {
      for (let i = 0; i < counts[layer]; i++) {
        stars.push({
          x: Math.random() * W,
          y: Math.random() * H,
          r: sizes[layer] * (0.7 + Math.random() * 0.6),
          opacity: 0.2 + Math.random() * 0.8,
          twinkle: Math.random() * Math.PI * 2, // phase offset
          speed: speeds[layer],
          layer,
        });
      }
    }
  }

  // Nebula cloud — softens the background
  function drawNebula() {
    // Purple nebula left
    const g1 = ctx.createRadialGradient(
      W * 0.2,
      H * 0.4,
      0,
      W * 0.2,
      H * 0.4,
      W * 0.35,
    );
    g1.addColorStop(0, "rgba(123,47,255,0.08)");
    g1.addColorStop(1, "transparent");
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, W, H);

    // Electric blue nebula right
    const g2 = ctx.createRadialGradient(
      W * 0.8,
      H * 0.3,
      0,
      W * 0.8,
      H * 0.3,
      W * 0.3,
    );
    g2.addColorStop(0, "rgba(0,198,255,0.06)");
    g2.addColorStop(1, "transparent");
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, W, H);
  }

  let t = 0;
  function draw() {
    ctx.clearRect(0, 0, W, H);

    // Deep space background
    ctx.fillStyle = "#08090f";
    ctx.fillRect(0, 0, W, H);

    drawNebula();

    // Draw each star
    for (const star of stars) {
      t += 0;
      // Twinkling: subtle opacity oscillation
      const twinkle = Math.sin(t * 0.8 + star.twinkle) * 0.3 + 0.7;

      // Parallax offset from mouse
      const dx = (mouseX - W / 2) * star.speed * 0.04;
      const dy = (mouseY - H / 2) * star.speed * 0.04;

      ctx.beginPath();
      ctx.arc(star.x + dx, star.y + dy, star.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(232,234,240,${star.opacity * twinkle})`;
      ctx.fill();
    }

    t += 0.015;
    requestAnimationFrame(draw);
  }

  // Track mouse for parallax
  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  window.addEventListener("resize", resize);
  resize();
  draw();
}

// ============================================
// 3. CUSTOM CURSOR
// Magnetic-feel cursor with ring trail.
// ============================================
// ============================================
// CURSOR — Shooting Star with particle trail
// ============================================
function initCursor() {
  const star = document.getElementById("cursor-star");
  const canvas = document.getElementById("trail-canvas");
  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });

  let mx = window.innerWidth / 2;
  let my = window.innerHeight / 2;
  let particles = [];

  document.addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;
    star.style.left = mx + "px";
    star.style.top = my + "px";

    // Spawn 3 particles per move
    for (let i = 0; i < 3; i++) {
      particles.push({
        x: mx + (Math.random() - 0.5) * 8,
        y: my + (Math.random() - 0.5) * 8,
        r: Math.random() * 2.5 + 0.5,
        life: 1, // 1 = fully visible
        decay: Math.random() * 0.02 + 0.015,
        vx: (Math.random() - 0.5) * 1.2,
        vy: (Math.random() - 0.5) * 1.2,
        // Randomise between white and electric blue
        hue: Math.random() > 0.5 ? "255,255,255" : "0,198,255",
      });
    }
  });

  // Draw loop for particles
  function drawTrail() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= p.decay;
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.96; // friction
      p.vy *= 0.96;

      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }

      // Glow outer ring
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * 3, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.hue},${p.life * 0.08})`;
      ctx.fill();

      // Bright core
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.hue},${p.life * 0.9})`;
      ctx.fill();
    }

    requestAnimationFrame(drawTrail);
  }
  drawTrail();
}

// ============================================
// LOADER — Solar System, then fade out
// ============================================
function initLoader() {
  return new Promise((resolve) => {
    // Show loader for 3 seconds then fade
    setTimeout(() => {
      const loader = document.getElementById("loader");
      loader.classList.add("hidden");
      setTimeout(resolve, 800); // wait for fade
    }, 3000);
  });
}

// ============================================
// HYPERSPACE — Streaking stars zoom effect
// ============================================
function runHyperspace() {
  return new Promise((resolve) => {
    const canvas = document.getElementById("hyperspace-canvas");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    // Create streaks originating from center
    const streaks = Array.from({ length: 300 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const dist = Math.random() * 80 + 20;
      return {
        x: cx + Math.cos(angle) * dist,
        y: cy + Math.sin(angle) * dist,
        angle,
        speed: Math.random() * 4 + 2,
        length: Math.random() * 30 + 10,
        opacity: Math.random() * 0.8 + 0.2,
        width: Math.random() * 1.5 + 0.3,
      };
    });

    let startTime = null;
    const duration = 2200; // ms

    function drawHyperspace(ts) {
      if (!startTime) startTime = ts;
      const elapsed = ts - startTime;
      const progress = Math.min(elapsed / duration, 1);

      ctx.fillStyle = `rgba(8,9,15,${progress < 0.8 ? 0.15 : 0.05})`;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Speed ramps up dramatically
      const speedMult = 1 + progress * progress * 18;

      for (const s of streaks) {
        s.x += Math.cos(s.angle) * s.speed * speedMult;
        s.y += Math.sin(s.angle) * s.speed * speedMult;

        const tailX = s.x - Math.cos(s.angle) * s.length * speedMult * 0.5;
        const tailY = s.y - Math.sin(s.angle) * s.length * speedMult * 0.5;

        const grad = ctx.createLinearGradient(tailX, tailY, s.x, s.y);
        grad.addColorStop(0, "transparent");
        grad.addColorStop(
          1,
          `rgba(255,255,255,${s.opacity * (1 - progress * 0.5)})`,
        );

        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(s.x, s.y);
        ctx.strokeStyle = grad;
        ctx.lineWidth = s.width;
        ctx.stroke();

        // Wrap back to center when off-screen
        if (s.x < 0 || s.x > canvas.width || s.y < 0 || s.y > canvas.height) {
          const newAngle = Math.random() * Math.PI * 2;
          s.x = cx + Math.cos(newAngle) * 20;
          s.y = cy + Math.sin(newAngle) * 20;
          s.angle = newAngle;
        }
      }

      if (progress < 1) {
        requestAnimationFrame(drawHyperspace);
      } else {
        // Fade out hyperspace overlay
        const hs = document.getElementById("hyperspace");
        hs.classList.add("hidden");
        setTimeout(resolve, 600);
      }
    }

    requestAnimationFrame(drawHyperspace);
  });
}

// ============================================
// LETTER ASSEMBLY — Hero title scramble-in
// ============================================
function runLetterAssembly() {
  return new Promise((resolve) => {
    const titleEl = document.getElementById("hero-title");
    titleEl.innerHTML = ""; // clear placeholder

    const lines = ["SPACE", "FOR", "BEGINNERS"];
    const isFirst = true;

    lines.forEach((word, lineIdx) => {
      const lineEl = document.createElement("div");
      lineEl.style.display = "block";

      // Wrap each letter in a span
      word.split("").forEach((ch, charIdx) => {
        const span = document.createElement("span");
        span.className = "letter";
        span.textContent = ch;

        // Apply gradient to first word (SPACE)
        if (lineIdx === 0) {
          span.style.background =
            "linear-gradient(135deg, #00c6ff 0%, #7b2fff 100%)";
          span.style.webkitBackgroundClip = "text";
          span.style.webkitTextFillColor = "transparent";
          span.style.backgroundClip = "text";
        }

        // Random starting offset (letters fly in from random directions)
        const rx = (Math.random() - 0.5) * 600;
        const ry = (Math.random() - 0.5) * 400;
        const rr = (Math.random() - 0.5) * 60;
        span.style.transform = `translate(${rx}px, ${ry}px) rotate(${rr}deg)`;
        span.style.opacity = "0";

        lineEl.appendChild(span);
      });

      if (lineIdx < lines.length - 1) {
        // br between lines
      }
      titleEl.appendChild(lineEl);
    });

    // Stagger each letter assembling into place
    const allLetters = titleEl.querySelectorAll(".letter");
    let maxDelay = 0;

    allLetters.forEach((letter, i) => {
      const delay = 300 + i * 80 + Math.random() * 100;
      maxDelay = Math.max(maxDelay, delay);

      setTimeout(() => {
        letter.style.opacity = "1";
        letter.classList.add("assembled");
      }, delay);
    });

    // After all letters land, start floating + add astronaut
    setTimeout(() => {
      titleEl.classList.add("floating");
      injectAstronaut(titleEl);
      resolve();
    }, maxDelay + 600);
  });
}

// ============================================
// ASTRONAUT — sits on heading, random position
// ============================================
function injectAstronaut(titleEl) {
  // 4 preset positions
  const positions = [
    { left: "2%", top: "-52px", rotate: "-8deg" },
    { left: "28%", top: "-58px", rotate: "5deg" },
    { left: "55%", top: "-54px", rotate: "-4deg" },
    { left: "78%", top: "-48px", rotate: "10deg" },
  ];
  const pos = positions[Math.floor(Math.random() * positions.length)];

  const wrap = document.createElement("div");
  wrap.className = "astronaut-wrap";
  wrap.style.left = pos.left;
  wrap.style.top = pos.top;
  wrap.style.position = "absolute";

  // SVG astronaut — inline, no external asset needed
  wrap.innerHTML = `
    <svg class="astronaut-svg" viewBox="0 0 64 64" fill="none"
         xmlns="http://www.w3.org/2000/svg"
         style="transform: rotate(${pos.rotate});">
      <!-- Body suit -->
      <ellipse cx="32" cy="38" rx="14" ry="16"
               fill="#e8eaf0" stroke="#b0bec5" stroke-width="1"/>
      <!-- Helmet -->
      <circle cx="32" cy="20" r="12"
              fill="#e8eaf0" stroke="#b0bec5" stroke-width="1"/>
      <!-- Visor -->
      <ellipse cx="32" cy="20" rx="7" ry="7"
               fill="#00c6ff" opacity="0.6"/>
      <ellipse cx="29" cy="17" rx="2.5" ry="1.5"
               fill="white" opacity="0.6"/>
      <!-- Left arm -->
      <path d="M18 34 Q10 38 12 45" stroke="#e8eaf0"
            stroke-width="5" stroke-linecap="round" fill="none"/>
      <circle cx="12" cy="46" r="3" fill="#e8eaf0"/>
      <!-- Right arm -->
      <path d="M46 34 Q54 38 52 45" stroke="#e8eaf0"
            stroke-width="5" stroke-linecap="round" fill="none"/>
      <circle cx="52" cy="46" r="3" fill="#e8eaf0"/>
      <!-- Left leg -->
      <path d="M25 53 Q22 60 24 64" stroke="#e8eaf0"
            stroke-width="5" stroke-linecap="round" fill="none"/>
      <!-- Right leg -->
      <path d="M39 53 Q42 60 40 64" stroke="#e8eaf0"
            stroke-width="5" stroke-linecap="round" fill="none"/>
      <!-- Backpack -->
      <rect x="38" y="30" width="8" height="12" rx="2"
            fill="#b0bec5"/>
      <!-- Antenna -->
      <line x1="32" y1="8" x2="32" y2="2" stroke="#b0bec5" stroke-width="1.5"/>
      <circle cx="32" cy="1.5" r="1.5" fill="#00c6ff"/>
      <!-- Stars on suit -->
      <circle cx="27" cy="38" r="1" fill="#00c6ff" opacity="0.8"/>
      <circle cx="32" cy="42" r="0.8" fill="#7b2fff" opacity="0.8"/>
    </svg>
  `;

  // Make title relative so astronaut positions correctly
  titleEl.style.position = "relative";
  titleEl.appendChild(wrap);
}

// ============================================
// DRAG — Planet carousel mouse drag support
// ============================================
function initDrag() {
  const grid = document.getElementById("planet-grid");
  let isDragging = false;
  let startX = 0;
  let dragDist = 0;
  const THRESHOLD = 60; // px before registering a swipe

  grid.addEventListener("mousedown", (e) => {
    isDragging = true;
    startX = e.clientX;
    dragDist = 0;
    grid.style.cursor = "grabbing";
  });

  document.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    dragDist = e.clientX - startX;
  });

  document.addEventListener("mouseup", () => {
    if (!isDragging) return;
    isDragging = false;
    grid.style.cursor = "";

    if (dragDist < -THRESHOLD) carouselNext();
    else if (dragDist > THRESHOLD) carouselPrev();
  });
}

// ============================================
// 4. NAV SCROLL BEHAVIOR
// Glass morphism activates on scroll.
// ============================================
function initNav() {
  const nav = document.getElementById("main-nav");
  window.addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", window.scrollY > 60);
  });
}

// ============================================
// 5. BUILD PLANET CARDS
// Renders planet cards from the data array.
// Templating approach — same pattern as
// React's .map() rendering.
// ============================================
// ── STATE ──────────────────────────────────────────
let currentIndex = 0;
let TOTAL = PLANETS.length; // 8

// ── POSITION CLASSES ───────────────────────────────
// Maps a slot offset to a CSS class
function getPositionClass(offset) {
  // offset = distance from center (-1 = left, 0 = center, 1 = right, etc.)
  if (offset === 0) return "pos-center";
  if (offset === -1) return "pos-left";
  if (offset === 1) return "pos-right";
  if (offset <= -2) return "pos-far-left";
  if (offset >= 2) return "pos-far-right";
}

// ── BUILD CARDS (runs once) ─────────────────────────
function buildPlanetCards() {
  const grid = document.getElementById("planet-grid");
  grid.innerHTML = "";

  PLANETS.forEach((planet, i) => {
    const card = document.createElement("div");
    card.className = "planet-card";
    card.dataset.index = i;

    card.innerHTML = `
      <div class="planet-card-accent"
           style="background: linear-gradient(to right, ${planet.color}, ${planet.accentColor});">
      </div>

      <div class="planet-visual">
        <div class="planet-sphere ${planet.sphereClass}"></div>
        ${
          planet.hasRings
            ? `
          <div class="planet-rings"
               style="width:160px;height:160px;
                      border-color:rgba(245,166,35,0.35);
                      position:absolute;top:50%;left:50%;
                      transform:translate(-50%,-50%) rotateX(72deg);">
          </div>`
            : ""
        }
        <div class="planet-orbit-line"></div>
      </div>

      <div class="planet-card-body">
        <div class="planet-number">Planet ${planet.number}</div>
        <h3 class="planet-name">${planet.name}</h3>
        <div class="planet-type">${planet.typeLabel}</div>

        <div class="planet-stats">
          <div class="planet-stat-item">
            <div class="planet-stat-label">Distance</div>
            <div class="planet-stat-value">${planet.distanceFromSun}</div>
          </div>
          <div class="planet-stat-item">
            <div class="planet-stat-label">Moons</div>
            <div class="planet-stat-value">${planet.moons}</div>
          </div>
          <div class="planet-stat-item">
            <div class="planet-stat-label">Diameter</div>
            <div class="planet-stat-value">${planet.diameter}</div>
          </div>
          <div class="planet-stat-item">
            <div class="planet-stat-label">Gravity</div>
            <div class="planet-stat-value">${planet.gravity}</div>
          </div>
        </div>

        <p class="planet-fact" style="border-color:${planet.color};">
          ${planet.funFact}
        </p>

        <button class="planet-expand-btn"
                onclick="openPlanetModal('${planet.id}')">
          <span>Full Profile</span>
          <span class="expand-arrow">&#x2192;</span>
        </button>
      </div>
    `;

    grid.appendChild(card);
  });

  buildDots();
  updateCarousel(); // set initial positions
}

// ── UPDATE CAROUSEL POSITIONS ───────────────────────
// This is the core engine — runs on every nav action
function updateCarousel(direction) {
  const cards = document.querySelectorAll(".planet-card");

  cards.forEach((card, i) => {
    // Remove all position classes
    card.classList.remove(
      "pos-center",
      "pos-left",
      "pos-right",
      "pos-far-left",
      "pos-far-right",
      "visible",
    );

    // Circular offset: how far is this card from center?
    // We use modulo arithmetic to wrap around
    let offset = i - currentIndex;

    // Wrap: if offset is more than half the total,
    // it's closer going the other way around the circle
    if (offset > TOTAL / 2) offset -= TOTAL;
    if (offset < -TOTAL / 2) offset += TOTAL;

    card.classList.add(getPositionClass(offset));
    // Mark visible state for opacity animation
    if (Math.abs(offset) <= 2) card.classList.add("visible");
  });

  updateDots();
}

// ── NAVIGATE ────────────────────────────────────────
function carouselNext() {
  currentIndex = (currentIndex + 1) % TOTAL;
  updateCarousel("next");
}

function carouselPrev() {
  currentIndex = (currentIndex - 1 + TOTAL) % TOTAL;
  updateCarousel("prev");
}

// ── DOT INDICATORS ──────────────────────────────────
function buildDots() {
  const dotsEl = document.getElementById("carousel-dots");
  if (!dotsEl) return;
  dotsEl.innerHTML = "";

  PLANETS.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.className = "carousel-dot";
    dot.setAttribute("aria-label", `Go to planet ${i + 1}`);
    dot.onclick = () => {
      currentIndex = i;
      updateCarousel();
    };
    dotsEl.appendChild(dot);
  });
}

function updateDots() {
  document.querySelectorAll(".carousel-dot").forEach((dot, i) => {
    dot.classList.toggle("active", i === currentIndex);
  });
}

// ── SWIPE SUPPORT (mobile) ──────────────────────────
function initSwipe() {
  const grid = document.getElementById("planet-grid");
  let startX = 0;

  grid.addEventListener(
    "touchstart",
    (e) => {
      startX = e.touches[0].clientX;
    },
    { passive: true },
  );

  grid.addEventListener(
    "touchend",
    (e) => {
      const diff = startX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        // 50px threshold
        diff > 0 ? carouselNext() : carouselPrev();
      }
    },
    { passive: true },
  );
}

// ── KEYBOARD SUPPORT ────────────────────────────────
function initKeyboard() {
  document.addEventListener("keydown", (e) => {
    // Only trigger when planets section is in view
    const section = document.getElementById("planets");
    const rect = section.getBoundingClientRect();
    if (rect.top > window.innerHeight || rect.bottom < 0) return;

    if (e.key === "ArrowRight") carouselNext();
    if (e.key === "ArrowLeft") carouselPrev();
  });
}

// ── WIRE UP BUTTONS ─────────────────────────────────
function initCarouselButtons() {
  document
    .getElementById("carousel-prev")
    .addEventListener("click", carouselPrev);
  document
    .getElementById("carousel-next")
    .addEventListener("click", carouselNext);
}

// ── FILTER BUTTONS ──────────────────────────────────
// Filters now just jump to first matching planet
function initFilters() {
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll(".filter-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      if (filter === "all") {
        currentIndex = 0;
      } else {
        // Jump to first planet of that type

        const idx = PLANETS.findIndex((p) => p.type === filter);
        if (idx !== -1) currentIndex = idx;
      }
      updateCarousel();
    });
  });
}

// ============================================
// 7. PLANET MODAL
// Opens when "Full Profile" is clicked.
// Renders rich planet data with close support.
// ============================================
function openPlanetModal(id) {
  const planet = PLANETS.find((p) => p.id === id);
  const overlay = document.getElementById("planet-modal");
  const visual = document.getElementById("modal-visual");
  const content = document.getElementById("modal-content");

  // Build visual panel
  const closeBtn = `<button class="modal-close" id="modal-close" aria-label="Close planet detail">&#x2715;</button>`;
  visual.innerHTML = `
      ${closeBtn}
      <div class="modal-planet-sphere ${planet.sphereClass}"
           style="width:180px;height:180px;">
      </div>
      ${
        planet.hasRings
          ? `
        <div class="planet-rings"
             style="width:260px;height:260px;
                    position:absolute;top:50%;left:50%;
                    transform:translate(-50%,-50%) rotateX(72deg);">
        </div>
      `
          : ""
      }
    `;
  visual.style.background = `
      radial-gradient(ellipse at center,
        ${planet.color}14 0%,
        ${planet.accentColor}08 40%,
        transparent 70%)`;

  // Build content panel
  const moonPills =
    planet.knownMoons.length > 0
      ? planet.knownMoons
          .map((m) => `<span class="moon-pill">${m}</span>`)
          .join("")
      : '<span style="color:var(--text-subtle);font-size:0.75rem;">No natural satellites</span>';

  content.innerHTML = `
      <div class="modal-planet-number">Planet ${planet.number} — ${planet.typeLabel}</div>
      <div class="modal-planet-name">${planet.name}</div>
      <div class="modal-planet-type"
           style="color: ${planet.accentColor};">
        ${planet.typeLabel}
      </div>
      <p class="modal-description">${planet.description}</p>

      <div class="modal-stats-grid">
        <div class="modal-stat">
          <div class="modal-stat-label">Distance from Sun</div>
          <div class="modal-stat-value">${planet.distanceFromSun}</div>
        </div>
        <div class="modal-stat">
          <div class="modal-stat-label">Diameter</div>
          <div class="modal-stat-value">${planet.diameter}</div>
        </div>
        <div class="modal-stat">
          <div class="modal-stat-label">Day Length</div>
          <div class="modal-stat-value">${planet.dayLength}</div>
        </div>
        <div class="modal-stat">
          <div class="modal-stat-label">Year Length</div>
          <div class="modal-stat-value">${planet.yearLength}</div>
        </div>
        <div class="modal-stat">
          <div class="modal-stat-label">Surface Gravity</div>
          <div class="modal-stat-value">${planet.gravity}</div>
        </div>
        <div class="modal-stat">
          <div class="modal-stat-label">Temperature Range</div>
          <div class="modal-stat-value">${planet.temperature}</div>
        </div>
      </div>

      <div class="modal-moons-label">Known Moons (${planet.moons})</div>
      <div class="modal-moons-list">${moonPills}</div>
    `;

  // Open overlay
  overlay.classList.add("open");
  document.body.style.overflow = "hidden";

  // Close handlers
  document.getElementById("modal-close").onclick = closePlanetModal;
  overlay.onclick = (e) => {
    if (e.target === overlay) closePlanetModal();
  };
  document.addEventListener("keydown", escClose);
}

function closePlanetModal() {
  document.getElementById("planet-modal").classList.remove("open");
  document.body.style.overflow = "";
  document.removeEventListener("keydown", escClose);
}

function escClose(e) {
  if (e.key === "Escape") closePlanetModal();
}

// ============================================
// 8. INIT — Run everything
// ============================================
document.addEventListener("DOMContentLoaded", async () => {
  // Step 1: Show solar system loader (3s)
  await initLoader();

  // Step 2: Run hyperspace zoom (2.2s)
  await runHyperspace();

  // Step 3: Init site systems
  initStarfield();
  initCursor();
  initNav();

  // Step 4: Letter assembly + astronaut (async, non-blocking for rest)
  runLetterAssembly(); // don't await — let it run while rest inits

  // Step 5: Build planet carousel
  buildPlanetCards();
  initFilters();
  initCarouselButtons();
  initSwipe();
  initKeyboard();
  initDrag(); // new drag support
});
