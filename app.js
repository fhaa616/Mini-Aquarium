/* =========================================================
   1. KONFIGURASI ASET & STATE UTAMA
   ========================================================= */
const HOSHINO_SPRITES = {
  idle: './assets/Hoshino_00.png',
  happy: './assets/Hoshino_01.png',
  uhe: './assets/Hoshino_03.png',
  sleep: './assets/Hoshino_11.png',
  surprised: './assets/Hoshino_12.png',
};

const HOSHINO_QUOTES = [
  'Uhe~ pausnya berenang santai banget di balik kaca...',
  'Atsui yo~ untung duduk di pos observasi adem...',
  'Jangan dipaksain terus ngodingnya, istirahat bentar~',
  'Paus kacamata itu santai banget mukanya~ uhe~',
  'Kalau ngantuk tinggal merem aja kayak paus-paus ini...',
  'Makasih udah kasih makan pausnya, Sensei~',
];

const THEMES = [
  { id: 'theme-morning', label: 'Pagi Abydos' },
  { id: 'theme-sunset', label: 'Tidur Siang' },
  { id: 'theme-night', label: 'Malam Biota' },
];

const WHALE_SVGS = {
  cool: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 130" class="whale-svg whale-cool">
      <ellipse cx="44" cy="66" rx="14" ry="25" fill="#0284C7" stroke="#23314F" stroke-width="2.5" />
      <path d="M 38 62 C 22 46, 10 42, 7 48 C 4 54, 15 61, 24 66 C 14 71, 5 78, 9 84 C 13 89, 24 80, 39 70 Z" fill="#5372AD" stroke="#23314F" stroke-width="2.6" stroke-linejoin="round" />
      <path d="M 38 66 C 38 35, 78 24, 128 26 C 168 28, 192 45, 192 68 C 192 91, 166 106, 120 106 C 74 106, 38 91, 38 66 Z" fill="url(#whaleBodyGrad)" stroke="#23314F" stroke-width="2.8" stroke-linejoin="round" />
      <path d="M 76 34 C 102 30, 134 31, 156 37" fill="none" stroke="#8BA7DB" stroke-width="3.5" stroke-linecap="round" opacity="0.7" />
      <path d="M 44 79 C 76 87, 150 87, 190 77 C 185 95, 160 106, 120 106 C 78 106, 50 95, 44 79 Z" fill="url(#whaleBellyGrad)" stroke="#23314F" stroke-width="2.5" stroke-linejoin="round" />
      <path d="M 45 41 C 55 42, 61 53, 61 66 C 61 79, 55 90, 45 91 C 38 91, 35 80, 35 66 C 35 52, 38 41, 45 41 Z" fill="#38BDF8" stroke="#23314F" stroke-width="2.5" />
      <circle cx="46" cy="51" r="3.2" fill="#FFFFFF" />
      <circle cx="52" cy="64" r="3.5" fill="#FFFFFF" />
      <circle cx="45" cy="77" r="3.2" fill="#FFFFFF" />
      <circle cx="40" cy="61" r="2.2" fill="#FFFFFF" />
      <path d="M 184 74 C 194 77, 199 84, 193 88 C 188 90, 181 85, 180 79 Z" fill="#5372AD" stroke="#23314F" stroke-width="2.4" stroke-linejoin="round" />
      <g class="whale-glasses">
        <line x1="126" y1="43" x2="110" y2="39" stroke="#23314F" stroke-width="4.5" stroke-linecap="round" />
        <line x1="126" y1="43" x2="110" y2="39" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" />
        <ellipse cx="138" cy="44" rx="12" ry="9" fill="#3B82F6" stroke="#23314F" stroke-width="4.5" />
        <ellipse cx="138" cy="44" rx="12" ry="9" fill="#3B82F6" stroke="#FFFFFF" stroke-width="2.8" />
        <line x1="132" y1="40" x2="137" y2="47" stroke="#BAE6FD" stroke-width="2" stroke-linecap="round" />
        <path d="M 150 44 Q 155 41 160 44" fill="none" stroke="#23314F" stroke-width="4.5" stroke-linecap="round" />
        <path d="M 150 44 Q 155 41 160 44" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" />
        <ellipse cx="172" cy="45" rx="12.5" ry="9.5" fill="#3B82F6" stroke="#23314F" stroke-width="4.5" />
        <ellipse cx="172" cy="45" rx="12.5" ry="9.5" fill="#3B82F6" stroke="#FFFFFF" stroke-width="2.8" />
        <line x1="166" y1="41" x2="171" y2="48" stroke="#BAE6FD" stroke-width="2" stroke-linecap="round" />
      </g>
      <rect x="133" y="61" width="13" height="4.8" rx="2.4" fill="#23314F" />
      <rect x="167" y="62" width="13" height="4.8" rx="2.4" fill="#23314F" />
      <path d="M 149 69 Q 153.5 74.5 157.5 69.5 Q 161.5 74.5 166 69" fill="none" stroke="#23314F" stroke-width="2.6" stroke-linecap="round" />
      <path d="M 110 77 C 101 94, 84 99, 80 93 C 76 87, 88 76, 99 73 Z" fill="#6282BE" stroke="#23314F" stroke-width="2.6" stroke-linejoin="round" />
    </svg>
  `,
  smol: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 185 120" class="whale-svg whale-smol">
      <path d="M 32 58 C 17 44, 6 40, 3 46 C 1 51, 11 58, 19 62 C 10 67, 2 74, 5 79 C 9 84, 19 76, 33 66 Z" fill="#5372AD" stroke="#23314F" stroke-width="2.5" stroke-linejoin="round" />
      <path d="M 30 62 C 30 33, 68 22, 116 24 C 154 26, 176 42, 176 64 C 176 85, 152 99, 108 99 C 64 99, 30 85, 30 62 Z" fill="url(#whaleBodyGrad)" stroke="#23314F" stroke-width="2.6" stroke-linejoin="round" />
      <path d="M 36 74 C 66 82, 136 82, 174 72 C 170 89, 146 99, 108 99 C 68 99, 42 89, 36 74 Z" fill="url(#whaleBellyGrad)" stroke="#23314F" stroke-width="2.4" stroke-linejoin="round" />
      <path d="M 168 69 C 177 72, 182 78, 176 82 C 171 84, 165 79, 164 74 Z" fill="#5372AD" stroke="#23314F" stroke-width="2.2" stroke-linejoin="round" />
      <rect x="120" y="55" width="12" height="4.5" rx="2.2" fill="#23314F" />
      <rect x="152" y="56" width="12" height="4.5" rx="2.2" fill="#23314F" />
      <path d="M 135 63 Q 139 68 143 63.5 Q 147 68 151 63" fill="none" stroke="#23314F" stroke-width="2.5" stroke-linecap="round" />
      <path d="M 98 72 C 90 88, 74 92, 70 87 C 67 82, 78 71, 88 68 Z" fill="#6282BE" stroke="#23314F" stroke-width="2.5" stroke-linejoin="round" />
    </svg>
  `,
};

