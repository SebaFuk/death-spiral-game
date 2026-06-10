/* === CHARACTER GENERATOR === */

function generateCharacter() {
  const physicalCount = randomBetween(2, 3);
  const mentalCount = randomBetween(1, 2);
  const skillCount = randomBetween(2, 3);

  const char = {
    name: pick(DATA.nombres) + " " + pick(DATA.apellidos),
    age: randomBetween(8, 95),
    profession: pick(DATA.profesiones),
    physicalDefects: pickN(DATA.defectosFisicos, physicalCount),
    mentalDefects: pickN(DATA.defectosMentales, mentalCount),
    skills: pickN(DATA.habilidades, skillCount),
    stats: {
      health: 100,
      sanity: 100,
      money: randomBetween(-200, 800),
      luck: randomBetween(1, 20)
    },
    traumas: [],
    daysAlive: 0,
    choicesMade: 0,
    avatarSeed: generateAvatarSeed(),
    history: [],   // log de escenarios + elecciones
    storyContext: {
      currentLugar: null,
      currentNPC: null,
      scenesInLugar: 0,
      pendingFlags: [],   // ej: ['policia_busca', 'debe_mafia', 'mato_a_alguien']
      lastImpact: null,
      lastChoiceText: null,
      lastNarrative: null,
      lastObjeto: null
    }
  };

  // Aplicar defectos al avatar seed
  applyDefectsToAvatar(char);
  applyAgeToAvatar(char);

  // Aplicar stat modifiers por defectos/habilidades
  if (typeof Effects !== 'undefined') {
    Effects.applyAllToStats(char);
  }

  return char;
}

/* === DEFECTS → AVATAR MAPPING === */

function applyDefectsToAvatar(char) {
  const seed = char.avatarSeed;
  seed.forceTraits = {};
  const defects = (char.physicalDefects || []).map(d => d.toLowerCase());

  const has = (substr) => defects.some(d => d.includes(substr));

  // ALBINO → piel blanca, pelo blanco, ojos rojos, gafas obligatorias
  if (has('albino')) {
    seed.skinTone = '#f4e8dc';
    seed.hairColor = '#f0e8d8';
    seed.eyeColor = '#c83020';
    if (!seed.accessories.includes('glasses')) seed.accessories.push('glasses');
    seed.forceTraits.thickGlasses = true;
  }

  // DOWN → cara redonda, ojos rasgados upturned, lengua afuera leve
  if (has('down') || has('síndrome de down')) {
    seed.faceShape = 'round';
    seed.forceTraits.downEyes = true;
    seed.forceTraits.tongueOut = true;
    seed.eyebrowStyle = 'thin';
  }

  // TUERTO / CIEGO → parche u ojo lechoso
  if (has('tuerto')) {
    seed.forceTraits.eyePatch = 'left';
  }
  if (has('ciego del ojo')) {
    seed.forceTraits.milkyEye = 'right';
  }
  if (has('cataratas')) {
    seed.forceTraits.milkyEyes = true;
  }

  // SIN OREJAS
  if (has('sin orejas')) seed.forceTraits.noEars = true;

  // SIN NARIZ
  if (has('sin nariz')) seed.forceTraits.noNose = true;

  // SIN DIENTES / DIENTES PODRIDOS
  if (has('sin dientes')) seed.mouthShape = 'toothless';
  if (has('dientes amarillos')) {
    seed.mouthShape = 'rotten';
    seed.forceTraits.yellowTeeth = true;
  }

  // CALVO
  if (has('calvo prematuro') || has('calvicie total')) {
    seed.hairStyle = 'bald';
  }
  if (has('calvicie total con cejas')) seed.forceTraits.noEyebrows = true;
  if (has('sin pestañas')) seed.forceTraits.noEyelashes = true;

  // OBESO MÓRBIDO
  if (has('obeso mórbido')) {
    seed.faceShape = 'round';
    seed.forceTraits.doubleChin = true;
  }
  // ANORÉXICO
  if (has('anoréxico')) {
    seed.faceShape = 'long';
    seed.forceTraits.gauntFace = true;
  }

  // ENANO
  if (has('enano')) seed.forceTraits.bigHead = true;

  // GIGANTISMO / ACROMEGALIA → mandíbula grande
  if (has('gigantismo') || has('acromegalia')) {
    seed.faceShape = 'square';
    seed.forceTraits.bigJaw = true;
  }
  // HIDROCEFÁLICO → cabeza enorme
  if (has('hidrocefálico')) seed.forceTraits.hydroHead = true;

  // VITILIGO
  if (has('vitiligo')) seed.forceTraits.vitiligo = true;

  // ACNÉ
  if (has('acné quístico')) seed.forceTraits.acne = true;
  // VERRUGAS
  if (has('verrugas gigantes')) seed.forceTraits.warts = true;
  // QUEMADO
  if (has('quemado en toda la cara') || has('cara desfigurada por ácido')) {
    seed.forceTraits.burnedFace = true;
    seed.skinTone = '#7a3818';
  }
  // CICATRIZ PLANCHA
  if (has('cicatriz de quemadura de plancha')) seed.forceTraits.ironScar = true;

  // PULMÓN COLAPSADO → sonda
  if (has('pulmón colapsado')) seed.forceTraits.oxygenTube = true;

  // LEPRA
  if (has('lepra')) seed.forceTraits.leprosy = true;

  // SÍFILIS
  if (has('sífilis terciaria')) seed.forceTraits.syphilisNose = true;

  // ECZEMA
  if (has('eczema descamante')) seed.forceTraits.eczema = true;

  // LENGUA BÍFIDA
  if (has('lengua bífida')) seed.forceTraits.forkedTongue = true;

  // TIC FACIAL
  if (has('tic facial incontrolable')) seed.forceTraits.facialTic = true;
}

