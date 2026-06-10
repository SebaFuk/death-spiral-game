/* === AVATAR SVG BUILDER ===
 * Estilo cel-shaded (tipo carta de tarot): formas planas + capas de sombra/luz,
 * rim light, ojos con brillo, marco de carta y viñeta.
 * Capas: defs → bg → cuello/hombros → cara → [sombreado+piel CLIP] → orejas →
 *        pelo → cejas → ojos → nariz → boca → accesorios → traumas → viñeta → marco → grano
 * NOTA: cada avatar usa un uid único en sus IDs SVG porque puede haber
 *       varios avatares en la misma página (Hall of Shame, combate, etc.). */

function renderAvatar(char, container) {
  const s = char.avatarSeed;
  const traumas = char.traumas || [];
  const ft = s.forceTraits || {};
  const uid = 'a' + Math.random().toString(36).slice(2, 8);

  const faceGeom = faceSilhouette(s, ft);
  const m = faceMetrics(s, ft);

  const svg = `
<svg viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg">
  ${layerDefs(s, ft, uid, faceGeom)}
  ${layerBackground(s, uid)}
  ${layerOxygenTube(ft)}
  ${layerNeck(s, ft)}
  ${layerEars(s, traumas, ft, m)}
  <g fill="${s.skinTone}">${faceGeom}</g>
  <g clip-path="url(#faceClip_${uid})">
    ${layerFaceShading(s, ft)}
    ${layerSkinTint(s)}
    ${layerRimLight(s)}
    ${layerVitiligo(s, ft)}
    ${layerBurns(ft)}
    ${layerSkinAfflictions(ft)}
    ${layerWrinkles(ft)}
  </g>
  ${layerHair(s, traumas, ft, m)}
  ${layerEyebrows(s, ft)}
  ${layerEyes(s, traumas, ft, uid)}
  ${layerNose(s, traumas, ft)}
  ${layerMouth(s, traumas, ft)}
  ${layerAccessories(s, traumas, ft, m)}
  ${layerTraumaMarks(traumas)}
  ${layerVignette(uid)}
  ${layerCardFrame()}
  ${layerGrain(uid)}
</svg>`;

  container.innerHTML = svg;
}

/* === DEFS (gradientes, clip de cara, glow de ojos, grano) === */
function layerDefs(s, ft, uid, faceGeom) {
  const hue = s.bgHue;
  return `
  <defs>
    <linearGradient id="bgGrad_${uid}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="hsl(${hue}, 16%, 17%)"/>
      <stop offset="55%" stop-color="hsl(${hue}, 14%, 12%)"/>
      <stop offset="100%" stop-color="hsl(${(hue + 25) % 360}, 18%, 8%)"/>
    </linearGradient>
    <radialGradient id="vigGrad_${uid}" cx="50%" cy="42%" r="62%">
      <stop offset="0%" stop-color="rgba(0,0,0,0)"/>
      <stop offset="68%" stop-color="rgba(0,0,0,0)"/>
      <stop offset="100%" stop-color="rgba(0,0,0,0.72)"/>
    </radialGradient>
    <clipPath id="faceClip_${uid}">${faceGeom}</clipPath>
    <filter id="eyeGlow_${uid}" x="-60%" y="-60%" width="220%" height="220%">
      <feGaussianBlur stdDeviation="2.2" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <pattern id="noise_${uid}" x="0" y="0" width="4" height="4" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r="0.3" fill="#000"/>
      <circle cx="3" cy="3" r="0.3" fill="#fff"/>
    </pattern>
  </defs>`;
}

function layerBackground(s, uid) {
  return `<rect width="300" height="400" fill="url(#bgGrad_${uid})"/>`;
}

function layerNeck(s, ft = {}) {
  let extra = '';
  if (ft.doubleChin) {
    extra += `<ellipse cx="150" cy="278" rx="56" ry="20" fill="${s.skinTone}"/>`;
  }
  const shirt = s.shirtColor;
  return `
    <rect x="130" y="258" width="40" height="48" fill="${s.skinTone}"/>
    <ellipse cx="150" cy="262" rx="22" ry="10" fill="${darken(s.skinTone, 0.82)}" opacity="0.5"/>
    ${extra}
    <path d="M55 400 Q56 318 108 302 Q150 292 192 302 Q244 318 245 400 Z" fill="${shirt}"/>
    <path d="M55 400 Q56 318 108 302 Q130 296 150 296 L150 400 Z" fill="${lighten(shirt, 0.12)}" opacity="0.5"/>
    <path d="M150 296 Q170 296 192 302 Q244 318 245 400 L150 400 Z" fill="${darken(shirt, 0.7)}" opacity="0.5"/>
    <path d="M118 300 Q150 322 182 300 L176 312 Q150 330 124 312 Z" fill="${darken(shirt, 0.55)}" opacity="0.6"/>
  `;
}

function layerOxygenTube(ft = {}) {
  if (!ft.oxygenTube) return '';
  return `
    <line x1="135" y1="220" x2="120" y2="280" stroke="#a8a8a8" stroke-width="3"/>
    <line x1="165" y1="220" x2="180" y2="280" stroke="#a8a8a8" stroke-width="3"/>
    <ellipse cx="135" cy="220" rx="3" ry="3" fill="#666"/>
    <ellipse cx="165" cy="220" rx="3" ry="3" fill="#666"/>
  `;
}

