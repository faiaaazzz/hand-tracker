// ==========================================
// Project prototype 1.341.26 created by DEV Faiaaazzz
// ==========================================

// --- Color Map Config ---
const GESTURE_MAP = {
  'B': { name: 'Palm', color: '#39ff14', rgb: [57, 255, 20], desc: 'Open palm writes "Tumi ekta biral"' },
  'D': { name: 'Pointer', color: '#ffea00', rgb: [255, 234, 0], desc: 'Index up writes "HAPPY BIRTHDAY"' },
  'T': { name: 'Thumb', color: '#ff5e3a', rgb: [255, 94, 58], desc: 'Thumb writes "TIWSHAA"' },
  'K': { name: 'Victory', color: '#ff00ff', rgb: [255, 0, 255], desc: '2 fingers up morphs into Birthday Cake' },
  'L': { name: 'Lily', color: '#00ffff', rgb: [0, 255, 255], desc: '4 fingers up morphs into Lily Flower' }
};

const DEFAULT_COLOR = { r: 255, g: 107, b: 107 }; // Sunset Rose
const DEFAULT_COLOR_HEX = '#ff6b6b';

const BONES = [
  [0, 1], [1, 2], [2, 3], [3, 4],       // Thumb
  [0, 5], [5, 6], [6, 7], [7, 8],       // Index
  [5, 9], [9, 10], [10, 11], [11, 12],  // Middle
  [9, 13], [13, 14], [14, 15], [15, 16],// Ring
  [13, 17], [17, 18], [18, 19], [19, 20],// Pinky
  [0, 17],                              // Palm base
  [5, 9], [9, 13], [13, 17]             // Knuckles
];

const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

// Offscreen canvas for letter pixel sampling
const offscreenCanvas = document.createElement('canvas');
offscreenCanvas.width = 100;
offscreenCanvas.height = 100;
const offscreenCtx = offscreenCanvas.getContext('2d');
let activeLetterPoints = [];
let activeLetterMaxAbsX = 1.0;
const cachedLetterPoints = {};

function clearActiveLetter() {
  activeLetterPoints = [];
  activeLetterMaxAbsX = 1.0;
}