// Referensi DOM
const aquariumFrame = document.getElementById('aquarium-frame');
const tank = document.getElementById('tank');
const whalesBackLayer = document.getElementById('whales-back-layer');
const whalesFrontLayer = document.getElementById('whales-front-layer');
const effectsLayer = document.getElementById('effects-layer');
const bubblesLayer = document.getElementById('bubbles-layer');

const hoshinoDock = document.getElementById('hoshino-dock');
const hoshinoRig = document.getElementById('hoshino-rig');
const hoshinoSprite = document.getElementById('hoshino-sprite');
const speechBubble = document.getElementById('speech-bubble');
const autoReactEl = document.getElementById('auto-react');
const zzzIndicator = document.getElementById('zzz-indicator');

const pelletCountEl = document.getElementById('pellet-count');
const headpatCountEl = document.getElementById('headpat-count');
const whaleCountEl = document.getElementById('whale-count');
const themeLabelEl = document.getElementById('theme-label');

const btnAddWhale = document.getElementById('btn-add-whale');
const btnTapGlass = document.getElementById('btn-tap-glass');
const btnTheme = document.getElementById('btn-theme');

// State Aplikasi
const state = {
  pelletCount: 0,
  headpatCount: 0,
  themeIndex: 0,
  whales: [],
  pellets: [],
  isSleeping: false,
  idleTimer: null,
  speechTimer: null,
  expressionTimer: null,
  watchTimer: null,
  autoReactCooldown: 0,
  dashTimer: 0,
};