/* Silueta de la cara — se usa para el relleno Y para el clip-path del sombreado. */
function faceSilhouette(s, ft = {}) {
  const cx = 150, cy = 180;
  let scale = 1;
  if (ft.bigHead || ft.hydroHead) scale = 1.15;
  if (ft.childFace) scale = 0.9;

  switch (s.faceShape) {
    case 'round':
      return `<ellipse cx="${cx}" cy="${cy}" rx="${78 * scale}" ry="${88 * scale}"/>`;
    case 'oval':
      return `<ellipse cx="${cx}" cy="${cy}" rx="${68 * scale}" ry="${96 * scale}"/>`;
    case 'square': {
      let p = `<path d="M82 130 L218 130 Q222 200 215 252 Q200 280 150 280 Q100 280 85 252 Q78 200 82 130 Z"/>`;
      if (ft.bigJaw) p += `<path d="M88 240 Q150 295 212 240 Q210 270 150 285 Q90 270 88 240 Z"/>`;
      return p;
    }
    case 'long':
      return `<ellipse cx="${cx}" cy="${cy + 8}" rx="${ft.gauntFace ? 52 : 60}" ry="${ft.gauntFace ? 114 : 108}"/>`;
    case 'triangle':
      return `<path d="M80 110 L220 110 Q210 220 150 280 Q90 220 80 110 Z"/>`;
  }
  return `<ellipse cx="${cx}" cy="${cy}" rx="74" ry="90"/>`;
}

/* Métricas de la cara por forma — para anclar orejas, pelo y accesorios.
 * halfW = medio ancho de la cara a la altura de las orejas (y≈190).
 * crownTop = y del tope del cráneo (donde apoya el pelo). */
function faceMetrics(s, ft = {}) {
  let scale = 1;
  if (ft.bigHead || ft.hydroHead) scale = 1.15;
  if (ft.childFace) scale = 0.9;

  const T = {
    round:    { halfW: 78, crownW: 70, crownTop: 92 },
    oval:     { halfW: 68, crownW: 62, crownTop: 84 },
    square:   { halfW: 68, crownW: 68, crownTop: 130 },
    long:     { halfW: 60, crownW: 56, crownTop: 80 },
    triangle: { halfW: 70, crownW: 70, crownTop: 110 }
  };
  let m = T[s.faceShape] || T.oval;
  m = { ...m };
  if (s.faceShape === 'long' && ft.gauntFace) { m.halfW = 52; m.crownW = 50; }

  m.halfW *= scale;
  m.crownW *= scale;
  // crownTop sube/baja respecto al centro 180 según escala
  m.crownTop = 180 - (180 - m.crownTop) * scale;
  m.cx = 150;
  m.earY = 190;
  return m;
}

/* Cel-shading: formas planas de sombra + luz que dan volumen a la cara. */
function layerFaceShading(s, ft = {}) {
  const shadow = darken(s.skinTone, 0.80);
  const deep = darken(s.skinTone, 0.66);
  const light = lighten(s.skinTone, 0.18);
  let out = '';
  // Núcleo de sombra lado derecho (luz viene de izquierda)
  out += `<path d="M150 98 Q210 110 214 180 Q210 252 150 282 Q186 250 189 180 Q186 110 150 98 Z" fill="${shadow}" opacity="0.42"/>`;
  // Sombra del mentón / mandíbula
  out += `<path d="M104 248 Q150 286 196 248 Q170 274 150 276 Q130 274 104 248 Z" fill="${shadow}" opacity="0.4"/>`;
  // Sienes
  out += `<ellipse cx="91" cy="148" rx="17" ry="40" fill="${shadow}" opacity="0.28"/>`;
  out += `<ellipse cx="209" cy="148" rx="18" ry="42" fill="${shadow}" opacity="0.38"/>`;
  // Hueco de mejilla (derecha, más marcado)
  out += `<path d="M178 204 Q192 220 184 244 Q173 232 171 210 Z" fill="${deep}" opacity="0.22"/>`;
  // Sombra del lateral de la nariz
  out += `<path d="M156 196 Q167 220 160 234 Q155 226 153 206 Z" fill="${shadow}" opacity="0.3"/>`;
  // Luz en frente y pómulo izquierdo
  out += `<ellipse cx="124" cy="148" rx="28" ry="34" fill="${light}" opacity="0.22"/>`;
  out += `<ellipse cx="119" cy="204" rx="20" ry="23" fill="${light}" opacity="0.2"/>`;
  // Mejillas hundidas (anoréxico/gaunt)
  if (ft.gauntFace) {
    out += `<path d="M104 198 Q99 222 112 246 Q123 232 116 204 Z" fill="${deep}" opacity="0.5"/>`;
    out += `<path d="M196 198 Q201 222 188 246 Q177 232 184 204 Z" fill="${deep}" opacity="0.55"/>`;
  }
  return out;
}

/* Matiz cálido sutil en mejillas/nariz (rompe el plano sin parecer maquillaje). */
function layerSkinTint(s) {
  return `
    <ellipse cx="118" cy="212" rx="15" ry="9" fill="rgba(180,96,76,0.06)"/>
    <ellipse cx="182" cy="212" rx="15" ry="9" fill="rgba(180,96,76,0.05)"/>
    <ellipse cx="150" cy="224" rx="8" ry="6" fill="rgba(184,100,78,0.07)"/>
  `;
}

/* Rim light: filo de luz en el borde izquierdo de la cara. */
function layerRimLight(s) {
  const rim = lighten(s.skinTone, 0.5);
  return `
    <path d="M84 128 Q74 182 92 252 Q85 200 96 150 Q90 136 84 128 Z" fill="${rim}" opacity="0.5"/>
    <path d="M100 102 Q150 90 196 104 Q150 100 104 116 Z" fill="${rim}" opacity="0.3"/>
  `;
}