function preCacheLetterPoints() {
  const letters = Object.keys(GESTURE_MAP);
  letters.forEach(letter => {
    let w = 100, h = 100;
    
    if (letter === 'B') {
      w = 600; // Aspect ratio 4:1 with padding
      h = 150;
      offscreenCanvas.width = w;
      offscreenCanvas.height = h;
      offscreenCtx.clearRect(0, 0, w, h);
      offscreenCtx.fillStyle = '#ffffff';
      offscreenCtx.font = "bold 38px sans-serif";
      offscreenCtx.textAlign = 'center';
      offscreenCtx.textBaseline = 'middle';
      offscreenCtx.fillText("Tumi ekta biral", w / 2, h / 2);
    } else if (letter === 'D') {
      w = 600;
      h = 150;
      offscreenCanvas.width = w;
      offscreenCanvas.height = h;
      offscreenCtx.clearRect(0, 0, w, h);
      offscreenCtx.fillStyle = '#ffffff';
      offscreenCtx.font = "bold 36px sans-serif";
      offscreenCtx.textAlign = 'center';
      offscreenCtx.textBaseline = 'middle';
      offscreenCtx.fillText("HAPPY BIRTHDAY", w / 2, h / 2);
    } else if (letter === 'T') {
      w = 400;
      h = 150;
      offscreenCanvas.width = w;
      offscreenCanvas.height = h;
      offscreenCtx.clearRect(0, 0, w, h);
      offscreenCtx.fillStyle = '#ffffff';
      offscreenCtx.font = "bold 40px sans-serif";
      offscreenCtx.textAlign = 'center';
      offscreenCtx.textBaseline = 'middle';
      offscreenCtx.fillText("TIWSHAA", w / 2, h / 2);
    } else if (letter === 'K') {
      w = 200; // 1:1 Aspect ratio for the cake emoji silhouette
      h = 200;
      offscreenCanvas.width = w;
      offscreenCanvas.height = h;
      offscreenCtx.clearRect(0, 0, w, h);
      offscreenCtx.fillStyle = '#ffffff';
      offscreenCtx.font = "140px sans-serif";
      offscreenCtx.textAlign = 'center';
      offscreenCtx.textBaseline = 'middle';
      offscreenCtx.fillText("🎂", w / 2, h / 2);
    } else if (letter === 'L') {
      w = 200;
      h = 200;
      offscreenCanvas.width = w;
      offscreenCanvas.height = h;
      offscreenCtx.clearRect(0, 0, w, h);
      offscreenCtx.fillStyle = '#ffffff';
      
      // Draw custom vector lily flower
      // Center petal (vertical bud)
      offscreenCtx.beginPath();
      offscreenCtx.moveTo(100, 140);
      offscreenCtx.quadraticCurveTo(75, 90, 100, 30);
      offscreenCtx.quadraticCurveTo(125, 90, 100, 140);
      offscreenCtx.fill();
      
      // Left inner petal
      offscreenCtx.beginPath();
      offscreenCtx.moveTo(100, 140);
      offscreenCtx.bezierCurveTo(55, 110, 45, 60, 60, 45);
      offscreenCtx.bezierCurveTo(70, 65, 85, 100, 100, 140);
      offscreenCtx.fill();
      
      // Right inner petal
      offscreenCtx.beginPath();
      offscreenCtx.moveTo(100, 140);
      offscreenCtx.bezierCurveTo(145, 110, 155, 60, 140, 45);
      offscreenCtx.bezierCurveTo(130, 65, 115, 100, 100, 140);
      offscreenCtx.fill();
      
      // Left outer petal (flared wide)
      offscreenCtx.beginPath();
      offscreenCtx.moveTo(100, 140);
      offscreenCtx.bezierCurveTo(35, 140, 25, 90, 40, 70);
      offscreenCtx.bezierCurveTo(55, 85, 75, 110, 100, 140);
      offscreenCtx.fill();
      
      // Right outer petal (flared wide)
      offscreenCtx.beginPath();
      offscreenCtx.moveTo(100, 140);
      offscreenCtx.bezierCurveTo(165, 140, 175, 90, 160, 70);
      offscreenCtx.bezierCurveTo(145, 85, 125, 110, 100, 140);
      offscreenCtx.fill();
      
      // Stem
      offscreenCtx.beginPath();
      offscreenCtx.moveTo(96, 140);
      offscreenCtx.quadraticCurveTo(100, 165, 90, 195);
      offscreenCtx.lineTo(97, 195);
      offscreenCtx.quadraticCurveTo(104, 165, 104, 140);
      offscreenCtx.closePath();
      offscreenCtx.fill();
      
      // Left leaf
      offscreenCtx.beginPath();
      offscreenCtx.moveTo(93, 160);
      offscreenCtx.quadraticCurveTo(60, 160, 55, 145);
      offscreenCtx.quadraticCurveTo(70, 170, 93, 168);
      offscreenCtx.fill();
      
      // Right leaf
      offscreenCtx.beginPath();
      offscreenCtx.moveTo(102, 170);
      offscreenCtx.quadraticCurveTo(135, 170, 140, 155);
      offscreenCtx.quadraticCurveTo(120, 180, 102, 177);
      offscreenCtx.fill();
    }
    
    const imgData = offscreenCtx.getImageData(0, 0, w, h).data;
    const points = [];
    const step = (letter === 'B' || letter === 'D' || letter === 'T' || letter === 'K' || letter === 'L') ? (isMobile ? 5 : 3) : (isMobile ? 3 : 2);
    
    for (let y = 0; y < h; y += step) {
      for (let x = 0; x < w; x += step) {
        const idx = (y * w + x) * 4;
        if (imgData[idx] > 128) {
          // Normalize coordinate relative to height h (preserves aspect ratio!)
          points.push({
            x: (x - w / 2) / h,
            y: (y - h / 2) / h
          });
        }
      }
    }
    let maxAbsX = 0.1;
    points.forEach(p => {
      if (Math.abs(p.x) > maxAbsX) {
        maxAbsX = Math.abs(p.x);
      }
    });
    cachedLetterPoints[letter] = {
      points: points,
      maxAbsX: maxAbsX
    };
  });
  
  // Reset offscreen canvas size to default
  offscreenCanvas.width = 100;
  offscreenCanvas.height = 100;
}

function updateLetterPoints(letter) {
  const cached = cachedLetterPoints[letter];
  activeLetterPoints = cached ? cached.points : [];
  activeLetterMaxAbsX = cached ? cached.maxAbsX : 1.0;
}

// --- State Variables ---
let webcamActive = false;
let activeGesture = null;
let currentTargetColor = { ...DEFAULT_COLOR };
let activeColorHex = DEFAULT_COLOR_HEX;