/* =========================================================
   2. FISIKA SEBARAN PAUS NATURAL (Z-DEPTH & SEPARATION)
   ========================================================= */
function findLeastCrowdedY(tankH, whaleH, depthLayer) {
  const minY = 26;
  const maxY = Math.max(70, tankH - whaleH - 52);
  let bestY = minY + Math.random() * (maxY - minY);
  let bestMinGap = -1;

  for (let attempt = 0; attempt < 6; attempt++) {
    const candidateY = minY + Math.random() * (maxY - minY);
    let minGap = Infinity;
    state.whales.forEach((other) => {
      if (other.depth === depthLayer) {
        minGap = Math.min(minGap, Math.abs(other.baseY - candidateY));
      }
    });
    if (minGap > bestMinGap) {
      bestMinGap = minGap;
      bestY = candidateY;
    }
  }
  return bestY;
}

function createWhale(type = 'cool', enterFromEdge = true) {
  if (state.whales.length >= 8) return;

  // Seimbangkan lapisan depan & belakang agar punya ruang 3D
  const frontCount = state.whales.filter((w) => w.depth === 'front').length;
  const backCount = state.whales.filter((w) => w.depth === 'back').length;
  const depth = frontCount <= backCount ? 'front' : 'back';

  const wrapper = document.createElement('div');
  wrapper.className = `whale-wrapper layer-${depth}`;

  const inner = document.createElement('div');
  inner.className = 'whale-inner';
  inner.innerHTML = WHALE_SVGS[type];
  wrapper.appendChild(inner);

  if (depth === 'back') {
    whalesBackLayer.appendChild(wrapper);
  } else {
    whalesFrontLayer.appendChild(wrapper);
  }

  const tankW = tank.clientWidth || 600;
  const tankH = tank.clientHeight || 340;
  const width = inner.offsetWidth || (type === 'cool' ? 130 : 95);
  const height = inner.offsetHeight || 75;

  const dir = Math.random() > 0.5 ? 1 : -1;
  const startY = findLeastCrowdedY(tankH, height, depth);

  // Masuk perlahan dari luar layar kiri/kanan saat ditambahkan
  let startX;
  if (enterFromEdge) {
    startX = dir === 1 ? -width * 0.85 : tankW - width * 0.15;
  } else {
    startX = Math.random() * Math.max(40, tankW - width - 30) + 15;
  }

  const depthSpeedFactor = depth === 'back' ? 0.78 : 1;
  const baseSpeed = ((type === 'cool' ? 0.52 : 0.78) + Math.random() * 0.35) * depthSpeedFactor;

  const whale = {
    id: Date.now() + Math.random(),
    type,
    depth,
    wrapper,
    inner,
    width,
    height,
    x: startX,
    baseY: startY,
    y: startY,
    dir,
    speed: baseSpeed,
    phase: Math.random() * Math.PI * 2,
    bobAmp: (depth === 'back' ? 4 : 6) + Math.random() * 4,
    bobFreq: 0.0015 + Math.random() * 0.0008,
    hoverTimer: 0,
    targetPellet: null,
  };

  state.whales.push(whale);
  whaleCountEl.textContent = state.whales.length;
}