function layerVitiligo(s, ft = {}) {
  if (!ft.vitiligo) return '';
  let spots = '';
  for (let i = 0; i < 8; i++) {
    const x = randomBetween(95, 205);
    const y = randomBetween(150, 250);
    const r = randomBetween(8, 22);
    spots += `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.7}" fill="#f0e5cf" opacity="0.85"/>`;
  }
  return spots;
}

function layerBurns(ft = {}) {
  if (!ft.burnedFace) return '';
  return `
    <path d="M85 140 Q150 130 215 140 Q210 200 215 260 Q150 290 85 260 Q90 200 85 140 Z" fill="#3a1408" opacity="0.7"/>
    <path d="M100 160 Q130 145 165 155 Q175 175 160 195" fill="#5a2818" opacity="0.6"/>
    <path d="M180 180 Q200 200 195 230 Q175 235 170 215" fill="#5a2818" opacity="0.6"/>
    <ellipse cx="135" cy="225" rx="18" ry="8" fill="#1a0808" opacity="0.5"/>
  `;
}

function layerSkinAfflictions(ft = {}) {
  let out = '';
  if (ft.acne) {
    for (let i = 0; i < 12; i++) {
      const x = randomBetween(100, 200);
      const y = randomBetween(170, 250);
      out += `<circle cx="${x}" cy="${y}" r="${randomBetween(2, 4)}" fill="#c83020" opacity="0.85"/>`;
      out += `<circle cx="${x}" cy="${y}" r="1" fill="#f0e0a0" opacity="0.7"/>`;
    }
  }
  if (ft.warts) {
    for (let i = 0; i < 5; i++) {
      const x = randomBetween(105, 195);
      const y = randomBetween(180, 250);
      out += `<ellipse cx="${x}" cy="${y}" rx="${randomBetween(5, 9)}" ry="${randomBetween(4, 7)}" fill="#4a3018"/>`;
      out += `<ellipse cx="${x - 1}" cy="${y - 1}" rx="2" ry="2" fill="#2a1810"/>`;
    }
  }
  if (ft.leprosy) {
    out += `<ellipse cx="195" cy="190" rx="14" ry="8" fill="#2a1408" opacity="0.7"/>`;
    out += `<ellipse cx="115" cy="200" rx="12" ry="8" fill="#2a1408" opacity="0.7"/>`;
    out += `<ellipse cx="155" cy="240" rx="10" ry="6" fill="#2a1408" opacity="0.6"/>`;
  }
  if (ft.eczema) {
    for (let i = 0; i < 6; i++) {
      const x = randomBetween(95, 205);
      const y = randomBetween(170, 260);
      out += `<ellipse cx="${x}" cy="${y}" rx="${randomBetween(8, 13)}" ry="${randomBetween(5, 8)}" fill="#b05848" opacity="0.2"/>`;
    }
  }
  if (ft.ironScar) {
    out += `<rect x="115" y="200" width="50" height="22" fill="#8b1a1a" opacity="0.7" transform="rotate(15 140 211)"/>`;
    out += `<rect x="117" y="202" width="46" height="18" fill="#5a0a0a" opacity="0.5" transform="rotate(15 140 211)"/>`;
  }
  return out;
}

function layerWrinkles(ft = {}) {
  if (!ft.wrinkles && !ft.midWrinkles) return '';
  let out = '';
  const intensity = ft.wrinkles ? 1 : 0.5;
  out += `<path d="M105 175 Q120 173 135 175" stroke="#3a2818" stroke-width="${intensity}" fill="none" opacity="0.6"/>`;
  out += `<path d="M165 175 Q180 173 195 175" stroke="#3a2818" stroke-width="${intensity}" fill="none" opacity="0.6"/>`;
  out += `<path d="M135 230 Q150 232 165 230" stroke="#3a2818" stroke-width="${intensity}" fill="none" opacity="0.5"/>`;
  if (ft.wrinkles) {
    out += `<path d="M110 220 Q120 230 110 240" stroke="#3a2818" stroke-width="1" fill="none" opacity="0.4"/>`;
    out += `<path d="M190 220 Q180 230 190 240" stroke="#3a2818" stroke-width="1" fill="none" opacity="0.4"/>`;
    out += `<path d="M125 155 Q150 152 175 155" stroke="#3a2818" stroke-width="1" fill="none" opacity="0.5"/>`;
    out += `<path d="M120 150 Q150 147 180 150" stroke="#3a2818" stroke-width="1" fill="none" opacity="0.4"/>`;
  }
  return out;
}