// Tracking coordinates
const trackerState = {
  targetX: window.innerWidth / 2,
  targetY: window.innerHeight / 2,
  lerpX: window.innerWidth / 2,
  lerpY: window.innerHeight / 2,
  active: false,
  activeMouse: false,
  vx: 0,
  vy: 0,
  lastX: window.innerWidth / 2,
  lastY: window.innerHeight / 2,
  speed: 0,
  landmarks: null,
  lastTime: 0,
  stillTime: 0,
  isStill: false
};

// UI Elements
const infoBtn = document.getElementById('info-btn');
const closeBtn = document.getElementById('close-btn');
const infoModal = document.getElementById('info-modal');
const startBtn = document.getElementById('start-btn');
const errorBox = document.getElementById('error-box');

const webcamElement = document.getElementById('webcam');
const gestureIndicator = document.getElementById('gesture-indicator');
const indicatorDot = document.getElementById('indicator-dot');
const indicatorText = document.getElementById('indicator-text');

// Global Error Catching for UI Overlay
window.addEventListener('error', (event) => {
  if (errorBox) {
    errorBox.style.display = 'block';
    errorBox.innerText += `${event.message}\nat ${event.filename || 'unknown'}:${event.lineno || 0}\n\n`;
    infoModal.style.display = 'flex'; // Popup modal so user can see what failed
  }
});

// --- Modal Event Listeners ---
infoBtn.addEventListener('click', () => {
  infoModal.style.display = 'flex';
});

closeBtn.addEventListener('click', () => {
  infoModal.style.display = 'none';
});

infoModal.addEventListener('click', (e) => {
  if (e.target === infoModal) {
    infoModal.style.display = 'none';
  }
});

// --- Setup References Grid ---
function initGestureGrid() {
  const items = document.querySelectorAll('.emoji-row');
  items.forEach(itemEl => {
    const letter = itemEl.getAttribute('data-gesture');
    
    // Clicking a row toggles persistent simulation and auto-closes modal after a brief delay
    itemEl.addEventListener('click', (e) => {
      e.stopPropagation();
      simulateGesture(letter);
      setTimeout(() => {
        infoModal.style.display = 'none';
      }, 350);
    });
  });
}

function simulateGesture(letter) {
  if (webcamActive) return; // Only simulate if webcam is offline
  const item = GESTURE_MAP[letter];
  if (item) {
    activeGesture = letter;
    currentTargetColor = { r: item.rgb[0], g: item.rgb[1], b: item.rgb[2] };
    activeColorHex = item.color;
    updateLetterPoints(letter); // Populate point-cloud letter coordinate shape
    updateIndicator(letter, item.name);
    highlightItem(letter);
  }
}

function clearSimulation() {
  if (webcamActive) return;
  activeGesture = null;
  clearActiveLetter(); // Clear letter coordinate shape
  currentTargetColor = { ...DEFAULT_COLOR };
  activeColorHex = DEFAULT_COLOR_HEX;
  updateIndicator(null);
  highlightItem(null);
}

function highlightItem(letter) {
  document.querySelectorAll('.emoji-row').forEach(el => {
    el.style.background = 'rgba(255, 255, 255, 0.02)';
  });
  if (letter) {
    const activeEl = document.querySelector(`.emoji-row[data-gesture="${letter}"]`);
    if (activeEl) {
      activeEl.style.background = 'rgba(255, 107, 107, 0.08)';
    }
  }
}

function updateIndicator(letter, name = '') {
  if (letter) {
    gestureIndicator.style.display = 'flex';
    indicatorDot.style.backgroundColor = activeColorHex;
    if (letter === 'B') {
      indicatorText.innerText = "GESTURE: TUMI EKTA BIRAL";
    } else if (letter === 'D') {
      indicatorText.innerText = "GESTURE: HAPPY BIRTHDAY";
    } else if (letter === 'T') {
      indicatorText.innerText = "GESTURE: TIWSHAA";
    } else if (letter === 'K') {
      indicatorText.innerText = "GESTURE: BIRTHDAY CAKE 🎂";
    } else if (letter === 'L') {
      indicatorText.innerText = "GESTURE: LILY FLOWER 🪷";
    } else {
      indicatorText.innerText = `GESTURE: ${letter}`;
    }
  } else {
    if (trackerState.active || trackerState.activeMouse) {
      gestureIndicator.style.display = 'flex';
      indicatorDot.style.backgroundColor = DEFAULT_COLOR_HEX;
      indicatorText.innerText = trackerState.active ? 'TRACKING HAND' : 'SWIRL (MOUSE)';
    } else {
      gestureIndicator.style.display = 'none';
    }
  }
}