function updateWhales(timestamp) {
  const tankW = tank.clientWidth;
  const tankH = tank.clientHeight;
  const maxY = Math.max(60, tankH - 50);
  const speedMultiplier = state.dashTimer > 0 ? 2.6 : 1;
  if (state.dashTimer > 0) state.dashTimer -= 1;
  if (state.autoReactCooldown > 0) state.autoReactCooldown -= 1;

  state.whales.forEach((w, idx) => {
    w.width = w.inner.offsetWidth || w.width;
    w.height = w.inner.offsetHeight || w.height;
    let tiltDeg = 0;

    // 1. Soft Separation agar paus tidak saling menumpuk
    let sepX = 0;
    let sepY = 0;
    for (let j = 0; j < state.whales.length; j++) {
      if (idx === j) continue;
      const other = state.whales[j];
      if (other.depth !== w.depth) continue;

      const dx = (w.x + w.width / 2) - (other.x + other.width / 2);
      const dy = (w.y + w.height / 2) - (other.y + other.height / 2);
      const dist = Math.hypot(dx, dy);
      const minComfortDist = (w.width + other.width) * 0.45;

      if (dist > 0 && dist < minComfortDist) {
        const push = (minComfortDist - dist) / minComfortDist;
        sepX += (dx / dist) * push * 0.45;
        sepY += (dy / dist) * push * 0.55;
      }
    }

    // 2. Cari pelet terdekat
    if (!w.targetPellet || !state.pellets.includes(w.targetPellet)) {
      w.targetPellet = null;
      let nearest = null;
      let minDist = Infinity;

      state.pellets.forEach((p) => {
        if (!p.claimedBy || p.claimedBy === w.id) {
          const cx = w.x + w.width / 2;
          const cy = w.y + w.height / 2;
          const dist = Math.hypot(p.x - cx, p.y - cy);
          if (dist < minDist) {
            minDist = dist;
            nearest = p;
          }
        }
      });

      if (nearest) {
        nearest.claimedBy = w.id;
        w.targetPellet = nearest;
        w.hoverTimer = 0;
      }
    }

    if (w.targetPellet) {
      // Mode Mengejar Pelet
      const p = w.targetPellet;
      const cx = w.x + w.width / 2;
      const cy = w.y + w.height / 2;
      const dx = p.x - cx;
      const dy = p.y - cy;
      const dist = Math.hypot(dx, dy);

      if (Math.abs(dx) > 4) {
        w.dir = dx >= 0 ? 1 : -1;
      }

      if (dist > 24) {
        const chaseSpeed = w.speed * 1.85 * speedMultiplier;
        w.x += (dx / dist) * chaseSpeed;
        w.y += (dy / dist) * chaseSpeed;
        w.baseY = w.y;
        const rawTilt = (dy / dist) * 8 * w.dir;
        tiltDeg = Math.max(-8, Math.min(8, rawTilt));
      } else {
        eatPellet(w, p);
      }
    } else {
      // Mode Jelajah Santai + Jeda Hover Natural
      if (w.hoverTimer > 0) {
        w.hoverTimer -= 1;
      } else {
        if (Math.random() < 0.0022 && state.dashTimer === 0) {
          w.hoverTimer = 70 + Math.floor(Math.random() * 90);
        }
        w.x += w.dir * w.speed * speedMultiplier + sepX;
      }

      w.baseY = Math.max(26, Math.min(maxY - w.height, w.baseY + sepY));

      // Pantulan halus di dinding kiri & kanan kaca
      if (w.x <= 10 && w.dir === -1) {
        w.dir = 1;
      } else if (w.x + w.width >= tankW - 10 && w.dir === 1) {
        w.dir = -1;
        // Reaksi otomatis Hoshino saat paus berenang mendekati kaca dek observasi (kanan)
        if (!state.isSleeping && state.autoReactCooldown === 0 && Math.random() > 0.45) {
          triggerAutoObserverReaction();
        }
      }

      const bobOffset = Math.sin(timestamp * w.bobFreq + w.phase) * w.bobAmp;
      w.y = Math.max(24, Math.min(maxY - w.height, w.baseY + bobOffset));
      tiltDeg = Math.cos(timestamp * w.bobFreq + w.phase) * 3;
    }

    w.wrapper.style.transform = `translate3d(${w.x.toFixed(1)}px, ${w.y.toFixed(1)}px, 0) scaleX(${w.dir})`;
    w.inner.style.transform = `rotate(${tiltDeg.toFixed(1)}deg)`;
  });
}

/* =========================================================
   3. PEMBERIAN MAKAN, RIAK AIR & REAKSI PENGAMAT
   ========================================================= */
function triggerObserverLean() {
  clearTimeout(state.watchTimer);
  hoshinoRig.classList.add('watching-pellet');
  state.watchTimer = setTimeout(() => {
    hoshinoRig.classList.remove('watching-pellet');
  }, 1800);
}