function layerEars(s, traumas, ft = {}, m = null) {
  m = m || faceMetrics(s, ft);
  // Pegadas al borde de la cara (apenas sobresalen)
  const lx = m.cx - m.halfW + 2;
  const rx = m.cx + m.halfW - 2;
  const y = m.earY;
  if (ft.noEars) {
    return `
      <path d="M${lx - 6} ${y - 12} L${lx + 4} ${y - 8} L${lx + 2} ${y + 10} L${lx - 8} ${y + 5} Z" fill="${darken(s.skinTone, 0.55)}" stroke="#8b1a1a" stroke-width="1.5"/>
      <path d="M${rx + 6} ${y - 12} L${rx - 4} ${y - 8} L${rx - 2} ${y + 10} L${rx + 8} ${y + 5} Z" fill="${darken(s.skinTone, 0.55)}" stroke="#8b1a1a" stroke-width="1.5"/>
    `;
  }
  const lostEar = traumas.find(t => t.type === 'lost_ear');
  const left = lostEar && lostEar.side === 'left'
    ? `<path d="M${lx - 8} ${y - 12} L${lx + 2} ${y - 10} L${lx} ${y + 10} L${lx - 10} ${y + 5} Z" fill="${darken(s.skinTone, 0.6)}" stroke="#8b1a1a" stroke-width="1.5"/>`
    : `<ellipse cx="${lx}" cy="${y}" rx="9" ry="16" fill="${s.skinTone}"/><ellipse cx="${lx + 1}" cy="${y}" rx="4" ry="9" fill="${darken(s.skinTone, 0.72)}"/>`;
  const right = lostEar && lostEar.side === 'right'
    ? `<path d="M${rx + 8} ${y - 12} L${rx - 2} ${y - 10} L${rx} ${y + 10} L${rx + 10} ${y + 5} Z" fill="${darken(s.skinTone, 0.6)}" stroke="#8b1a1a" stroke-width="1.5"/>`
    : `<ellipse cx="${rx}" cy="${y}" rx="9" ry="16" fill="${s.skinTone}"/><ellipse cx="${rx - 1}" cy="${y}" rx="4" ry="9" fill="${darken(s.skinTone, 0.72)}"/>`;
  return left + right;
}

function layerHair(s, traumas, ft = {}, m = null) {
  m = m || faceMetrics(s, ft);
  const lostHair = traumas.some(t => t.type === 'lost_hair');
  let style = s.hairStyle;
  if (lostHair) style = 'bald-spots';

  const col = s.hairColor;
  const hi = lighten(col, 0.22);
  const sh = darken(col, 0.65);
  // Los paths de pelo se diseñaron para halfW≈68. En caras más angostas el pelo
  // sobresalía en las sienes ("alas"); escalamos el ancho al de la cara real.
  // El cráneo de una cara angosta (oval/long) es más alto → subimos un poco el pelo.
  const sx = m.halfW / 68;
  const dy = Math.min(0, m.crownTop - 92);   // sólo sube si el cráneo está por encima de 92
  const inner = hairPaths(style, col, hi, sh);
  if (!inner) return '';
  return `<g transform="translate(${(150 * (1 - sx)).toFixed(2)}, ${dy.toFixed(1)}) scale(${sx.toFixed(3)}, 1)">${inner}</g>`;
}

function hairPaths(style, col, hi, sh) {
  switch (style) {
    case 'bald':
      return '';
    case 'bald-spots':
      return `
        <ellipse cx="120" cy="110" rx="14" ry="10" fill="${col}" opacity="0.6"/>
        <ellipse cx="180" cy="115" rx="10" ry="8" fill="${col}" opacity="0.5"/>
        <ellipse cx="150" cy="105" rx="8" ry="5" fill="${col}" opacity="0.5"/>
      `;
    case 'short':
      return `<path d="M82 130 Q88 80 150 78 Q212 80 218 130 Q200 100 150 95 Q100 100 82 130 Z" fill="${col}"/>
              <path d="M90 120 Q110 92 150 90 Q140 96 110 112 Z" fill="${hi}" opacity="0.5"/>`;
    case 'long':
      return `<path d="M75 145 Q80 70 150 70 Q220 70 225 145 Q230 220 215 260 L210 220 Q205 130 150 125 Q95 130 90 220 L85 260 Q70 220 75 145 Z" fill="${col}"/>
              <path d="M88 150 Q92 88 150 84 Q120 96 100 150 Q96 200 92 230 Z" fill="${hi}" opacity="0.4"/>`;
    case 'mohawk':
      return `
        <path d="M82 130 Q90 100 150 100 Q210 100 218 130 Q200 115 150 110 Q100 115 82 130 Z" fill="${sh}"/>
        <path d="M135 100 L165 100 L172 50 L150 30 L128 50 Z" fill="${col}"/>
        <path d="M138 98 L150 98 L156 52 L148 36 Z" fill="${hi}" opacity="0.5"/>
      `;
    case 'messy':
      return `<path d="M80 135 Q70 90 100 85 Q90 70 120 75 Q130 65 150 70 Q170 65 180 75 Q210 70 200 85 Q230 90 220 135 Q200 100 150 95 Q100 100 80 135 Z" fill="${col}"/>
              <path d="M92 120 Q100 80 130 76 Q112 92 104 124 Z" fill="${hi}" opacity="0.4"/>`;
    case 'slick':
      return `<path d="M82 130 Q88 75 150 72 Q212 75 218 130 Q215 95 175 92 Q150 95 125 100 Q85 105 82 130 Z" fill="${col}"/>
              <path d="M95 110 Q120 86 160 88 Q130 96 102 116 Z" fill="${hi}" opacity="0.45"/>`;
    case 'curly':
      return `
        <circle cx="100" cy="105" r="22" fill="${col}"/>
        <circle cx="130" cy="92" r="20" fill="${col}"/>
        <circle cx="160" cy="90" r="22" fill="${col}"/>
        <circle cx="190" cy="95" r="20" fill="${col}"/>
        <circle cx="210" cy="115" r="18" fill="${col}"/>
        <circle cx="124" cy="86" r="7" fill="${hi}" opacity="0.45"/>
        <circle cx="156" cy="84" r="7" fill="${hi}" opacity="0.45"/>
      `;
    case 'topknot':
      return `
        <path d="M85 135 Q90 105 150 102 Q210 105 215 135 Q200 115 150 112 Q100 115 85 135 Z" fill="${col}"/>
        <ellipse cx="150" cy="80" rx="22" ry="18" fill="${col}"/>
        <ellipse cx="144" cy="74" rx="8" ry="6" fill="${hi}" opacity="0.5"/>
      `;
    case 'crewcut':
      return `<path d="M85 125 Q90 95 150 92 Q210 95 215 125 Q200 105 150 102 Q100 105 85 125 Z" fill="${col}"/>`;
    case 'frizzy':
      return `<path d="M75 140 Q60 80 90 80 Q80 60 110 70 Q120 50 140 65 Q160 50 175 70 Q195 55 210 75 Q240 75 225 140 Q200 105 150 100 Q100 105 75 140 Z" fill="${col}"/>`;
    case 'comb-over':
      return `<path d="M85 130 Q90 110 150 108 Q200 105 215 130 Q230 100 150 100 Q90 105 85 130 Z" fill="${col}"/>`;
  }
  return '';
}