// --- Lava Lamp Simulation for Idle State ---
const lavaBlobs = [];
const NUM_BLOBS = 6;

function initLavaBlobs() {
  lavaBlobs.length = 0;
  for (let i = 0; i < NUM_BLOBS; i++) {
    lavaBlobs.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.2,
      vy: (Math.random() - 0.5) * 0.4 - 0.3, // Slowly rising initially
      radius: Math.random() * 80 + 70, // Blob influence radius
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.002 + 0.001
    });
  }
}

function updateLavaBlobs() {
  const time = Date.now();
  lavaBlobs.forEach((blob) => {
    // Horizontal drift
    blob.vx = Math.sin(time * 0.001 + blob.phase) * 0.35;
    
    // Vertical buoyant movement
    blob.y += blob.vy;
    blob.x += blob.vx;
    
    // Boundaries
    const topLimit = window.innerHeight * 0.15;
    const bottomLimit = window.innerHeight * 0.85;
    
    if (blob.y < topLimit) {
      blob.y = topLimit;
      blob.vy = Math.abs(blob.vy) * (0.8 + Math.random() * 0.4); // Cool down and sink
    } else if (blob.y > bottomLimit) {
      blob.y = bottomLimit;
      blob.vy = -Math.abs(blob.vy) * (0.8 + Math.random() * 0.4); // Warm up and rise
    }
    
    blob.vy += (Math.random() - 0.5) * 0.025;
    blob.vy = Math.max(-0.8, Math.min(0.8, blob.vy));
    
    // Horiz wrap
    if (blob.x < -100) blob.x = window.innerWidth + 100;
    if (blob.x > window.innerWidth + 100) blob.x = -100;
  });
}

function getNearestBlob(x, y) {
  let nearest = lavaBlobs[0];
  let minDistSq = Infinity;
  for (let i = 0; i < lavaBlobs.length; i++) {
    const blob = lavaBlobs[i];
    const dx = blob.x - x;
    const dy = blob.y - y;
    const distSq = dx * dx + dy * dy;
    if (distSq < minDistSq) {
      minDistSq = distSq;
      nearest = blob;
    }
  }
  return nearest;
}

// --- Particle Swarm System ---
const particleCanvas = document.getElementById('particle-canvas');
const particleCtx = particleCanvas.getContext('2d');

let particles = [];
const PARTICLE_COUNT = isMobile ? 480 : 960; // 480 on mobile (20 per bone), 960 on desktop (40 per bone)

class Particle {
  constructor(index = 0) {
    this.index = index;
    this.boneIndex = index % BONES.length;
    this.boneRatio = Math.random(); // Distribute along the length
    this.offsetAngle = Math.random() * Math.PI * 2;
    // Thickness of the bone line
    this.offsetRadius = (Math.random() - 0.5) * 8;
    this.reset(true);
  }
  
  reset(init = false) {
    if (init) {
      this.x = Math.random() * particleCanvas.width;
      this.y = Math.random() * particleCanvas.height;
    } else {
      if (!trackerState.active) {
        this.x = Math.random() * particleCanvas.width;
        this.y = Math.random() * particleCanvas.height;
      }
    }
    
    // Calm, slow-hovering dots
    this.vx = (Math.random() - 0.5) * 0.3;
    this.vy = (Math.random() - 0.5) * 0.3;
    
    // Very fine particles
    this.size = Math.random() * 0.7 + 0.2;
    this.baseSize = this.size;
    
    // Interpolating color values
    this.r = DEFAULT_COLOR.r;
    this.g = DEFAULT_COLOR.g;
    this.b = DEFAULT_COLOR.b;
    
    this.life = 0;
    this.maxLife = Math.random() * 250 + 150; // Longer life so they hover calmly
    this.alpha = Math.random() * 0.45 + 0.45;
    this.speedFactor = Math.random() * 0.02 + 0.01;
    
    // Calm drift parameters
    this.orbitRadius = Math.random() * 40 + 10;
    this.orbitSpeed = (Math.random() - 0.5) * 0.005;
    this.orbitAngle = Math.random() * Math.PI * 2;
    this.noiseScale = Math.random() * 0.04 + 0.02;
  }
  
