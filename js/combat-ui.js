/* === COMBAT UI ===
 * Pokemon-style battle screen.
 * Procedural background based on lugar.
 * SVG sprites per enemy type.
 * Player avatar shown.
 * Effects: slash, hit flash, screen shake, intro transition. */

const CombatUI = (() => {

  /* === BATTLE INTRO TRANSITION === */
  function playIntro(callback) {
    const overlay = document.createElement('div');
    overlay.className = 'battle-intro';
    overlay.innerHTML = `
      <div class="bi-stripe bi-stripe-1"></div>
      <div class="bi-stripe bi-stripe-2"></div>
      <div class="bi-stripe bi-stripe-3"></div>
      <div class="bi-stripe bi-stripe-4"></div>
      <div class="bi-stripe bi-stripe-5"></div>
      <div class="bi-stripe bi-stripe-6"></div>
      <div class="bi-flash"></div>
      <div class="bi-title">⚔ ¡PELEA! ⚔</div>
    `;
    document.body.appendChild(overlay);
    SoundEngine.hit && SoundEngine.hit();
    setTimeout(() => SoundEngine.hit && SoundEngine.hit(), 200);
    setTimeout(() => SoundEngine.trauma && SoundEngine.trauma(), 600);
    setTimeout(() => {
      overlay.classList.add('fade-out');
      setTimeout(() => overlay.remove(), 400);
      callback();
    }, 1400);
  }

  /* === PROCEDURAL BACKGROUND === */
  function generateBackground(lugar) {
    const text = (lugar || '').toLowerCase();
    // Detectar tipo de escenario
    let type = 'street';
    let timeOfDay = 'night';

    if (/cementerio|morgue|tumba|capilla/.test(text)) { type = 'cemetery'; timeOfDay = 'night'; }
    else if (/iglesia|parroquia|monjas/.test(text)) { type = 'church'; timeOfDay = 'day'; }
    else if (/pami|geriátrico|hospital|borda|asilo|sanatorio/.test(text)) { type = 'hospital'; timeOfDay = 'day'; }
    else if (/villa|bunker|conurbano|miseria/.test(text)) { type = 'slum'; timeOfDay = 'dusk'; }
    else if (/bondi|subte|colectivo|línea/.test(text)) { type = 'transit'; timeOfDay = 'night'; }
    else if (/cancha|estudiantes|boca|river/.test(text)) { type = 'stadium'; timeOfDay = 'night'; }
    else if (/comisaría|policía/.test(text)) { type = 'police'; timeOfDay = 'night'; }
    else if (/boliche|bar|casino|bingo/.test(text)) { type = 'nightclub'; timeOfDay = 'night'; }
    else if (/asado|quincho|familia/.test(text)) { type = 'backyard'; timeOfDay = 'day'; }
    else if (/hotel|alojamiento|pensión|casa tomada/.test(text)) { type = 'indoor'; timeOfDay = 'night'; }
    else if (/plaza|av\.|av |avenida|sarmiento|once/.test(text)) { type = 'street'; timeOfDay = 'night'; }
    else if (/frigorífico|carnicería|matadero|taller/.test(text)) { type = 'industrial'; timeOfDay = 'dusk'; }

    const palettes = {
      night: { sky: '#0a0a18', skyTop: '#1a1428', ground: '#1a1410', accent: '#3a2a40' },
      dusk: { sky: '#3a1a10', skyTop: '#5a2818', ground: '#28140a', accent: '#c84820' },
      day: { sky: '#5a6878', skyTop: '#8a98a8', ground: '#3a3024', accent: '#a89058' }
    };
    const p = palettes[timeOfDay];

    return `
      <svg class="battle-bg-svg" viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${p.skyTop}"/>
            <stop offset="100%" stop-color="${p.sky}"/>
          </linearGradient>
          <linearGradient id="groundGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${p.ground}"/>
            <stop offset="100%" stop-color="#000"/>
          </linearGradient>
        </defs>
        <rect width="800" height="280" fill="url(#skyGrad)"/>
        <rect y="280" width="800" height="120" fill="url(#groundGrad)"/>
        ${renderSceneElements(type, p)}
        ${renderGroundPlatforms(type, p)}
      </svg>
    `;
  }

  function renderSceneElements(type, p) {
    switch (type) {
      case 'cemetery':
        return `
          ${moon(640, 80)}
          ${fog()}
          <path d="M0 280 L50 250 L70 280 Z" fill="${p.accent}" opacity="0.5"/>
          ${tombstone(120, 240)}
          ${tombstone(220, 250)}
          ${tombstone(560, 245)}
          ${tombstone(680, 240)}
          ${cross(160, 200)}
          ${cross(600, 195)}
          ${tree(720, 220, '#0a0a08')}
          ${tree(60, 215, '#0a0a08')}
        `;
      case 'church':
        return `
          <path d="M200 280 L200 100 L300 60 L400 100 L400 280 Z" fill="#2a2218" stroke="#1a1410" stroke-width="2"/>
          <path d="M300 60 L300 20 L290 20 L290 50 L280 50 L280 60 Z" fill="#1a1410"/>
          <ellipse cx="300" cy="160" rx="20" ry="40" fill="${p.accent}" opacity="0.7"/>
          <rect x="290" y="220" width="20" height="60" fill="#0a0a08"/>
          ${candle(150, 250)} ${candle(450, 250)}
        `;
      case 'hospital':
        return `
          <rect x="0" y="100" width="800" height="180" fill="#3a3530" stroke="#1a1410"/>
          ${windowGrid(50, 130, 7, 2, '#8a9098', '#1a1410')}
          ${windowGrid(450, 130, 7, 2, '#8a9098', '#1a1410')}
          <rect x="380" y="200" width="40" height="80" fill="#1a1410"/>
          <text x="395" y="240" fill="#c84020" font-family="Courier" font-size="14">PAMI</text>
          ${fluorescent(100, 105)} ${fluorescent(700, 105)}
        `;
      case 'slum':
        return `
          ${cable(0, 100, 800, 150)}
          ${cable(0, 130, 800, 180)}
          ${shantyHouse(100, 200, '#3a2818')}
          ${shantyHouse(280, 180, '#2a1810')}
          ${shantyHouse(480, 195, '#3a2810')}
          ${shantyHouse(660, 210, '#2a2010')}
          ${smoke(200, 150)}
          ${moon(700, 60)}
        `;
      case 'transit':
        return `
          <rect x="0" y="80" width="800" height="220" fill="#1a1a20"/>
          ${windowGrid(50, 130, 5, 1, '#aab0c0', '#0a0a0a', 80, 60)}
          ${windowGrid(500, 130, 5, 1, '#aab0c0', '#0a0a0a', 80, 60)}
          <rect x="0" y="270" width="800" height="20" fill="#3a3a48" opacity="0.5"/>
          ${neonLight(400, 100, '#c84020')}
        `;
      case 'stadium':
        return `
          ${moon(680, 50)}
          <path d="M0 200 Q400 100 800 200 L800 280 L0 280 Z" fill="#1a2810" stroke="#3a4a20"/>
          ${tribuna(150, 180)} ${tribuna(550, 180)}
          ${neonLight(200, 100, '#a89548')}
          ${neonLight(600, 100, '#a89548')}
        `;
      case 'police':
        return `
          <rect x="100" y="120" width="600" height="160" fill="#2a2818" stroke="#1a1410"/>
          ${windowGrid(120, 140, 5, 2, '#5a6a8a', '#1a1410')}
          ${neonLight(400, 90, '#0070c8')}
          ${neonLight(450, 90, '#c83020')}
        `;
      case 'nightclub':
        return `
          <rect x="0" y="0" width="800" height="280" fill="#0a0a18"/>
          ${discoLight(150, 80, '#c83080')}
          ${discoLight(350, 60, '#3050c8')}
          ${discoLight(550, 90, '#80c830')}
          ${discoLight(700, 70, '#c8c030')}
          <rect x="0" y="270" width="800" height="20" fill="#1a0a1a"/>
        `;
      case 'backyard':
        return `
          ${sun(680, 60)}
          <path d="M0 200 Q400 180 800 200 L800 280 L0 280 Z" fill="#3a4a20"/>
          ${tree(80, 180, '#2a3a10')} ${tree(720, 200, '#2a3a10')}
          ${parrilla(380, 230)}
        `;
      case 'indoor':
        return `
          <rect x="0" y="0" width="800" height="280" fill="#2a1810"/>
          <rect x="50" y="60" width="200" height="120" fill="#3a2818"/>
          <rect x="450" y="80" width="150" height="100" fill="#3a2818"/>
          ${windowGrid(70, 80, 3, 2, '#2a3848', '#1a1410', 50, 30)}
          <rect x="350" y="200" width="100" height="80" fill="#5a3818"/>
          ${naked_bulb(400, 50)}
        `;
      case 'industrial':
        return `
          <rect x="0" y="80" width="800" height="200" fill="#3a3030"/>
          ${factory(150, 140)} ${factory(550, 140)}
          ${smoke(200, 100)} ${smoke(600, 100)}
          ${neonLight(400, 70, '#c84020')}
        `;
      case 'street':
      default:
        return `
          ${moon(640, 60)}
          <path d="M0 240 L800 240 L800 280 L0 280 Z" fill="#1a1a1a"/>
          <line x1="0" y1="260" x2="800" y2="260" stroke="#c8c020" stroke-width="2" stroke-dasharray="20 15" opacity="0.5"/>
          ${building(50, 100, 180, 180, '#2a2218')}
          ${building(250, 80, 180, 200, '#1a1410')}
          ${building(550, 90, 180, 190, '#2a1810')}
          ${streetLight(150, 200)}
          ${streetLight(700, 200)}
        `;
    }
  }

  function renderGroundPlatforms(type, p) {
    // Plataformas ya están como pseudo-elementos CSS bajo cada sprite. Nada acá.
    return '';
  }

  /* === HELPERS PARA ELEMENTOS DE FONDO === */
  function moon(x, y) {
    return `<circle cx="${x}" cy="${y}" r="32" fill="#f0e8c8"/>
            <circle cx="${x + 8}" cy="${y - 5}" r="28" fill="#1a1428" opacity="0.5"/>
            <circle cx="${x - 10}" cy="${y + 5}" r="4" fill="#1a1410" opacity="0.4"/>
            <circle cx="${x + 5}" cy="${y + 10}" r="3" fill="#1a1410" opacity="0.3"/>`;
  }
  function sun(x, y) {
    return `<circle cx="${x}" cy="${y}" r="40" fill="#f8c850"/>
            <circle cx="${x}" cy="${y}" r="50" fill="#f8c850" opacity="0.3"/>`;
  }
  function fog() {
    let out = '';
    for (let i = 0; i < 4; i++) {
      const x = randomBetween(50, 750);
      const y = randomBetween(180, 260);
      out += `<ellipse cx="${x}" cy="${y}" rx="${randomBetween(60, 120)}" ry="${randomBetween(15, 30)}" fill="#aab0c8" opacity="0.15"/>`;
    }
    return out;
  }
  function tombstone(x, y) {
    return `<path d="M${x} ${y} L${x} ${y - 40} Q${x + 12} ${y - 50} ${x + 24} ${y - 40} L${x + 24} ${y} Z" fill="#3a3830" stroke="#1a1410" stroke-width="1"/>
            <line x1="${x + 4}" y1="${y - 25}" x2="${x + 20}" y2="${y - 25}" stroke="#1a1410" stroke-width="1"/>
            <line x1="${x + 8}" y1="${y - 15}" x2="${x + 16}" y2="${y - 15}" stroke="#1a1410" stroke-width="1"/>`;
  }
  function cross(x, y) {
    return `<rect x="${x - 3}" y="${y - 40}" width="6" height="50" fill="#2a2018"/>
            <rect x="${x - 15}" y="${y - 25}" width="30" height="6" fill="#2a2018"/>`;
  }
  function tree(x, y, c) {
    return `<rect x="${x - 4}" y="${y}" width="8" height="40" fill="#2a1810"/>
            <ellipse cx="${x}" cy="${y - 10}" rx="${randomBetween(25, 35)}" ry="${randomBetween(30, 45)}" fill="${c}"/>`;
  }
  function candle(x, y) {
    return `<rect x="${x - 3}" y="${y}" width="6" height="20" fill="#e8d8a8"/>
            <ellipse cx="${x}" cy="${y - 4}" rx="3" ry="6" fill="#f8a020"/>
            <ellipse cx="${x}" cy="${y - 4}" rx="6" ry="10" fill="#f8a020" opacity="0.3"/>`;
  }
  function windowGrid(x, y, cols, rows, fill, stroke, w = 30, h = 40) {
    let out = '';
    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows; r++) {
        const fx = x + c * (w + 10);
        const fy = y + r * (h + 8);
        out += `<rect x="${fx}" y="${fy}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="1" opacity="0.7"/>`;
      }
    }
    return out;
  }
  function fluorescent(x, y) {
    return `<rect x="${x - 12}" y="${y - 2}" width="24" height="4" fill="#f8f8c8"/>
            <ellipse cx="${x}" cy="${y + 5}" rx="30" ry="8" fill="#f8f8c8" opacity="0.25"/>`;
  }
  function cable(x1, y1, x2, y2) {
    return `<path d="M${x1} ${y1} Q${(x1+x2)/2} ${(y1+y2)/2 + 15} ${x2} ${y2}" stroke="#1a1410" stroke-width="1.5" fill="none"/>`;
  }
  function shantyHouse(x, y, c) {
    return `<rect x="${x}" y="${y}" width="120" height="80" fill="${c}" stroke="#1a1410"/>
            <path d="M${x - 8} ${y} L${x + 60} ${y - 25} L${x + 128} ${y} Z" fill="${darken(c, 0.7)}"/>
            <rect x="${x + 40}" y="${y + 30}" width="20" height="30" fill="#1a1410"/>
            <rect x="${x + 80}" y="${y + 25}" width="20" height="20" fill="#3a3838" opacity="0.6"/>`;
  }
  function smoke(x, y) {
    let out = '';
    for (let i = 0; i < 5; i++) {
      out += `<circle cx="${x + i * 12 - 20}" cy="${y - i * 15}" r="${10 + i * 3}" fill="#888" opacity="${0.3 - i * 0.05}"/>`;
    }
    return out;
  }
  function neonLight(x, y, c) {
    return `<rect x="${x - 30}" y="${y - 4}" width="60" height="8" fill="${c}" rx="2"/>
            <ellipse cx="${x}" cy="${y + 6}" rx="50" ry="14" fill="${c}" opacity="0.4"/>`;
  }
  function tribuna(x, y) {
    return `<rect x="${x}" y="${y}" width="100" height="80" fill="#2a2820" stroke="#1a1410"/>
            ${Array.from({length: 5}, (_, i) => `<line x1="${x}" y1="${y + i * 16}" x2="${x + 100}" y2="${y + i * 16}" stroke="#3a3830"/>`).join('')}`;
  }
  function discoLight(x, y, c) {
    return `<ellipse cx="${x}" cy="${y}" rx="50" ry="14" fill="${c}" opacity="0.35"/>
            <ellipse cx="${x}" cy="${y}" rx="20" ry="6" fill="${c}" opacity="0.7"/>`;
  }
  function parrilla(x, y) {
    return `<rect x="${x}" y="${y}" width="80" height="30" fill="#1a1410"/>
            <rect x="${x - 4}" y="${y - 4}" width="88" height="6" fill="#3a3030"/>
            ${Array.from({length: 4}, (_, i) =>
              `<ellipse cx="${x + 15 + i * 18}" cy="${y - 8}" rx="6" ry="3" fill="#c83020" opacity="0.6"/>`
            ).join('')}`;
  }
  function naked_bulb(x, y) {
    return `<line x1="${x}" y1="0" x2="${x}" y2="${y}" stroke="#1a1410" stroke-width="1"/>
            <circle cx="${x}" cy="${y + 10}" r="10" fill="#f8e890"/>
            <ellipse cx="${x}" cy="${y + 25}" rx="40" ry="20" fill="#f8e890" opacity="0.25"/>`;
  }
  function factory(x, y) {
    return `<rect x="${x}" y="${y}" width="100" height="140" fill="#2a2828"/>
            <rect x="${x + 30}" y="${y - 40}" width="20" height="40" fill="#1a1410"/>
            <rect x="${x + 70}" y="${y - 30}" width="20" height="30" fill="#1a1410"/>`;
  }
  function building(x, y, w, h, c) {
    let out = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="#0a0a08"/>`;
    const cols = Math.floor(w / 30);
    const rows = Math.floor(h / 40);
    for (let cc = 0; cc < cols; cc++) {
      for (let rr = 0; rr < rows; rr++) {
        const fx = x + 10 + cc * 30;
        const fy = y + 10 + rr * 40;
        const lit = Math.random() < 0.4;
        out += `<rect x="${fx}" y="${fy}" width="18" height="26" fill="${lit ? '#f8e890' : '#1a1410'}" opacity="${lit ? 0.6 : 0.9}"/>`;
      }
    }
    return out;
  }
  function streetLight(x, y) {
    return `<rect x="${x - 2}" y="${y - 60}" width="4" height="60" fill="#1a1410"/>
            <ellipse cx="${x}" cy="${y - 60}" rx="20" ry="8" fill="#f8e890" opacity="0.4"/>
            <ellipse cx="${x}" cy="${y - 60}" rx="10" ry="4" fill="#f8e890"/>`;
  }

  /* === ENEMY SPRITES === */
  function generateEnemySprite(enemy) {
    const n = (enemy.name || '').toLowerCase();
    if (n.includes('patovica')) return spritePatovica();
    if (n.includes('pibe chorro')) return spritePibeChorro();
    if (n.includes('sicario')) return spriteSicario();
    if (n.includes('barrabrava')) return spriteBarrabrava();
    if (n.includes('travesti')) return spriteTravesti();
    if (n.includes('cobrador')) return spriteCobrador();
    if (n.includes('cana')) return spriteCana();
    if (n.includes('jubilada')) return spriteJubilada();
    if (n.includes('carnicero')) return spriteCarnicero();
    if (n.includes('mafioso')) return spriteMafioso();
    return spritePibeChorro();
  }

  function spritePatovica() {
    return `
      <svg viewBox="0 0 200 280" class="enemy-sprite-svg" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="100" cy="80" rx="38" ry="40" fill="#c89072"/>
        <ellipse cx="100" cy="100" rx="50" ry="20" fill="#c89072"/>
        <rect x="50" y="115" width="100" height="120" fill="#1a1410" rx="6"/>
        <rect x="30" y="120" width="35" height="100" fill="#c89072" rx="10"/>
        <rect x="135" y="120" width="35" height="100" fill="#c89072" rx="10"/>
        <circle cx="88" cy="78" r="3" fill="#1a1410"/>
        <circle cx="112" cy="78" r="3" fill="#1a1410"/>
        <rect x="85" y="95" width="30" height="3" fill="#5a0a0a"/>
        <path d="M70 60 Q100 50 130 60" stroke="#1a1410" stroke-width="2" fill="none"/>
        <rect x="40" y="235" width="40" height="30" fill="#0a0a08"/>
        <rect x="120" y="235" width="40" height="30" fill="#0a0a08"/>
      </svg>
    `;
  }
  function spritePibeChorro() {
    return `
      <svg viewBox="0 0 200 280" class="enemy-sprite-svg" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="100" cy="80" rx="28" ry="32" fill="#a87560"/>
        <path d="M65 80 Q65 50 100 45 Q135 50 135 80 L135 110 Q120 100 100 100 Q80 100 65 110 Z" fill="#3a2818"/>
        <rect x="70" y="115" width="60" height="90" fill="#2a3848" rx="3"/>
        <rect x="60" y="118" width="18" height="80" fill="#a87560" rx="6"/>
        <rect x="122" y="118" width="18" height="80" fill="#a87560" rx="6"/>
        <circle cx="92" cy="82" r="2" fill="#1a1410"/>
        <circle cx="108" cy="82" r="2" fill="#1a1410"/>
        <path d="M88 95 Q100 100 112 95" stroke="#3a0a0a" stroke-width="1.5" fill="none"/>
        <rect x="72" y="205" width="20" height="55" fill="#1a1410"/>
        <rect x="108" y="205" width="20" height="55" fill="#1a1410"/>
        <line x1="130" y1="140" x2="155" y2="170" stroke="#888" stroke-width="3"/>
        <path d="M150 165 L162 175 L158 178 L146 168 Z" fill="#c8c8c8"/>
      </svg>
    `;
  }
  function spriteSicario() {
    return `
      <svg viewBox="0 0 200 280" class="enemy-sprite-svg" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="100" cy="78" rx="30" ry="34" fill="#c89072"/>
        <path d="M68 75 Q68 45 100 42 Q132 45 132 75" fill="#1a1410"/>
        <rect x="80" y="68" width="40" height="8" fill="#0a0a0a"/>
        <circle cx="89" cy="72" r="6" fill="#0a0a0a"/>
        <circle cx="111" cy="72" r="6" fill="#0a0a0a"/>
        <rect x="60" y="115" width="80" height="105" fill="#0a0a08" rx="3"/>
        <rect x="92" y="115" width="16" height="105" fill="#e8d8b8"/>
        <line x1="100" y1="125" x2="100" y2="150" stroke="#2a1810" stroke-width="2"/>
        <rect x="46" y="120" width="20" height="80" fill="#0a0a08" rx="6"/>
        <rect x="134" y="120" width="20" height="80" fill="#0a0a08" rx="6"/>
        <rect x="68" y="220" width="22" height="50" fill="#1a1410"/>
        <rect x="110" y="220" width="22" height="50" fill="#1a1410"/>
        <rect x="155" y="180" width="18" height="10" fill="#1a1410"/>
        <rect x="148" y="175" width="10" height="18" fill="#1a1410"/>
        <circle cx="100" cy="92" r="2" fill="#3a0a0a"/>
      </svg>
    `;
  }
  function spriteBarrabrava() {
    return `
      <svg viewBox="0 0 200 280" class="enemy-sprite-svg" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="100" cy="80" rx="32" ry="34" fill="#c89072"/>
        <rect x="55" y="115" width="90" height="100" fill="#1a4830" rx="3"/>
        <rect x="55" y="135" width="90" height="8" fill="#f8e890"/>
        <text x="78" y="180" fill="#f8e890" font-family="Courier" font-size="18" font-weight="bold">12</text>
        <rect x="40" y="120" width="20" height="80" fill="#c89072" rx="6"/>
        <rect x="140" y="120" width="20" height="80" fill="#c89072" rx="6"/>
        <circle cx="90" cy="80" r="3" fill="#1a1410"/>
        <circle cx="110" cy="80" r="3" fill="#1a1410"/>
        <path d="M85 96 L115 96" stroke="#3a0a0a" stroke-width="3"/>
        <rect x="68" y="215" width="22" height="55" fill="#0a0a08"/>
        <rect x="110" y="215" width="22" height="55" fill="#0a0a08"/>
        <path d="M30 130 Q15 165 35 200" stroke="#666" stroke-width="4" fill="none"/>
        <circle cx="32" cy="200" r="6" fill="#888"/>
        <line x1="92" y1="62" x2="108" y2="65" stroke="#1a1410" stroke-width="3"/>
      </svg>
    `;
  }
  function spriteTravesti() {
    return `
      <svg viewBox="0 0 200 280" class="enemy-sprite-svg" xmlns="http://www.w3.org/2000/svg">
        <path d="M70 50 Q70 25 100 20 Q130 25 130 50 Q140 130 135 165 Q120 175 100 175 Q80 175 65 165 Q60 130 70 50 Z" fill="#c83080"/>
        <ellipse cx="100" cy="80" rx="26" ry="30" fill="#d4a584"/>
        <ellipse cx="92" cy="78" rx="2.5" ry="3" fill="#0a0a0a"/>
        <ellipse cx="108" cy="78" rx="2.5" ry="3" fill="#0a0a0a"/>
        <path d="M88 70 Q92 67 96 70" stroke="#1a1410" stroke-width="1"/>
        <path d="M104 70 Q108 67 112 70" stroke="#1a1410" stroke-width="1"/>
        <ellipse cx="100" cy="96" rx="6" ry="3" fill="#c8302d"/>
        <path d="M70 105 Q60 130 70 165" fill="#d4a584"/>
        <path d="M130 105 Q140 130 130 165" fill="#d4a584"/>
        <rect x="80" y="175" width="40" height="80" fill="#c83080"/>
        <path d="M80 255 L75 280 L95 280 L92 255 Z" fill="#0a0a08"/>
        <path d="M108 255 L105 280 L125 280 L120 255 Z" fill="#0a0a08"/>
        <line x1="130" y1="170" x2="155" y2="190" stroke="#888" stroke-width="3"/>
        <path d="M150 188 L160 198 L156 200 L146 190 Z" fill="#c8c8c8"/>
      </svg>
    `;
  }
  function spriteCobrador() {
    return `
      <svg viewBox="0 0 200 280" class="enemy-sprite-svg" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="100" cy="82" rx="30" ry="34" fill="#c89072"/>
        <rect x="65" y="50" width="70" height="20" fill="#1a1410"/>
        <rect x="78" y="40" width="44" height="14" fill="#1a1410"/>
        <rect x="60" y="115" width="80" height="105" fill="#1a1410" rx="3"/>
        <rect x="42" y="120" width="22" height="80" fill="#c89072" rx="6"/>
        <rect x="136" y="120" width="22" height="80" fill="#c89072" rx="6"/>
        <circle cx="90" cy="84" r="2.5" fill="#1a1410"/>
        <circle cx="110" cy="84" r="2.5" fill="#1a1410"/>
        <path d="M88 100 L112 100" stroke="#3a0a0a" stroke-width="2"/>
        <rect x="68" y="220" width="22" height="55" fill="#0a0a08"/>
        <rect x="110" y="220" width="22" height="55" fill="#0a0a08"/>
        <rect x="155" y="100" width="10" height="100" fill="#5a3818"/>
        <circle cx="160" cy="100" r="3" fill="#888"/>
        <circle cx="160" cy="120" r="3" fill="#888"/>
        <circle cx="160" cy="140" r="3" fill="#888"/>
        <circle cx="160" cy="160" r="3" fill="#888"/>
      </svg>
    `;
  }
  function spriteCana() {
    return `
      <svg viewBox="0 0 200 280" class="enemy-sprite-svg" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="100" cy="82" rx="30" ry="34" fill="#c89072"/>
        <rect x="65" y="50" width="70" height="18" fill="#0a2848"/>
        <rect x="78" y="42" width="44" height="12" fill="#0a2848"/>
        <circle cx="100" cy="48" r="4" fill="#f8c850"/>
        <rect x="55" y="115" width="90" height="110" fill="#0a2848" rx="3"/>
        <line x1="100" y1="115" x2="100" y2="225" stroke="#1a3858" stroke-width="2"/>
        <rect x="40" y="120" width="20" height="85" fill="#0a2848" rx="6"/>
        <rect x="140" y="120" width="20" height="85" fill="#0a2848" rx="6"/>
        <circle cx="90" cy="84" r="2.5" fill="#1a1410"/>
        <circle cx="110" cy="84" r="2.5" fill="#1a1410"/>
        <line x1="85" y1="100" x2="115" y2="100" stroke="#3a0a0a" stroke-width="2"/>
        <rect x="68" y="225" width="22" height="50" fill="#0a0a08"/>
        <rect x="110" y="225" width="22" height="50" fill="#0a0a08"/>
        <rect x="155" y="195" width="14" height="8" fill="#1a1410"/>
        <circle cx="168" cy="190" r="4" fill="#1a1410"/>
        <rect x="80" y="140" width="40" height="5" fill="#f8c850"/>
      </svg>
    `;
  }
  function spriteJubilada() {
    return `
      <svg viewBox="0 0 200 280" class="enemy-sprite-svg" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="100" cy="100" rx="28" ry="32" fill="#e8c8a8"/>
        <path d="M72 100 Q72 70 100 65 Q128 70 128 100 Q128 85 100 80 Q72 85 72 100 Z" fill="#e8e8e8"/>
        <ellipse cx="92" cy="102" rx="2" ry="3" fill="#1a1410"/>
        <ellipse cx="108" cy="102" rx="2" ry="3" fill="#1a1410"/>
        <path d="M85 92 Q92 90 99 93" stroke="#1a1410" stroke-width="1"/>
        <path d="M101 93 Q108 90 115 92" stroke="#1a1410" stroke-width="1"/>
        <path d="M90 118 L110 118" stroke="#3a0a0a" stroke-width="1.5"/>
        <path d="M82 110 Q86 113 90 110" stroke="#5a4030" stroke-width="0.8" fill="none"/>
        <path d="M110 110 Q114 113 118 110" stroke="#5a4030" stroke-width="0.8" fill="none"/>
        <rect x="68" y="135" width="64" height="100" fill="#5a306a" rx="3"/>
        <rect x="50" y="138" width="22" height="80" fill="#e8c8a8" rx="6"/>
        <rect x="128" y="138" width="22" height="80" fill="#e8c8a8" rx="6"/>
        <rect x="74" y="235" width="22" height="40" fill="#1a1410"/>
        <rect x="104" y="235" width="22" height="40" fill="#1a1410"/>
        <rect x="155" y="120" width="32" height="14" fill="#3a2818"/>
        <rect x="180" y="118" width="8" height="18" fill="#1a1410"/>
      </svg>
    `;
  }
  function spriteCarnicero() {
    return `
      <svg viewBox="0 0 200 280" class="enemy-sprite-svg" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="100" cy="80" rx="34" ry="36" fill="#c89072"/>
        <path d="M55 110 Q55 105 100 100 Q145 105 145 110 L145 240 L55 240 Z" fill="#e8d8c8"/>
        <path d="M55 110 L100 105 L145 110 L142 135 Q100 130 58 135 Z" fill="#c83020" opacity="0.5"/>
        <ellipse cx="80" cy="180" rx="14" ry="10" fill="#8b1a1a"/>
        <ellipse cx="120" cy="200" rx="10" ry="8" fill="#8b1a1a"/>
        <ellipse cx="100" cy="220" rx="12" ry="6" fill="#8b1a1a"/>
        <rect x="35" y="115" width="22" height="90" fill="#c89072" rx="6"/>
        <rect x="143" y="115" width="22" height="90" fill="#c89072" rx="6"/>
        <circle cx="90" cy="80" r="3" fill="#1a1410"/>
        <circle cx="110" cy="80" r="3" fill="#1a1410"/>
        <path d="M85 96 Q100 102 115 96" stroke="#3a0a0a" stroke-width="3" fill="none"/>
        <path d="M70 60 Q100 52 130 60" stroke="#3a2818" stroke-width="3" fill="none"/>
        <rect x="68" y="240" width="22" height="35" fill="#1a1410"/>
        <rect x="110" y="240" width="22" height="35" fill="#1a1410"/>
        <rect x="165" y="160" width="35" height="20" fill="#888" stroke="#0a0a0a"/>
        <rect x="195" y="167" width="8" height="6" fill="#3a2818"/>
        <path d="M165 165 L160 175 L168 178 Z" fill="#c83020"/>
      </svg>
    `;
  }
  function spriteMafioso() {
    return `
      <svg viewBox="0 0 200 280" class="enemy-sprite-svg" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="100" cy="82" rx="32" ry="36" fill="#d4a584"/>
        <rect x="62" y="46" width="76" height="18" fill="#1a1410"/>
        <rect x="80" y="38" width="40" height="12" fill="#1a1410"/>
        <rect x="55" y="115" width="90" height="110" fill="#1a1410" rx="3"/>
        <path d="M85 115 L100 145 L115 115 Z" fill="#e8d8b8"/>
        <rect x="96" y="118" width="8" height="50" fill="#5a0a0a"/>
        <rect x="40" y="120" width="20" height="85" fill="#1a1410" rx="6"/>
        <rect x="140" y="120" width="20" height="85" fill="#1a1410" rx="6"/>
        <circle cx="90" cy="84" r="2.5" fill="#1a1410"/>
        <circle cx="110" cy="84" r="2.5" fill="#1a1410"/>
        <path d="M88 100 L112 100" stroke="#3a0a0a" stroke-width="2"/>
        <rect x="68" y="225" width="22" height="50" fill="#0a0a08"/>
        <rect x="110" y="225" width="22" height="50" fill="#0a0a08"/>
        <rect x="155" y="190" width="20" height="12" fill="#1a1410"/>
        <rect x="170" y="194" width="10" height="4" fill="#1a1410"/>
      </svg>
    `;
  }

  /* === PLAYER SPRITE (full body battle pose) === */
  function generatePlayerSprite(char) {
    const s = char.avatarSeed;
    const ft = (s && s.forceTraits) || {};
    const skin = s.skinTone;
    const shirt = s.shirtColor;
    const pantsColor = '#1a1a28';

    // SVG full body: cabeza arriba pequeña, torso, brazos, piernas
    return `
      <svg viewBox="0 0 200 320" class="player-sprite-svg" xmlns="http://www.w3.org/2000/svg">
        <!-- Cabeza con avatar reusando elementos clave -->
        <g transform="translate(40, 0) scale(0.4)">
          ${layerFaceMini(s, ft)}
          ${layerEarsMini(s, ft)}
          ${layerHairMini(s, ft)}
          ${layerEyesMini(s, ft)}
          ${layerNoseMini(s, ft)}
          ${layerMouthMini(s, ft)}
          ${layerEyebrowsMini(s, ft)}
          ${layerAccessoriesMini(s, ft)}
        </g>
        <!-- Cuello -->
        <rect x="86" y="125" width="28" height="20" fill="${skin}"/>
        <!-- Torso -->
        <path d="M60 145 L140 145 Q150 200 142 240 L58 240 Q50 200 60 145 Z" fill="${shirt}" stroke="#0a0a08" stroke-width="1"/>
        <!-- Brazos -->
        <rect x="36" y="148" width="22" height="80" fill="${skin}" rx="8"/>
        <rect x="142" y="148" width="22" height="80" fill="${skin}" rx="8"/>
        <!-- Manos -->
        <circle cx="47" cy="232" r="10" fill="${skin}"/>
        <circle cx="153" cy="232" r="10" fill="${skin}"/>
        <!-- Pantalón -->
        <path d="M60 240 L140 240 L138 305 L106 305 L102 250 L98 250 L94 305 L62 305 Z" fill="${pantsColor}"/>
        <!-- Zapatos -->
        <ellipse cx="80" cy="310" rx="20" ry="8" fill="#0a0a08"/>
        <ellipse cx="120" cy="310" rx="20" ry="8" fill="#0a0a08"/>
        ${ft.hunched ? '<path d="M50 145 Q40 130 60 125" fill="' + shirt + '"/>' : ''}
      </svg>
    `;
  }

  /* === Mini layers (cabeza para battle sprite, viewBox local 0-300 escalado x0.4) === */
  function layerFaceMini(s, ft) {
    const cx = 150, cy = 180;
    if (s.faceShape === 'round' || ft.bigHead || ft.childFace) {
      return `<ellipse cx="${cx}" cy="${cy}" rx="78" ry="88" fill="${s.skinTone}"/>`;
    }
    if (s.faceShape === 'oval') {
      return `<ellipse cx="${cx}" cy="${cy}" rx="68" ry="96" fill="${s.skinTone}"/>`;
    }
    if (s.faceShape === 'square') {
      return `<path d="M82 130 L218 130 Q222 200 215 252 Q200 280 150 280 Q100 280 85 252 Q78 200 82 130 Z" fill="${s.skinTone}"/>`;
    }
    if (s.faceShape === 'long') {
      return `<ellipse cx="${cx}" cy="${cy + 8}" rx="60" ry="108" fill="${s.skinTone}"/>`;
    }
    return `<ellipse cx="${cx}" cy="${cy}" rx="74" ry="88" fill="${s.skinTone}"/>`;
  }
  function layerEarsMini(s, ft) {
    if (ft.noEars) return '';
    return `<ellipse cx="78" cy="190" rx="10" ry="18" fill="${s.skinTone}"/>
            <ellipse cx="222" cy="190" rx="10" ry="18" fill="${s.skinTone}"/>`;
  }
  function layerHairMini(s, ft) {
    if (s.hairStyle === 'bald' || ft.noEyebrows) return '';
    const col = s.hairColor;
    if (s.hairStyle === 'long' || s.hairStyle === 'messy' || s.hairStyle === 'frizzy') {
      return `<path d="M75 145 Q80 70 150 70 Q220 70 225 145 Q200 100 150 95 Q100 100 75 145 Z" fill="${col}"/>`;
    }
    if (s.hairStyle === 'mohawk') {
      return `<path d="M82 130 Q90 100 150 100 Q210 100 218 130 Q200 115 150 110 Q100 115 82 130 Z" fill="${col}"/>
              <path d="M135 100 L165 100 L172 50 L150 30 L128 50 Z" fill="${col}"/>`;
    }
    if (s.hairStyle === 'curly') {
      return `<circle cx="100" cy="105" r="22" fill="${col}"/><circle cx="130" cy="92" r="20" fill="${col}"/>
              <circle cx="160" cy="90" r="22" fill="${col}"/><circle cx="190" cy="95" r="20" fill="${col}"/>
              <circle cx="210" cy="115" r="18" fill="${col}"/>`;
    }
    return `<path d="M82 130 Q88 80 150 78 Q212 80 218 130 Q200 100 150 95 Q100 100 82 130 Z" fill="${col}"/>`;
  }
  function layerEyebrowsMini(s, ft) {
    if (ft.noEyebrows) return '';
    return `<rect x="108" y="162" width="30" height="4" rx="2" fill="#2a1810"/>
            <rect x="162" y="162" width="30" height="4" rx="2" fill="#2a1810"/>`;
  }
  function layerEyesMini(s, ft) {
    if (ft.eyePatch === 'left') {
      return `<rect x="98" y="178" width="48" height="20" fill="#0a0a0a" rx="3"/>
              <ellipse cx="178" cy="188" rx="14" ry="10" fill="#f0e8d8"/>
              <circle cx="178" cy="188" r="6" fill="${s.eyeColor}"/><circle cx="178" cy="188" r="3" fill="#0a0a0a"/>`;
    }
    const milky = ft.milkyEyes || ft.milkyEye;
    const iris = milky ? '#d0d0c8' : s.eyeColor;
    return `<ellipse cx="122" cy="188" rx="14" ry="10" fill="#f0e8d8"/>
            <circle cx="122" cy="188" r="6" fill="${iris}"/><circle cx="122" cy="188" r="3" fill="#0a0a0a"/>
            <ellipse cx="178" cy="188" rx="14" ry="10" fill="#f0e8d8"/>
            <circle cx="178" cy="188" r="6" fill="${iris}"/><circle cx="178" cy="188" r="3" fill="#0a0a0a"/>`;
  }
  function layerNoseMini(s, ft) {
    if (ft.noNose) {
      return `<ellipse cx="150" cy="218" rx="12" ry="7" fill="#3a0a0a"/>`;
    }
    return `<path d="M147 205 Q142 222 148 228 Q150 230 152 228 Q158 222 153 205 Z" fill="${darken(s.skinTone, 0.92)}"/>`;
  }
  function layerMouthMini(s, ft) {
    const y = 252;
    if (s.mouthShape === 'toothless') {
      return `<ellipse cx="150" cy="${y + 4}" rx="16" ry="8" fill="#1a0606"/>`;
    }
    if (s.mouthShape === 'rotten' || ft.yellowTeeth) {
      return `<path d="M128 ${y} Q150 ${y + 10} 172 ${y}" stroke="#3a0a0a" stroke-width="2" fill="none"/>
              <rect x="140" y="${y}" width="4" height="6" fill="#5a4828"/>
              <rect x="156" y="${y}" width="4" height="6" fill="#5a4828"/>`;
    }
    let out = `<path d="M130 ${y + 2} Q150 ${y + 6} 170 ${y + 2}" stroke="#3a0a0a" stroke-width="3" fill="none"/>`;
    if (ft.tongueOut) {
      out += `<ellipse cx="150" cy="${y + 8}" rx="8" ry="6" fill="#c83545"/>`;
    }
    return out;
  }
  function layerAccessoriesMini(s, ft) {
    let out = '';
    const acc = s.accessories || [];
    if (acc.includes('glasses') || ft.thickGlasses) {
      const w = ft.thickGlasses ? 5 : 2.5;
      const r = ft.thickGlasses ? 24 : 20;
      out += `<circle cx="122" cy="188" r="${r}" stroke="#1a1410" stroke-width="${w}" fill="${ft.thickGlasses ? 'rgba(180,200,220,0.25)' : 'none'}"/>
              <circle cx="178" cy="188" r="${r}" stroke="#1a1410" stroke-width="${w}" fill="${ft.thickGlasses ? 'rgba(180,200,220,0.25)' : 'none'}"/>`;
    }
    if (acc.includes('cigarette')) {
      out += `<rect x="172" y="258" width="32" height="4" fill="#f0e8d8"/>
              <rect x="200" y="258" width="6" height="4" fill="#c83020"/>`;
    }
    if (acc.includes('beard')) {
      out += `<path d="M115 250 Q150 295 185 250 Q180 280 150 285 Q120 280 115 250 Z" fill="#1a1208" opacity="0.85"/>`;
    }
    if (acc.includes('mustache')) {
      out += `<path d="M128 240 Q150 248 172 240 Q160 245 150 244 Q140 245 128 240 Z" fill="#1a1208"/>`;
    }
    return out;
  }

  /* === MAIN RENDER === */
  function render(state) {
    let overlay = document.getElementById('combat-overlay');
    const firstRender = !overlay;

    if (firstRender) {
      overlay = document.createElement('div');
      overlay.id = 'combat-overlay';
      overlay.className = 'combat-overlay-v2';
      document.body.appendChild(overlay);
      buildFullLayout(overlay, state);
    } else {
      updateLayout(overlay, state);
    }
  }

  function buildFullLayout(overlay, state) {
    const char = state.char;
    const lugar = state.scenario?.slots?.['{LUGAR}'] || '';

    overlay.innerHTML = `
      <div class="battle-stage">
        <div class="battle-bg">${generateBackground(lugar)}</div>

        <div class="battle-enemies" id="battle-enemies">
          ${state.enemies.map((e, i) => enemySlotHTML(e, i, true)).join('')}
        </div>

        <div class="battle-player initial-enter">
          <div class="player-sprite-wrap" id="player-sprite-wrap">
            ${generatePlayerSprite(char)}
          </div>
          <div class="player-info-card" id="player-info-card">
            ${playerInfoHTML(char)}
          </div>
        </div>

        <div class="battle-effects" id="battle-effects"></div>
      </div>

      <div class="battle-bottom">
        <div class="battle-log-v2" id="battle-log-v2">
          ${logHTML(state)}
        </div>
        <div class="battle-menu" id="battle-menu">
          ${mainMenuHTML()}
        </div>
      </div>
    `;

    wireMainMenu(overlay, state);

    // Quitar clase de animación inicial después de que termine para no replay
    setTimeout(() => {
      const ee = document.getElementById('battle-enemies');
      const bp = overlay.querySelector('.battle-player');
      if (ee) ee.classList.remove('initial-enter');
      if (bp) bp.classList.remove('initial-enter');
    }, 900);
    const ee = document.getElementById('battle-enemies');
    if (ee) ee.classList.add('initial-enter');
  }

  function updateLayout(overlay, state) {
    const char = state.char;

    // Update enemies (HP bars + dead state) sin remountar
    state.enemies.forEach(e => {
      const slot = overlay.querySelector(`[data-enemy-id="${e.id}"]`);
      if (!slot) return;
      slot.classList.toggle('enemy-dead', !e.alive);
      const fill = slot.querySelector('.ei-hp-fill');
      if (fill) fill.style.width = Math.max(0, e.hp / e.maxHp * 100) + '%';
      const text = slot.querySelector('.ei-hp-text');
      if (text) text.textContent = `${Math.max(0, e.hp)} / ${e.maxHp}`;
      const spriteWrap = slot.querySelector('.enemy-sprite-wrap');
      if (spriteWrap) {
        spriteWrap.classList.toggle('sprite-dead', !e.alive);
        // Add X if dead and not yet
        if (!e.alive && !spriteWrap.querySelector('.dead-x')) {
          const x = document.createElement('div');
          x.className = 'dead-x';
          x.textContent = '✗';
          spriteWrap.appendChild(x);
        }
      }
    });

    // Update player info card
    const pic = document.getElementById('player-info-card');
    if (pic) pic.innerHTML = playerInfoHTML(char);

    // Update log
    const log = document.getElementById('battle-log-v2');
    if (log) log.innerHTML = logHTML(state);

    // Rebuild menu (back to main)
    const menu = document.getElementById('battle-menu');
    if (menu) {
      menu.innerHTML = mainMenuHTML();
      wireMainMenu(overlay, state);
    }
  }

  function enemySlotHTML(e, i, withEnter) {
    return `
      <div class="enemy-slot ${e.alive ? '' : 'enemy-dead'}" data-enemy-id="${e.id}" style="--enemy-idx: ${i}">
        <div class="enemy-info-card">
          <div class="ei-name">${escapeHtml(e.name)}</div>
          <div class="ei-hp-row">
            <span class="ei-hp-label">HP</span>
            <div class="ei-hp-bar"><div class="ei-hp-fill" style="width: ${Math.max(0, e.hp / e.maxHp * 100)}%"></div></div>
          </div>
          <div class="ei-hp-text">${Math.max(0, e.hp)} / ${e.maxHp}</div>
        </div>
        <div class="enemy-sprite-wrap ${e.alive ? '' : 'sprite-dead'}">
          ${generateEnemySprite(e)}
          ${e.alive ? '' : '<div class="dead-x">✗</div>'}
        </div>
      </div>
    `;
  }

  function playerInfoHTML(char) {
    return `
      <div class="pi-name">${escapeHtml(char.name)}</div>
      <div class="pi-hp-row">
        <span class="pi-hp-label">❤</span>
        <div class="pi-hp-bar"><div class="pi-hp-fill" style="width: ${Math.max(0, char.stats.health)}%"></div></div>
        <span class="pi-hp-text">${Math.max(0, char.stats.health)}/100</span>
      </div>
      <div class="pi-hp-row">
        <span class="pi-hp-label">🧠</span>
        <div class="pi-hp-bar"><div class="pi-sanity-fill" style="width: ${Math.max(0, char.stats.sanity)}%"></div></div>
        <span class="pi-hp-text">${Math.max(0, char.stats.sanity)}/100</span>
      </div>
    `;
  }

  function logHTML(state) {
    if (state.log.length === 0) {
      return `<div class="log-v2-line">▸ ¿Qué hacés, ${escapeHtml(state.char.name.split(' ')[0])}?</div>`;
    }
    return state.log.slice(-3).map(l =>
      `<div class="log-v2-line log-${l.side}">▸ ${escapeHtml(l.text)}</div>`
    ).join('');
  }

  function mainMenuHTML() {
    return `
      <button class="bm-btn bm-fight">⚔ LUCHA</button>
      <button class="bm-btn bm-item">🎒 MOCHILA</button>
      <button class="bm-btn bm-defend">🛡 DEFENDER</button>
      <button class="bm-btn bm-flee">🏃 HUIDA</button>
    `;
  }

  function wireMainMenu(overlay, state) {
    const f = overlay.querySelector('.bm-fight');
    const d = overlay.querySelector('.bm-defend');
    const fl = overlay.querySelector('.bm-flee');
    const it = overlay.querySelector('.bm-item');
    if (f) f.addEventListener('click', () => showTargetSelect(state));
    if (d) d.addEventListener('click', () => state.actions.defend());
    if (fl) fl.addEventListener('click', () => state.actions.flee());
    if (it) it.addEventListener('click', () => state.actions.openItem());
  }

  function showTargetSelect(state) {
    const overlay = document.getElementById('combat-overlay');
    const menu = overlay.querySelector('.battle-menu');
    const alive = state.enemies.filter(e => e.alive);
    if (alive.length === 1) {
      // Auto target
      state.actions.attack(alive[0].id);
      return;
    }
    menu.innerHTML = alive.map(e => `
      <button class="bm-btn bm-target" data-target="${e.id}">⚔ ${escapeHtml(e.name)}</button>
    `).join('') + `<button class="bm-btn bm-back">← Volver</button>`;
    menu.querySelectorAll('.bm-target').forEach(b => {
      b.addEventListener('click', () => state.actions.attack(b.dataset.target));
    });
    menu.querySelector('.bm-back').addEventListener('click', () => render(state));
  }

  /* === EFFECTS === */

  function relRect(el) {
    const stage = document.querySelector('.battle-stage');
    if (!el || !stage) return { left: 0, top: 0, width: 0, height: 0 };
    const e = el.getBoundingClientRect();
    const s = stage.getBoundingClientRect();
    return {
      left: e.left - s.left,
      top: e.top - s.top,
      width: e.width,
      height: e.height
    };
  }

  function playAttackEffect(targetId, isCrit = false) {
    const target = document.querySelector(`[data-enemy-id="${targetId}"]`);
    if (!target) return;
    const sprite = target.querySelector('.enemy-sprite-wrap');
    if (sprite) {
      sprite.classList.add('hit-flash');
      setTimeout(() => sprite.classList.remove('hit-flash'), 400);
    }
    const fx = document.getElementById('battle-effects');
    if (fx) {
      const r = relRect(sprite || target);
      const slash = document.createElement('div');
      slash.className = 'slash-fx';
      slash.style.left = (r.left + r.width / 2 - 80) + 'px';
      slash.style.top = (r.top + r.height / 2 - 110) + 'px';
      slash.innerHTML = `<svg viewBox="0 0 160 220"><path d="M20 20 L140 200 M40 10 L150 180" stroke="${isCrit ? '#fff' : '#c84030'}" stroke-width="${isCrit ? 8 : 5}" fill="none"/></svg>`;
      fx.appendChild(slash);
      setTimeout(() => slash.remove(), 500);
    }
    const stage = document.querySelector('.battle-stage');
    if (stage) {
      stage.classList.add('shake-stage');
      setTimeout(() => stage.classList.remove('shake-stage'), 300);
    }
  }

  function playPlayerHitEffect() {
    const wrap = document.querySelector('.player-sprite-wrap');
    if (wrap) {
      wrap.classList.add('hit-flash');
      setTimeout(() => wrap.classList.remove('hit-flash'), 400);
    }
    const stage = document.querySelector('.battle-stage');
    if (stage) {
      stage.classList.add('shake-stage');
      stage.classList.add('red-flash');
      setTimeout(() => {
        stage.classList.remove('shake-stage');
        stage.classList.remove('red-flash');
      }, 300);
    }
  }

  function playDefendEffect() {
    const wrap = document.querySelector('.player-sprite-wrap');
    if (!wrap) return;
    wrap.classList.add('defend-fx');
    setTimeout(() => wrap.classList.remove('defend-fx'), 800);

    const fx = document.getElementById('battle-effects');
    if (fx) {
      const r = relRect(wrap);
      const shield = document.createElement('div');
      shield.className = 'shield-fx';
      shield.style.left = r.left + 'px';
      shield.style.top = r.top + 'px';
      shield.style.width = r.width + 'px';
      shield.style.height = r.height + 'px';
      shield.innerHTML = `<svg viewBox="0 0 200 280" preserveAspectRatio="none">
        <path d="M100 30 L160 60 Q160 180 100 250 Q40 180 40 60 Z" fill="rgba(100,200,255,0.25)" stroke="#80c8f8" stroke-width="3"/>
      </svg>`;
      fx.appendChild(shield);
      setTimeout(() => shield.remove(), 800);
    }
  }

  function playItemEffect() {
    const wrap = document.querySelector('.player-sprite-wrap');
    if (!wrap) return;
    wrap.classList.add('item-fx');
    setTimeout(() => wrap.classList.remove('item-fx'), 700);

    const fx = document.getElementById('battle-effects');
    if (fx) {
      const r = relRect(wrap);
      for (let i = 0; i < 8; i++) {
        setTimeout(() => {
          const sp = document.createElement('div');
          sp.className = 'sparkle-fx';
          sp.style.left = (r.left + Math.random() * r.width) + 'px';
          sp.style.top = (r.top + Math.random() * r.height) + 'px';
          sp.textContent = pick(['✨', '⭐', '✦', '✺']);
          fx.appendChild(sp);
          setTimeout(() => sp.remove(), 700);
        }, i * 50);
      }
    }
  }

  function playFleeEffect() {
    const wrap = document.querySelector('.player-sprite-wrap');
    if (!wrap) return;
    wrap.classList.add('flee-fx');
    setTimeout(() => wrap.classList.remove('flee-fx'), 700);

    const fx = document.getElementById('battle-effects');
    if (fx) {
      const r = relRect(wrap);
      const baseLeft = r.left;
      const baseTop = r.top + r.height - 60;
      for (let i = 0; i < 6; i++) {
        setTimeout(() => {
          const d = document.createElement('div');
          d.className = 'dust-fx';
          d.style.left = (baseLeft + i * 20) + 'px';
          d.style.top = baseTop + 'px';
          fx.appendChild(d);
          setTimeout(() => d.remove(), 500);
        }, i * 40);
      }
    }
  }

  function playDamageNumber(targetSelector, amount, isCrit) {
    const target = document.querySelector(targetSelector);
    if (!target) return;
    const fx = document.getElementById('battle-effects');
    if (!fx) return;
    const r = relRect(target);
    const num = document.createElement('div');
    num.className = 'damage-number' + (isCrit ? ' crit' : '');
    num.textContent = (amount > 0 ? '-' : '+') + Math.abs(amount) + (isCrit ? '!' : '');
    num.style.left = (r.left + r.width / 2) + 'px';
    num.style.top = (r.top + 20) + 'px';
    fx.appendChild(num);
    setTimeout(() => num.remove(), 1200);
  }

  function playMissEffect(targetId) {
    const target = document.querySelector(`[data-enemy-id="${targetId}"]`);
    if (!target) return;
    const fx = document.getElementById('battle-effects');
    if (!fx) return;
    const sprite = target.querySelector('.enemy-sprite-wrap') || target;
    const r = relRect(sprite);
    const miss = document.createElement('div');
    miss.className = 'miss-fx';
    miss.textContent = 'FALLÓ';
    miss.style.left = (r.left + r.width / 2) + 'px';
    miss.style.top = (r.top + 30) + 'px';
    fx.appendChild(miss);
    setTimeout(() => miss.remove(), 900);
  }

  function closeUI() {
    const overlay = document.getElementById('combat-overlay');
    if (overlay) {
      overlay.classList.add('battle-closing');
      setTimeout(() => overlay.remove(), 400);
    }
  }

  function escapeHtml(s) {
    return String(s ?? '').replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[c]);
  }

  return {
    playIntro, render,
    playAttackEffect, playPlayerHitEffect,
    playDefendEffect, playItemEffect, playFleeEffect,
    playDamageNumber, playMissEffect,
    closeUI, generateBackground
  };
})();