function layerEyebrows(s, ft = {}) {
  if (ft.noEyebrows) return '';
  const style = s.eyebrowStyle;
  const asym = s.asymmetry;
  const lyOffset = asym ? -4 : 0;
  const lAngle = asym ? -8 : 0;
  let leftBrow, rightBrow;

  switch (style) {
    case 'thick':
      leftBrow = `<rect x="105" y="${160 + lyOffset}" width="35" height="7" fill="#1a1410" transform="rotate(${lAngle} 122 ${163 + lyOffset})"/>`;
      rightBrow = `<rect x="160" y="160" width="35" height="7" fill="#1a1410"/>`;
      break;
    case 'thin':
      leftBrow = `<path d="M105 ${163 + lyOffset} Q122 ${158 + lyOffset} 140 ${163 + lyOffset}" stroke="#1a1410" stroke-width="2" fill="none"/>`;
      rightBrow = `<path d="M160 163 Q177 158 195 163" stroke="#1a1410" stroke-width="2" fill="none"/>`;
      break;
    case 'arched':
      leftBrow = `<path d="M105 ${168 + lyOffset} Q122 ${152 + lyOffset} 140 ${168 + lyOffset}" stroke="#1a1410" stroke-width="4" fill="none"/>`;
      rightBrow = `<path d="M160 168 Q177 152 195 168" stroke="#1a1410" stroke-width="4" fill="none"/>`;
      break;
    case 'angry':
      leftBrow = `<path d="M105 ${172 + lyOffset} L140 ${158 + lyOffset}" stroke="#1a1410" stroke-width="5"/>`;
      rightBrow = `<path d="M160 158 L195 172" stroke="#1a1410" stroke-width="5"/>`;
      break;
    case 'sad':
      leftBrow = `<path d="M105 ${158 + lyOffset} L140 ${170 + lyOffset}" stroke="#1a1410" stroke-width="4"/>`;
      rightBrow = `<path d="M160 170 L195 158" stroke="#1a1410" stroke-width="4"/>`;
      break;
    case 'asymmetric':
      leftBrow = `<path d="M105 158 L140 172" stroke="#1a1410" stroke-width="4"/>`;
      rightBrow = `<rect x="160" y="160" width="35" height="6" fill="#1a1410"/>`;
      break;
    default:
      leftBrow = `<rect x="108" y="${162 + lyOffset}" width="30" height="4" rx="2" fill="#2a1810"/>`;
      rightBrow = `<rect x="162" y="162" width="30" height="4" rx="2" fill="#2a1810"/>`;
  }
  // Bajar la banda de cejas para que queden cerca de los ojos
  return `<g transform="translate(0,8)">${leftBrow}${rightBrow}</g>`;
}