  update() {
    this.life++;
    
    // Smooth color blend interpolation
    this.r += (currentTargetColor.r - this.r) * 0.08;
    this.g += (currentTargetColor.g - this.g) * 0.08;
    this.b += (currentTargetColor.b - this.b) * 0.08;
    
    if (activeLetterPoints.length > 0) {
      // Particles morph to form the actual letter coordinates
      const pt = activeLetterPoints[this.index % activeLetterPoints.length];
      
      // Calculate responsive morph letter scale for phone/desktop
      let letterScale = 520;
      if (window.innerWidth < 1200) {
        letterScale = 220 + (window.innerWidth - 393) * (300 / 807);
      }
      
      // Dynamic margin: 24px on phone, up to 8% of screen width on larger screens
      const targetMargin = Math.max(24, window.innerWidth * 0.08);
      // Ensure shape width fits within screen width minus margins
      const maxAllowedScale = (window.innerWidth - 2 * targetMargin) / (2 * activeLetterMaxAbsX);
      letterScale = Math.min(letterScale, maxAllowedScale);
      
      // Determine hand center coordinate base
      const cx = trackerState.active ? trackerState.lerpX : trackerState.targetX;
      const cy = trackerState.active ? trackerState.lerpY : trackerState.targetY;
      
      let targetX = cx + pt.x * letterScale;
      let targetY = cy + pt.y * letterScale;
      
      // Add a tiny glowing thickness dispersion (tightened for text legibility)
      targetX += Math.cos(this.offsetAngle) * (Math.random() * 1.2);
      targetY += Math.sin(this.offsetAngle) * (Math.random() * 1.2);
      
      // Holographic organic jitter (reduced for sharp outlines)
      const jitter = Math.sin(Date.now() * 0.03 + this.index) * 0.35;
      targetX += Math.cos(this.offsetAngle) * jitter;
      targetY += Math.sin(this.offsetAngle) * jitter;
      
      this.x += (targetX - this.x) * 0.18;
      this.y += (targetY - this.y) * 0.18;
      
      this.vx = 0;
      this.vy = 0;
    } else {
      if (trackerState.active && trackerState.landmarks) {
        // Hand is active: particles form a breathing circle and orbit/hover around it based on hand movement
        this.orbitAngle += this.orbitSpeed * 4;
        
        // Undulating/breathing radius per particle for organic texture
        const radius = 80 + Math.sin(Date.now() * 0.003 + this.index) * 20;
        
        // Target coordinate on the circle around the hand center
        const targetX = trackerState.lerpX + Math.cos(this.orbitAngle) * radius;
        const targetY = trackerState.lerpY + Math.sin(this.orbitAngle) * radius;
        
        const dx = targetX - this.x;
        const dy = targetY - this.y;
        const distSq = dx * dx + dy * dy;
        
        // Attraction force to circular targets
        if (distSq > 1) {
          const pull = 0.06; // Spring pull to draw them to their circular targets
          this.vx += dx * pull;
          this.vy += dy * pull;
        }
        
        // Add random buzzing noise
        const t = Date.now() * 0.005 + this.index;
        this.vx += Math.sin(t) * 0.15;
        this.vy += Math.cos(t * 0.8) * 0.15;
        
        // Dynamic sizing: grow and shrink based on breathing pulse + hand speed
        const speedFactor = Math.min(1.8, 1.0 + trackerState.speed * 2.0);
        const pulse = 1.0 + Math.sin(Date.now() * 0.007 + this.index) * 0.4;
        this.size = this.baseSize * pulse * speedFactor;
      } else if (trackerState.activeMouse) {
        // Swirl vortex around mouse coordinates (optimized)
        const dx = trackerState.targetX - this.x;
        const dy = trackerState.targetY - this.y;
        const distSq = dx * dx + dy * dy;
        
        if (distSq > 1) {
          const pull = Math.min(0.12, 4.0 / (distSq + 100));
          this.vx += dx * pull;
          this.vy += dy * pull;
          
          const swirlDirection = this.index % 2 === 0 ? 1 : -1;
          const swirl = 0.015 * swirlDirection;
          this.vx += -dy * swirl;
          this.vy += dx * swirl;
        }
        
        // Dynamic sizing when mouse is active
        const pulse = 1.0 + Math.sin(Date.now() * 0.007 + this.index) * 0.3;
        this.size = this.baseSize * pulse;
      } else {
        // Lava Lamp Liquid Bubble Physics when idle!
        const nearestBlob = getNearestBlob(this.x, this.y);
        const dx = nearestBlob.x - this.x;
        const dy = nearestBlob.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        
        // Floating shell attraction/repulsion to maintain blob diameter
        const targetDist = nearestBlob.radius * 0.6;
        const diff = dist - targetDist;
        const force = diff * 0.02; // spring force
        
        this.vx += (dx / dist) * force;
        this.vy += (dy / dist) * force;
        
        // Swirling fluid orbit around blob center
        const swirlDirection = this.index % 2 === 0 ? 1 : -1;
        this.vx += (-dy / dist) * 0.12 * swirlDirection;
        this.vy += (dx / dist) * 0.12 * swirlDirection;
        
        // Add random buzzing / molecular motion
        const t = Date.now() * 0.004 + this.index;
        this.vx += Math.sin(t) * 0.08;
        this.vy += Math.cos(t * 0.8) * 0.08;
        
        // Liquid breathing size pulse
        const pulse = 1.0 + Math.sin(Date.now() * 0.003 + this.index) * 0.35;
        this.size = this.baseSize * pulse;
      }
      
      // Friction / drag (apply higher drag when swarming a hand to keep them packed tight)
      const drag = (trackerState.active && trackerState.landmarks) ? 0.88 : 0.95;
      this.vx *= drag;
      this.vy *= drag;
      
      this.x += this.vx;
      this.y += this.vy;
    }
    
    // Wrap around screen boundaries for endless wander drift
    if (this.x < 0) this.x = particleCanvas.width;
    if (this.x > particleCanvas.width) this.x = 0;
    if (this.y < 0) this.y = particleCanvas.height;
    if (this.y > particleCanvas.height) this.y = 0;
    
    // Recycle dead particles if idle
    if (this.life >= this.maxLife && !trackerState.active) {
      this.reset(false);
    }
  }
  