function triggerAutoObserverReaction() {
  state.autoReactCooldown = 360;
  const icons = ['♪', '✦', '♥'];
  autoReactEl.textContent = icons[Math.floor(Math.random() * icons.length)];
  autoReactEl.classList.remove('hidden');
  triggerObserverLean();

  setTimeout(() => {
    autoReactEl.classList.add('hidden');
  }, 1200);
}

function createRipple(x, y) {
  const ripple = document.createElement('div');
  ripple.className = 'ripple';
  ripple.style.left = `${x}px`;
  ripple.style.top = `${y}px`;
  effectsLayer.appendChild(ripple);
  ripple.addEventListener('animationend', () => ripple.remove());
}

function spawnHeart(x, y) {
  const heart = document.createElement('div');
  heart.className = 'heart-particle';
  heart.textContent = '♥';
  heart.style.left = `${x}px`;
  heart.style.top = `${y}px`;
  effectsLayer.appendChild(heart);
  heart.addEventListener('animationend', () => heart.remove());
}

function spawnPellet(x, y) {
  const el = document.createElement('div');
  el.className = 'pellet';
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  effectsLayer.appendChild(el);

  state.pellets.push({
    id: Date.now() + Math.random(),
    x,
    y,
    el,
    claimedBy: null,
    settledTime: 0,
  });
}

function updatePellets() {
  const sandSurfaceY = tank.clientHeight - 36;

  for (let i = state.pellets.length - 1; i >= 0; i--) {
    const p = state.pellets[i];
    if (p.y < sandSurfaceY) {
      p.y += 0.6;
      p.el.style.top = `${p.y.toFixed(1)}px`;
    } else {
      p.settledTime += 1;
      if (p.settledTime > 360) {
        p.el.remove();
        state.pellets.splice(i, 1);
      }
    }
  }
}

function eatPellet(whale, pellet) {
  const idx = state.pellets.indexOf(pellet);
  if (idx !== -1) {
    pellet.el.remove();
    state.pellets.splice(idx, 1);
  }
  whale.targetPellet = null;

  whale.inner.classList.remove('eating');
  void whale.inner.offsetWidth;
  whale.inner.classList.add('eating');

  spawnHeart(pellet.x, pellet.y - 10);

  state.pelletCount += 1;
  pelletCountEl.textContent = state.pelletCount;
  saveState();

  if (!state.isSleeping) {
    setHoshinoExpression('happy', 1400);
  }
}

tank.addEventListener('pointerdown', (e) => {
  const rect = tank.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  createRipple(x, y);
  spawnPellet(x, y);

  if (state.isSleeping) {
    wakeUpHoshino();
  } else {
    triggerObserverLean();
    resetIdleTimer();
  }
});

/* =========================================================
   4. INTERAKSI COMPANION HOSHINO (HEADPAT & AUTO-SLEEP)
   ========================================================= */
function setHoshinoExpression(stateName, revertAfterMs = 0) {
  clearTimeout(state.expressionTimer);
  hoshinoSprite.src = HOSHINO_SPRITES[stateName] || HOSHINO_SPRITES.idle;

  if (revertAfterMs > 0) {
    state.expressionTimer = setTimeout(() => {
      if (!state.isSleeping) {
        hoshinoSprite.src = HOSHINO_SPRITES.idle;
      }
    }, revertAfterMs);
  }
}

function showSpeech(text, durationMs = 3200) {
  clearTimeout(state.speechTimer);
  speechBubble.textContent = text;
  speechBubble.classList.remove('hidden');

  state.speechTimer = setTimeout(() => {
    speechBubble.classList.add('hidden');
  }, durationMs);
}

function resetIdleTimer() {
  clearTimeout(state.idleTimer);
  state.idleTimer = setTimeout(() => {
    state.isSleeping = true;
    setHoshinoExpression('sleep');
    zzzIndicator.classList.remove('hidden');
    speechBubble.classList.add('hidden');
  }, 10000);
}

function wakeUpHoshino() {
  state.isSleeping = false;
  zzzIndicator.classList.add('hidden');
  setHoshinoExpression('surprised', 1500);
  showSpeech('Uwaa?! Eh, Sensei toh... ketiduran di kursi pengamat~');
  resetIdleTimer();
}