function layerEyes(s, traumas, ft = {}, uid = '') {
  const lostEye = traumas.find(t => t.type === 'lost_eye');
  const shape = s.eyeShape;
  const col = s.eyeColor;

  function singleEye(cx, cy, side) {
    if (lostEye && lostEye.side === side) return '';
    if (ft.eyePatch === side) return '';
    // Ojos almendrados (más chicos y anchos que altos = natural, no bug-eyed)
    let w = 13, h = 8;
    if (shape === 'small') { w = 10; h = 6; }
    if (shape === 'wide') { w = 16, h = 10; }
    if (shape === 'half-closed') { h = 4; }
    if (shape === 'asymmetric' && side === 'right') { w = 15; h = 10; }

    let rot = '';
    if (ft.downEyes) {
      h = 6; w = 15;
      const angle = side === 'left' ? -8 : 8;
      rot = ` transform="rotate(${angle} ${cx} ${cy})"`;
    }

    const milky = ft.milkyEyes || ft.milkyEye === side;
    const irisCol = milky ? '#d0d0c8' : col;
    const pupilCol = milky ? '#888' : '#0a0a0a';
    const glowCol = lighten(irisCol, 0.42);
    const irisLight = lighten(irisCol, 0.3);
    const px = (randomChance(0.25) ? -2 : 0);  // mirada ligeramente off-center
    // Iris alto: rebasa la altura del ojo y queda recortado arriba/abajo por los párpados → forma almendra
    const ir = Math.max(4.5, h * 1.05);
    const cid = `eye_${side}_${uid}`;

    return `
      <g${rot}>
        <defs><clipPath id="${cid}"><ellipse cx="${cx}" cy="${cy}" rx="${w}" ry="${h}"/></clipPath></defs>
        <ellipse cx="${cx}" cy="${cy}" rx="${w}" ry="${h}" fill="#ece3d4"/>
        <g clip-path="url(#${cid})">
          ${milky ? '' : `<circle cx="${cx + px}" cy="${cy + 1}" r="${ir * 1.15}" fill="${glowCol}" opacity="0.28" filter="url(#eyeGlow_${uid})"/>`}
          <circle cx="${cx + px}" cy="${cy + 1}" r="${ir}" fill="${irisCol}"/>
          ${milky ? '' : `<path d="M${cx + px - ir} ${cy + 1} A ${ir} ${ir} 0 0 0 ${cx + px + ir} ${cy + 1} Z" fill="${irisLight}" opacity="0.45"/>`}
          <circle cx="${cx + px}" cy="${cy + 1}" r="${ir * 0.5}" fill="${pupilCol}"/>
          <circle cx="${cx + px - ir * 0.35}" cy="${cy - ir * 0.35 + 1}" r="${Math.max(1.1, ir * 0.22)}" fill="#fff" opacity="0.9"/>
          <path d="M${cx - w} ${cy - h * 0.3} Q${cx} ${cy - h * 1.2} ${cx + w} ${cy - h * 0.3} L${cx + w} ${cy - h - 2} L${cx - w} ${cy - h - 2} Z" fill="rgba(40,25,15,0.22)"/>
        </g>
        <path d="M${cx - w - 1} ${cy - h * 0.25} Q${cx} ${cy - h * 1.15} ${cx + w + 1} ${cy - h * 0.25}" stroke="#231810" stroke-width="2" fill="none" stroke-linecap="round"/>
        <path d="M${cx - w * 0.8} ${cy + h * 0.75} Q${cx} ${cy + h * 1.05} ${cx + w * 0.8} ${cy + h * 0.75}" stroke="rgba(40,25,15,0.3)" stroke-width="0.9" fill="none"/>
      </g>
    `;
  }

  let result = singleEye(122, 188, 'left') + singleEye(178, 188, 'right');

  if (ft.eyePatch) {
    const cx = ft.eyePatch === 'left' ? 122 : 178;
    result += `<rect x="${cx - 24}" y="178" width="48" height="20" fill="#0a0a0a" rx="3"/>
               <line x1="${cx - 32}" y1="172" x2="${cx + 32}" y2="170" stroke="#0a0a0a" stroke-width="3"/>`;
  }

  if (lostEye) {
    const cx = lostEye.side === 'left' ? 122 : 178;
    result += `<rect x="${cx - 22}" y="180" width="44" height="14" fill="#0a0a0a"/>
               <line x1="${cx - 30}" y1="174" x2="${cx + 30}" y2="172" stroke="#0a0a0a" stroke-width="3"/>`;
  }
  return result;
}

function layerNose(s, traumas, ft = {}) {
  const lostNose = traumas.some(t => t.type === 'lost_nose');
  if (lostNose || ft.noNose) {
    return `<ellipse cx="150" cy="218" rx="14" ry="8" fill="#3a0a0a"/>
            <ellipse cx="145" cy="216" rx="3" ry="2" fill="#0a0a0a"/>
            <ellipse cx="155" cy="220" rx="3" ry="2" fill="#0a0a0a"/>`;
  }
  if (ft.syphilisNose) {
    return `<path d="M148 205 Q138 220 145 230 Q150 232 155 230 Q165 220 152 205 Z" fill="${darken(s.skinTone, 0.85)}"/>
            <ellipse cx="148" cy="220" rx="5" ry="3" fill="#3a0a0a" opacity="0.7"/>
            <ellipse cx="153" cy="218" rx="3" ry="2" fill="#3a0a0a" opacity="0.6"/>`;
  }
  const shadow = darken(s.skinTone, 0.82);
  const hi = lighten(s.skinTone, 0.2);
  const shape = s.noseShape;
  let base;
  switch (shape) {
    case 'big':
      base = `<path d="M145 200 Q135 220 140 230 Q150 235 160 230 Q165 220 155 200 Z" fill="${darken(s.skinTone, 0.92)}"/>`;
      break;
    case 'small':
      base = `<path d="M147 210 Q144 220 147 225 Q150 227 153 225 Q156 220 153 210 Z" fill="${darken(s.skinTone, 0.94)}"/>`;
      break;
    case 'crooked':
      base = `<path d="M148 205 Q138 215 145 228 Q155 230 158 222 Q160 215 152 205 Z" fill="${darken(s.skinTone, 0.92)}"/>`;
      break;
    case 'flat':
      base = `<ellipse cx="150" cy="220" rx="12" ry="6" fill="${darken(s.skinTone, 0.92)}"/>`;
      break;
    case 'pointy':
      base = `<path d="M150 200 L145 230 L150 232 L155 230 Z" fill="${darken(s.skinTone, 0.92)}"/>`;
      break;
    default:
      base = `<path d="M147 205 Q142 222 148 228 Q150 230 152 228 Q158 222 153 205 Z" fill="${darken(s.skinTone, 0.92)}"/>`;
  }
  // Fosas nasales + lomo iluminado
  const detail = `<ellipse cx="144" cy="227" rx="2.4" ry="1.6" fill="${shadow}"/>
                  <ellipse cx="156" cy="227" rx="2.4" ry="1.6" fill="${shadow}"/>
                  <path d="M149 204 Q148 216 148 224" stroke="${hi}" stroke-width="2" fill="none" opacity="0.4" stroke-linecap="round"/>`;
  return base + detail;
}