  draw() {
    particleCtx.fillStyle = `rgba(${Math.round(this.r)}, ${Math.round(this.g)}, ${Math.round(this.b)}, ${this.alpha})`;
    particleCtx.beginPath();
    particleCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    particleCtx.fill();
  }
}

function initParticles() {
  initLavaBlobs();
  particles = [];
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push(new Particle(i));
  }
}

function resizeCanvas() {
  particleCanvas.width = window.innerWidth;
  particleCanvas.height = window.innerHeight;
  initLavaBlobs();
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// --- Main Animation loop ---
function animate() {
  requestAnimationFrame(animate);
  
  // Clean canvas completely every frame (removes trail/shooting star effects)
  particleCtx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
  
  // Update lerp positions for super-responsive hand tracking
  if (trackerState.active) {
    trackerState.lerpX += (trackerState.targetX - trackerState.lerpX) * 0.55;
    trackerState.lerpY += (trackerState.targetY - trackerState.lerpY) * 0.55;
  } else {
    trackerState.speed = 0;
    
    // Update buoyancy for lava lamp floating blobs
    updateLavaBlobs();
    
    // Slowly cycle colors to create shifting sunset colors (rose-coral-peach range)
    const colorTime = Date.now() * 0.0003;
    currentTargetColor.r = 255;
    currentTargetColor.g = Math.round(120 + Math.sin(colorTime) * 30);
    currentTargetColor.b = Math.round(110 + Math.cos(colorTime * 0.7) * 20);
    
    // Slow drift of target when idle
    const time = Date.now() * 0.0008;
    const idleX = particleCanvas.width / 2 + Math.sin(time) * (particleCanvas.width * 0.25);
    const idleY = particleCanvas.height / 2 + Math.cos(time * 1.5) * (particleCanvas.height * 0.2);
    trackerState.lerpX += (idleX - trackerState.lerpX) * 0.05;
    trackerState.lerpY += (idleY - trackerState.lerpY) * 0.05;
  }
  
  // Draw particles using additive screen composite
  particleCtx.globalCompositeOperation = 'lighter';
  
  // Batch path compilation for massive rendering speedup
  particleCtx.beginPath();
  particles.forEach(p => {
    p.update();
    // Add point to path
    particleCtx.moveTo(p.x + p.size, p.y);
    particleCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
  });
  
  // Single GPU draw call for all particles
  if (particles.length > 0) {
    const r = Math.round(particles[0].r);
    const g = Math.round(particles[0].g);
    const b = Math.round(particles[0].b);
    particleCtx.fillStyle = `rgba(${r}, ${g}, ${b}, 0.85)`;
    particleCtx.fill();
  }
  
  particleCtx.globalCompositeOperation = 'source-over';
}

// --- Mouse Interaction Event Fallbacks ---
particleCanvas.addEventListener('mousemove', (e) => {
  if (webcamActive) return; // Camera takes precedence
  trackerState.targetX = e.clientX;
  trackerState.targetY = e.clientY;
  trackerState.activeMouse = true;
  updateIndicator(activeGesture);
});

particleCanvas.addEventListener('mouseenter', () => {
  if (!webcamActive) trackerState.activeMouse = true;
});

particleCanvas.addEventListener('mouseleave', () => {
  if (!webcamActive) {
    trackerState.activeMouse = false;
  }
});

// Click on canvas clears simulated gesture if active, or triggers a random one if not
particleCanvas.addEventListener('mousedown', (e) => {
  if (webcamActive) return;
  if (activeGesture) {
    clearSimulation();
  } else {
    const letters = Object.keys(GESTURE_MAP);
    const randLetter = letters[Math.floor(Math.random() * letters.length)];
    simulateGesture(randLetter);
  }
});

// --- MediaPipe Hand Classification Heuristics ---

function distance(pt1, pt2) {
  return Math.sqrt(
    Math.pow(pt1.x - pt2.x, 2) +
    Math.pow(pt1.y - pt2.y, 2) +
    Math.pow(pt1.z - pt2.z, 2)
  );
}

function classifyGesture(landmarks) {
  const scale = distance(landmarks[0], landmarks[9]);
  if (scale === 0) return null;
  
  const wrist = landmarks[0];
  
  const dIndex = distance(landmarks[8], wrist);
  const dIndexPip = distance(landmarks[6], wrist);
  
  const dMiddle = distance(landmarks[12], wrist);
  const dMiddlePip = distance(landmarks[10], wrist);
  
  const dRing = distance(landmarks[16], wrist);
  const dRingPip = distance(landmarks[14], wrist);
  
  const dPinky = distance(landmarks[20], wrist);
  const dPinkyPip = distance(landmarks[18], wrist);
  
  // Finger extended states (with relaxed buffer for robust detection)
  const indexExtended = dIndex > dIndexPip * 0.95;
  const middleExtended = dMiddle > dMiddlePip * 0.95;
  const ringExtended = dRing > dRingPip * 0.95;
  const pinkyExtended = dPinky > dPinkyPip * 0.95;
  
  const dThumbIndexMcp = distance(landmarks[4], landmarks[5]);
  const thumbExtended = dThumbIndexMcp > 0.55 * scale; // Relaxed threshold for open palm detection
  
  // B: Open Hand / Palm gesture (5 fingers)
  if (indexExtended && middleExtended && ringExtended && pinkyExtended && thumbExtended) {
    return 'B';
  }
  
  // L: Lily (4 fingers / Index, Middle, Ring, Pinky extended, Thumb folded)
  if (indexExtended && middleExtended && ringExtended && pinkyExtended && !thumbExtended) {
    return 'L';
  }
  
  // T: Tiwshaa (Thumb extended / only thumb extended, other 4 main fingers folded)
  if (thumbExtended && !indexExtended && !middleExtended && !ringExtended && !pinkyExtended) {
    return 'T';
  }
  
  const middleFolded = dMiddle < dMiddlePip * 0.98;
  const ringFolded = dRing < dRingPip * 0.98;
  const pinkyFolded = dPinky < dPinkyPip * 0.98;
  
  // D: Pointer (One finger / Index up, others folded)
  if (indexExtended && middleFolded && ringFolded && pinkyFolded) {
    return 'D';
  }
  
  // K: Victory (Two fingers / Index & Middle up, others folded)
  if (indexExtended && middleExtended && ringFolded && pinkyFolded) {
    return 'K';
  }
  
  return null;
}

// Processing results from MediaPipe
function onResults(results) {
  if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
    const landmarks = results.multiHandLandmarks[0];
    
    // Capture full landmarks array for point-cloud projection
    trackerState.landmarks = landmarks;
    trackerState.active = true;
    
    // Smooth translation coordinates center
    const middleMcp = landmarks[9];
    
    const now = performance.now();
    const dt = trackerState.lastTime ? (now - trackerState.lastTime) : 16.6;
    trackerState.lastTime = now;
    
    const prevX = trackerState.targetX;
    const prevY = trackerState.targetY;
    
    trackerState.targetX = (1 - middleMcp.x) * window.innerWidth;
    trackerState.targetY = middleMcp.y * window.innerHeight;
    
    // Calculate hand velocity/speed in pixels per millisecond
    const dx = trackerState.targetX - prevX;
    const dy = trackerState.targetY - prevY;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const instantSpeed = dt > 0 ? dist / dt : 0;
    
    // Smooth speed using an exponential moving average
    trackerState.speed = trackerState.speed * 0.75 + instantSpeed * 0.25;
    
    // Check if the hand is moving. Threshold is 0.38 px/ms (noise-tolerant)
    const isMoving = trackerState.speed > 0.38;
    
    if (isMoving) {
      trackerState.stillTime = 0;
      trackerState.isStill = false;
      
      // If moving, clear any active gesture immediately
      if (activeGesture !== null) {
        activeGesture = null;
        clearActiveLetter();
        currentTargetColor = { ...DEFAULT_COLOR };
        activeColorHex = DEFAULT_COLOR_HEX;
        updateIndicator(null);
      }
    } else {
      trackerState.stillTime += dt;
      if (trackerState.stillTime >= 250) { // Require 250ms of stillness before showing gesture
        trackerState.isStill = true;
      }
    }
    
    // Detect gesture ONLY when hand is still
    if (trackerState.isStill) {
      const gesture = classifyGesture(landmarks);
      
      if (gesture && GESTURE_MAP[gesture]) {
        if (activeGesture !== gesture) {
          activeGesture = gesture;
          const item = GESTURE_MAP[gesture];
          currentTargetColor = { r: item.rgb[0], g: item.rgb[1], b: item.rgb[2] };
          activeColorHex = item.color;
          updateLetterPoints(gesture); // Populate letter points
          updateIndicator(gesture, item.name);
        }
      } else {
        if (activeGesture !== null) {
          activeGesture = null;
          clearActiveLetter();
          currentTargetColor = { ...DEFAULT_COLOR };
          activeColorHex = DEFAULT_COLOR_HEX;
          updateIndicator(null);
        }
      }
    }
  } else {
    // No hands in frame, return to idle
    trackerState.active = false;
    trackerState.landmarks = null;
    trackerState.stillTime = 0;
    trackerState.isStill = false;
    trackerState.speed = 0;
    trackerState.lastTime = 0;
    clearActiveLetter(); // Clear letter points
    
    if (activeGesture !== null) {
      activeGesture = null;
      currentTargetColor = { ...DEFAULT_COLOR };
      activeColorHex = DEFAULT_COLOR_HEX;
      updateIndicator(null);
    }
  }
}