function applyAgeToAvatar(char) {
  const seed = char.avatarSeed;
  if (!seed.forceTraits) seed.forceTraits = {};
  if (char.age >= 70) {
    seed.forceTraits.wrinkles = true;
    seed.hairColor = '#c8c8c8';
  } else if (char.age >= 55) {
    seed.forceTraits.midWrinkles = true;
    if (Math.random() < 0.5) seed.hairColor = '#a8a8a8';
  }
  if (char.age <= 14) {
    seed.forceTraits.childFace = true;
    seed.faceShape = 'round';
  }
}

function generateAvatarSeed() {
  return {
    bgHue: randomBetween(0, 360),
    faceShape: pick(['round', 'oval', 'square', 'long', 'triangle']),
    skinTone: pick([
      '#d4a584', '#c89072', '#a87560', '#8b5d48',
      '#e8c8a8', '#b89878', '#9c7e62', '#6b4d3a',
      '#c5a07a', '#e0bfa0', '#a3835f', '#7a5840'
    ]),
    shirtColor: pick([
      '#3a2418', '#1a3a18', '#3a1818', '#181a3a',
      '#4a3018', '#2a2a2a', '#1f3525', '#5a4030'
    ]),
    hairStyle: pick([
      'short', 'long', 'mohawk', 'bald', 'bald-spots',
      'messy', 'slick', 'curly', 'topknot', 'crewcut',
      'frizzy', 'comb-over'
    ]),
    hairColor: pick([
      '#0f0f0f', '#3a2818', '#5a3818', '#8a5a28',
      '#c8a058', '#a8a8a8', '#e8e8e8', '#5a2818',
      '#2a1a0a', '#c83020', '#506050'
    ]),
    eyebrowStyle: pick(['normal', 'thick', 'thin', 'arched', 'angry', 'sad', 'asymmetric']),
    eyeShape: pick(['normal', 'small', 'wide', 'half-closed', 'asymmetric', 'crossed']),
    eyeColor: pick(['#4a3018', '#2a4a18', '#1a3a5a', '#5a3a18', '#3a3a3a', '#6a4a18']),
    noseShape: pick(['normal', 'big', 'small', 'crooked', 'flat', 'pointy']),
    mouthShape: pick(['neutral', 'frown', 'crooked-smile', 'open', 'toothless', 'rotten', 'grimace']),
    accessories: pickAccessories(),
    asymmetry: randomChance(0.4)
  };
}

function pickAccessories() {
  const acc = [];
  if (randomChance(0.3)) acc.push('glasses');
  if (randomChance(0.25)) acc.push('cigarette');
  if (randomChance(0.15)) acc.push('earring');
  if (randomChance(0.1)) acc.push('mole');
  if (randomChance(0.2)) acc.push('beard');
  if (randomChance(0.1)) acc.push('mustache');
  return acc;
}

/* === RENDER CHARACTER INFO TO DOM === */

function renderCharacterInfo(char) {
  document.getElementById('char-name').textContent = char.name;
  document.getElementById('char-age').textContent = char.age;
  document.getElementById('char-profession').textContent = char.profession;

  renderList('list-physical', char.physicalDefects);
  renderList('list-mental', char.mentalDefects);
  renderList('list-skills', char.skills);
}

function renderList(id, items) {
  const ul = document.getElementById(id);
  ul.innerHTML = '';
  items.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    ul.appendChild(li);
  });
}

function renderStats(char) {
  const { health, sanity, money, luck } = char.stats;
  document.getElementById('stat-health').textContent = Math.max(0, health);
  document.getElementById('stat-sanity').textContent = Math.max(0, sanity);
  document.getElementById('stat-money').textContent =
    (money < 0 ? '-$' : '$') + Math.abs(money);
  document.getElementById('stat-luck').textContent = luck;

  document.getElementById('bar-health').style.width = Math.max(0, health) + '%';
  document.getElementById('bar-sanity').style.width = Math.max(0, sanity) + '%';
}

function renderTraumas(char) {
  const ul = document.getElementById('list-traumas');
  ul.innerHTML = '';
  char.traumas.forEach(t => {
    const li = document.createElement('li');
    li.textContent = t.label;
    ul.appendChild(li);
  });
  document.getElementById('hud-traumas').textContent = char.traumas.length;
}

function renderHud(char) {
  document.getElementById('hud-days').textContent = char.daysAlive;
  document.getElementById('hud-choices').textContent = char.choicesMade;
  document.getElementById('hud-traumas').textContent = char.traumas.length;
}

const FLAG_LABELS = {
  policia_busca: 'La policía lo busca',
  debe_mafia: 'Le debe a la mafia',
  mato_a_alguien: 'Mató a alguien',
  lastima_grave: 'Tiene una herida fea',
  extorsionado: 'Lo están extorsionando',
  debe_favor_mafia: 'Debe un favor sucio',
  gano_plata: 'Anda con guita encima',
  traiciono: 'Traicionó a alguien',
  adicto: 'Está enganchado al paco'
};

function renderFlags(char) {
  const box = document.getElementById('flags-box');
  const ul = document.getElementById('list-flags');
  const flags = char.storyContext.pendingFlags || [];
  ul.innerHTML = '';
  if (flags.length === 0) {
    box.hidden = true;
    return;
  }
  box.hidden = false;
  flags.forEach(f => {
    const li = document.createElement('li');
    li.textContent = FLAG_LABELS[f] || f;
    ul.appendChild(li);
  });
}