function layerMouth(s, traumas, ft = {}) {
  const brokenTeeth = traumas.some(t => t.type === 'broken_teeth');
  let shape = s.mouthShape;
  if (brokenTeeth && shape !== 'toothless') shape = 'rotten';

  const y = 246;

  let extra = '';
  if (ft.tongueOut) {
    extra = `<ellipse cx="150" cy="${y + 8}" rx="8" ry="6" fill="#c83545"/>`;
  }
  if (ft.forkedTongue) {
    extra = `<path d="M145 ${y + 4} L150 ${y + 14} L155 ${y + 4} L152 ${y + 18} L148 ${y + 18} Z" fill="#c83030"/>`;
  }
  let mouthSvg;
  switch (shape) {
    case 'frown':
      mouthSvg = `<path d="M125 ${y + 8} Q150 ${y - 4} 175 ${y + 8}" stroke="#3a0a0a" stroke-width="3" fill="none"/>`;
      break;
    case 'crooked-smile':
      mouthSvg = `<path d="M125 ${y} Q150 ${y + 12} 175 ${y - 4}" stroke="#3a0a0a" stroke-width="3" fill="none"/>`;
      break;
    case 'open':
      mouthSvg = `<ellipse cx="150" cy="${y + 3}" rx="13" ry="7" fill="#1a0606"/>
              <rect x="141" y="${y - 2}" width="5" height="5" fill="${ft.yellowTeeth ? '#a89548' : '#e8d8b8'}"/>
              <rect x="154" y="${y - 2}" width="5" height="5" fill="${ft.yellowTeeth ? '#a89548' : '#e8d8b8'}"/>`;
      break;
    case 'toothless':
      mouthSvg = `<ellipse cx="150" cy="${y + 4}" rx="16" ry="8" fill="#1a0606"/>`;
      break;
    case 'rotten':
      mouthSvg = `<path d="M128 ${y} Q150 ${y + 10} 172 ${y}" stroke="#3a0a0a" stroke-width="2" fill="none"/>
              <rect x="140" y="${y}" width="4" height="6" fill="#5a4828"/>
              <rect x="148" y="${y}" width="4" height="6" fill="#3a3020"/>
              <rect x="156" y="${y}" width="4" height="6" fill="#5a4828"/>`;
      break;
    case 'grimace':
      mouthSvg = `<path d="M125 ${y + 4} L175 ${y + 4} L172 ${y - 2} L128 ${y - 2} Z" fill="#1a0606"/>
              <line x1="135" y1="${y - 2}" x2="135" y2="${y + 4}" stroke="#e8d8b8"/>
              <line x1="145" y1="${y - 2}" x2="145" y2="${y + 4}" stroke="#e8d8b8"/>
              <line x1="155" y1="${y - 2}" x2="155" y2="${y + 4}" stroke="#e8d8b8"/>
              <line x1="165" y1="${y - 2}" x2="165" y2="${y + 4}" stroke="#e8d8b8"/>`;
      break;
    default:
      // Labios con leve volumen
      mouthSvg = `<path d="M128 ${y} Q150 ${y + 7} 172 ${y} Q150 ${y + 3} 128 ${y} Z" fill="${darken(s.skinTone, 0.7)}" opacity="0.5"/>
              <path d="M130 ${y + 2} Q150 ${y + 6} 170 ${y + 2}" stroke="#3a0a0a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
              <path d="M134 ${y - 2} Q150 ${y + 1} 166 ${y - 2}" stroke="${lighten(s.skinTone, 0.15)}" stroke-width="1.5" fill="none" opacity="0.4"/>`;
  }
  return mouthSvg + extra;
}

function layerAccessories(s, traumas, ft = {}, m = null) {
  m = m || faceMetrics(s, ft);
  let result = '';
  const acc = s.accessories;

  if (acc.includes('glasses') || ft.thickGlasses) {
    const w = ft.thickGlasses ? 5 : 2.5;
    const r = ft.thickGlasses ? 24 : 20;
    result += `
      <circle cx="122" cy="188" r="${r}" stroke="#1a1410" stroke-width="${w}" fill="${ft.thickGlasses ? 'rgba(180,200,220,0.25)' : 'none'}"/>
      <circle cx="178" cy="188" r="${r}" stroke="#1a1410" stroke-width="${w}" fill="${ft.thickGlasses ? 'rgba(180,200,220,0.25)' : 'none'}"/>
      <line x1="${122 + r}" y1="188" x2="${178 - r}" y2="188" stroke="#1a1410" stroke-width="${w * 0.8}"/>
      <path d="M${122 - r + 4} 180 Q122 ${176} ${122 + 4} 180" stroke="rgba(255,255,255,0.4)" stroke-width="2" fill="none"/>
    `;
    if (ft.thickGlasses) {
      result += `
        <path d="M108 178 Q118 170 130 178" stroke="rgba(255,255,255,0.5)" stroke-width="2" fill="none"/>
        <path d="M164 178 Q174 170 186 178" stroke="rgba(255,255,255,0.5)" stroke-width="2" fill="none"/>
      `;
    }
  }
  if (acc.includes('cigarette')) {
    // Sale de la comisura derecha de la boca (boca centro 150, y≈246)
    const mx = 162, my = 248;
    result += `
      <rect x="${mx}" y="${my}" width="30" height="4" rx="1" fill="#f0e8d8"/>
      <rect x="${mx + 26}" y="${my}" width="5" height="4" fill="#b8b0a0"/>
      <circle cx="${mx + 33}" cy="${my + 2}" r="2" fill="#ffaa00"/>
      <circle cx="${mx + 33}" cy="${my + 2}" r="1" fill="#fff0a0"/>
    `;
  }
  if (acc.includes('earring')) {
    const lx = m.cx - m.halfW + 2;
    result += `<circle cx="${lx}" cy="${m.earY + 16}" r="3" fill="#c8a058"/>`;
  }
  if (acc.includes('mole')) {
    result += `<circle cx="${randomBetween(110, 190)}" cy="${randomBetween(220, 245)}" r="2.5" fill="#3a1810"/>`;
  }
  if (acc.includes('beard')) {
    result += `<path d="M115 250 Q150 295 185 250 Q180 280 150 285 Q120 280 115 250 Z" fill="#1a1208" opacity="0.85"/>`;
  }
  if (acc.includes('mustache')) {
    result += `<path d="M128 240 Q150 248 172 240 Q160 245 150 244 Q140 245 128 240 Z" fill="#1a1208"/>`;
  }
  return result;
}