// --- Webcam Life Cycle ---
let cameraInstance = null;

async function startCamera() {
  if (errorBox) {
    errorBox.style.display = 'none';
    errorBox.innerText = '';
  }
  
  startBtn.innerText = '⏳ Initializing...';
  startBtn.disabled = true;
  
  try {
    if (typeof Hands === 'undefined' || typeof Camera === 'undefined') {
      throw new Error('MediaPipe libraries failed to load from CDN. Please check your internet connection and reload the page.');
    }
    
    const hands = new Hands({
      locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
    });
    
    hands.setOptions({
      maxNumHands: 1,
      modelComplexity: 0, // 0 is optimized for fast tracking speed
      minDetectionConfidence: 0.55,
      minTrackingConfidence: 0.55
    });
    
    hands.onResults(onResults);
    
    cameraInstance = new Camera(webcamElement, {
      onFrame: async () => {
        await hands.send({ image: webcamElement });
      },
      width: 640,
      height: 480
    });
    
    await cameraInstance.start();
    
    webcamActive = true;
    startBtn.innerText = '🛑 Stop Camera Tracking';
    startBtn.className = 'btn active';
    startBtn.disabled = false;
    
    // Hide instructions card upon successful startup so user can enjoy full screen
    setTimeout(() => {
      infoModal.style.display = 'none';
    }, 1200);
    
  } catch (err) {
    console.error('Webcam initialization failed:', err);
    if (errorBox) {
      errorBox.style.display = 'block';
      errorBox.innerText = `Webcam Error: ${err.message || err}`;
    }
    
    startBtn.innerText = '⚡ Start Camera Tracking';
    startBtn.className = 'btn';
    startBtn.disabled = false;
    webcamActive = false;
  }
}

function stopCamera() {
  if (cameraInstance) {
    cameraInstance.stop();
  }
  
  webcamActive = false;
  startBtn.innerText = '⚡ Start Camera Tracking';
  startBtn.className = 'btn';
  
  trackerState.active = false;
}

startBtn.addEventListener('click', () => {
  if (!webcamActive) {
    startCamera();
  } else {
    stopCamera();
  }
});

// Initialize layouts
document.addEventListener('DOMContentLoaded', () => {
  preCacheLetterPoints(); // Pre-cache all A-O letter coordinates at startup
  initGestureGrid();
  initParticles();
  resizeCanvas();
  animate();
});