hoshinoDock.addEventListener('pointerdown', (e) => {
  e.stopPropagation();

  if (state.isSleeping) {
    wakeUpHoshino();
    return;
  }

  hoshinoDock.classList.remove('headpat');
  void hoshinoDock.offsetWidth;
  hoshinoDock.classList.add('headpat');

  state.headpatCount += 1;
  headpatCountEl.textContent = state.headpatCount;
  saveState();

  const randomExpr = Math.random() > 0.35 ? 'happy' : 'uhe';
  const randomQuote = HOSHINO_QUOTES[Math.floor(Math.random() * HOSHINO_QUOTES.length)];

  setHoshinoExpression(randomExpr, 2200);
  showSpeech(randomQuote, 3200);
  resetIdleTimer();
});

/* =========================================================
   5. PANEL KONTROL, GELEMBUNG & LOCALSTORAGE
   ========================================================= */
function saveState() {
  localStorage.setItem(
    'abydos_aquarium_v2',
    JSON.stringify({
      pelletCount: state.pelletCount,
      headpatCount: state.headpatCount,
      themeIndex: state.themeIndex,
    })
  );
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem('abydos_aquarium_v2'));
    if (saved) {
      state.pelletCount = Number(saved.pelletCount) || 0;
      state.headpatCount = Number(saved.headpatCount) || 0;
      state.themeIndex = Number(saved.themeIndex) || 0;
    }
  } catch (_) {}

  pelletCountEl.textContent = state.pelletCount;
  headpatCountEl.textContent = state.headpatCount;
  applyTheme(state.themeIndex);
}

function applyTheme(idx) {
  THEMES.forEach((t) => document.body.classList.remove(t.id));
  const current = THEMES[idx % THEMES.length];
  document.body.classList.add(current.id);
  themeLabelEl.textContent = current.label;
}

btnAddWhale.addEventListener('click', () => {
  if (state.whales.length >= 8) {
    showSpeech('Uhe~ tangkinya udah penuh 8 paus nih, Sensei~');
    return;
  }
  // Bergantian antara paus kacamata & paus kecil agar seimbang
  const coolCount = state.whales.filter((w) => w.type === 'cool').length;
  const smolCount = state.whales.filter((w) => w.type === 'smol').length;
  const nextType = coolCount <= smolCount ? 'cool' : 'smol';

  createWhale(nextType, true);
  triggerObserverLean();
  showSpeech('Ada paus baru berenang masuk~ uhe~');
  resetIdleTimer();
});

btnTapGlass.addEventListener('click', () => {
  aquariumFrame.classList.remove('shake');
  void aquariumFrame.offsetWidth;
  aquariumFrame.classList.add('shake');

  state.dashTimer = 90;
  state.whales.forEach((w) => {
    w.hoverTimer = 0;
    w.inner.classList.remove('dashing');
    void w.inner.offsetWidth;
    w.inner.classList.add('dashing');
  });

  state.isSleeping = false;
  zzzIndicator.classList.add('hidden');
  setHoshinoExpression('surprised', 1800);
  showSpeech('Hyaa?! Jangan diketok kenceng-kenceng kacanya, Sensei~');
  resetIdleTimer();
});

btnTheme.addEventListener('click', () => {
  state.themeIndex = (state.themeIndex + 1) % THEMES.length;
  applyTheme(state.themeIndex);
  saveState();

  const current = THEMES[state.themeIndex];
  showSpeech(`Mode ${current.label}~ suasananya nyaman banget...`);
  resetIdleTimer();
});

function spawnAmbientBubble() {
  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  const size = 4 + Math.random() * 8;
  bubble.style.width = `${size}px`;
  bubble.style.height = `${size}px`;
  bubble.style.left = `${8 + Math.random() * 84}%`;
  bubble.style.animationDuration = `${3.8 + Math.random() * 3}s`;

  bubblesLayer.appendChild(bubble);
  bubble.addEventListener('animationend', () => bubble.remove());
}

function gameLoop(timestamp) {
  updateWhales(timestamp);
  updatePellets();
  requestAnimationFrame(gameLoop);
}

function init() {
  loadState();
  createWhale('cool', false);
  createWhale('smol', false);
  setInterval(spawnAmbientBubble, 950);
  resetIdleTimer();
  requestAnimationFrame(gameLoop);
}

init();