function layerTraumaMarks(traumas) {
  let result = '';
  traumas.forEach(t => {
    switch (t.type) {
      case 'scar_face':
        result += `<path d="M${t.x || 130} ${t.y || 180} L${(t.x || 130) + 40} ${(t.y || 180) + 50}" stroke="#8b1a1a" stroke-width="2.5" fill="none"/>
                   <path d="M${(t.x || 130) - 3} ${(t.y || 180) + 5} L${(t.x || 130) + 37} ${(t.y || 180) + 55}" stroke="#5a0a0a" stroke-width="1" fill="none"/>`;
        break;
      case 'burn':
        result += `<ellipse cx="${t.x || 110}" cy="${t.y || 230}" rx="18" ry="14" fill="#3a1810" opacity="0.85"/>
                   <ellipse cx="${(t.x || 110) - 3}" cy="${(t.y || 230) - 2}" rx="10" ry="8" fill="#5a2818" opacity="0.7"/>`;
        break;
      case 'bandage':
        result += `<rect x="80" y="120" width="140" height="20" fill="#e8d8b8" opacity="0.9"/>
                   <line x1="80" y1="125" x2="220" y2="125" stroke="#8b1a1a" stroke-width="1" opacity="0.5"/>
                   <line x1="80" y1="135" x2="220" y2="135" stroke="#8b1a1a" stroke-width="1" opacity="0.5"/>`;
        break;
      case 'blood_drip':
        result += `<path d="M${t.x || 150} ${t.y || 260} Q${t.x || 150} ${(t.y || 260) + 30} ${(t.x || 150) + 4} ${(t.y || 260) + 50}" stroke="#8b1a1a" stroke-width="3" fill="none"/>
                   <circle cx="${(t.x || 150) + 4}" cy="${(t.y || 260) + 52}" r="3" fill="#8b1a1a"/>`;
        break;
      case 'bruise':
        result += `<ellipse cx="${t.x || 130}" cy="${t.y || 200}" rx="14" ry="10" fill="#3a1840" opacity="0.7"/>`;
        break;
      case 'stitches':
        result += `<line x1="${t.x || 115}" y1="${t.y || 195}" x2="${(t.x || 115) + 30}" y2="${(t.y || 195) + 10}" stroke="#5a0a0a" stroke-width="1.5"/>
                   ${Array.from({length: 5}, (_, i) =>
                     `<line x1="${(t.x || 115) + i * 6}" y1="${(t.y || 195) + i * 2 - 3}" x2="${(t.x || 115) + i * 6 + 3}" y2="${(t.y || 195) + i * 2 + 5}" stroke="#5a0a0a" stroke-width="1.5"/>`
                   ).join('')}`;
        break;
    }
  });
  return result;
}

/* Viñeta: oscurece bordes, centra el foco en la cara. */
function layerVignette(uid) {
  return `<rect width="300" height="400" fill="url(#vigGrad_${uid})"/>`;
}

/* Marco de carta de tarot: doble borde sutil + esquinas + rombo superior. */
function layerCardFrame() {
  const gold = 'rgba(200,178,120,0.32)';
  const goldDim = 'rgba(200,178,120,0.18)';
  return `
    <rect x="5" y="5" width="290" height="390" fill="none" stroke="rgba(0,0,0,0.45)" stroke-width="8"/>
    <rect x="11" y="11" width="278" height="378" rx="5" fill="none" stroke="${gold}" stroke-width="1.5"/>
    <rect x="16" y="16" width="268" height="368" rx="3" fill="none" stroke="${goldDim}" stroke-width="1"/>
    <path d="M150 22 l7 7 -7 7 -7 -7 Z" fill="none" stroke="${gold}" stroke-width="1.2"/>
    <circle cx="150" cy="29" r="2" fill="${gold}"/>
    <path d="M22 22 l14 0 M22 22 l0 14" stroke="${gold}" stroke-width="1.2"/>
    <path d="M278 22 l-14 0 M278 22 l0 14" stroke="${gold}" stroke-width="1.2"/>
    <path d="M22 378 l14 0 M22 378 l0 -14" stroke="${gold}" stroke-width="1.2"/>
    <path d="M278 378 l-14 0 M278 378 l0 -14" stroke="${gold}" stroke-width="1.2"/>
  `;
}

function layerGrain(uid) {
  return `<rect width="300" height="400" fill="url(#noise_${uid})" opacity="0.06"/>`;
}

/* === COLOR HELPERS === */
function darken(hex, factor) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgb(${Math.floor(r * factor)},${Math.floor(g * factor)},${Math.floor(b * factor)})`;
}

function lighten(hex, amt) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const mix = (c) => Math.round(c + (255 - c) * amt);
  return `rgb(${mix(r)},${mix(g)},${mix(b)})`;
}
