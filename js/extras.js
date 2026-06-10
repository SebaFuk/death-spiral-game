/* === EXTRAS ===
 * Difficulty modes, unlockable content, streak counter, fake community stats. */

/* === DIFFICULTY === */

const DIFFICULTIES = {
  normal: {
    id: 'normal',
    name: 'Normal',
    desc: 'Como Dios manda. Sin trampa, sin piedad.',
    healthMod: 1.0,
    sanityMod: 1.0,
    moneyMod: 1.0,
    deathOnEnd: false
  },
  iron: {
    id: 'iron',
    name: 'Iron Diablo',
    desc: 'Si morís, se borra TODO tu progreso. Logros, perlas, todo.',
    healthMod: 1.2,
    sanityMod: 1.2,
    moneyMod: 1.0,
    deathOnEnd: true
  },
  pacifista: {
    id: 'pacifista',
    name: 'Pacifista impossible',
    desc: 'Si elegís violencia una sola vez, muerte instantánea.',
    healthMod: 0.8,
    sanityMod: 0.8,
    moneyMod: 1.2,
    instantDeathOnViolence: true
  },
  speedrun: {
    id: 'speedrun',
    name: 'Speedrun',
    desc: 'Cada decisión vale como 3. Morís rápido o llegás lejos.',
    healthMod: 0.5,
    sanityMod: 0.5,
    moneyMod: 1.5,
    deltaMultiplier: 3
  }
};

const Difficulty = (() => {
  function getActive() {
    return DIFFICULTIES[Profile.getDifficulty()] || DIFFICULTIES.normal;
  }
  function set(id) {
    if (DIFFICULTIES[id]) Profile.setDifficulty(id);
  }
  function getAll() {
    return Object.values(DIFFICULTIES);
  }
  function applyToStats(char) {
    const d = getActive();
    char.stats.health = Math.round(char.stats.health * d.healthMod);
    char.stats.sanity = Math.round(char.stats.sanity * d.sanityMod);
    char.stats.money = Math.round(char.stats.money * d.moneyMod);
  }
  return { getActive, set, getAll, applyToStats };
})();

/* === UNLOCKABLES === */

const UNLOCKABLE_PROFESSIONS = [
  { name: "Asesino a sueldo del Vaticano", unlockAfter: 10 },
  { name: "Verdugo público del Conurbano (siglo XXI)", unlockAfter: 20 },
  { name: "Genocida jubilado en libertad", unlockAfter: 40 },
  { name: "Domador de niños psicópatas", unlockAfter: 50 },
  { name: "Vendedor de bebés a la Iglesia", unlockAfter: 75 },
  { name: "Cirujano clandestino de cambios de sexo no consentidos", unlockAfter: 100 }
];

const UNLOCKABLE_SCENARIOS = [

  {
    id: 'unlock_secta',
    minGames: 10,
    text: "Te invitan a una secta apocalíptica en {LUGAR_PASADO}. Te dicen que sos el elegido. {NPC_PASADO} es el líder.",
    options: [
      { text: "Aceptar ser el elegido", impact: "estupido", setFlags: ['gano_plata'] },
      { text: "Atacar al líder y tomar el control", impact: "violencia", setFlags: ['mato_a_alguien'] },
      { text: "Robar la caja de la secta y huir", impact: "traicion", setFlags: ['policia_busca', 'gano_plata'] }
    ]
  },

  {
    id: 'unlock_riñon',
    minGames: 20,
    text: "{NPC_PASADO} te ofrece $30000 por uno de tus riñones. Tiene un quirófano clandestino preparado. Tu '{DEFECTO}' lo hace dudar pero acepta.",
    options: [
      { text: "Vender el riñón", impact: "social", setFlags: ['gano_plata', 'lastima_grave'] },
      { text: "Negarte y huir", impact: "cobarde" },
      { text: "Aceptar y traicionarlo robando el quirófano", impact: "traicion", setFlags: ['policia_busca'] }
    ]
  },

  {
    id: 'unlock_polrobo',
    minGames: 30,
    text: "Un policía corrupto te ofrece participar en un robo a un banco. Garantía: sin testigos. Reparto 30%. Tu '{DEFECTO}' lo divierte.",
    options: [
      { text: "Aceptar el robo", impact: "violencia", setFlags: ['gano_plata', 'mato_a_alguien'] },
      { text: "Aceptar y delatarlo a Asuntos Internos", impact: "traicion", setFlags: ['policia_busca'] },
      { text: "Negarte y huir", impact: "cobarde" }
    ]
  }
];

const Unlocks = (() => {

  function getUnlockedProfessions() {
    const games = Profile.get().gamesPlayed;
    return UNLOCKABLE_PROFESSIONS.filter(p => games >= p.unlockAfter).map(p => p.name);
  }

  function getAvailableProfessions() {
    // base + unlocked
    return [...DATA.profesiones, ...getUnlockedProfessions()];
  }

  function getUnlockedScenarios() {
    const games = Profile.get().gamesPlayed;
    return UNLOCKABLE_SCENARIOS.filter(s => games >= s.minGames);
  }

  function getAllProfessionsWithLockStatus() {
    const games = Profile.get().gamesPlayed;
    return UNLOCKABLE_PROFESSIONS.map(p => ({
      ...p,
      unlocked: games >= p.unlockAfter
    }));
  }

  function getAllScenariosWithLockStatus() {
    const games = Profile.get().gamesPlayed;
    return UNLOCKABLE_SCENARIOS.map(s => ({
      ...s,
      unlocked: games >= s.minGames
    }));
  }

  return {
    getUnlockedProfessions, getAvailableProfessions,
    getUnlockedScenarios,
    getAllProfessionsWithLockStatus, getAllScenariosWithLockStatus
  };
})();

/* === STREAK === */

const Streak = (() => {

  function getCount() { return Profile.get().streak; }

  function shareCard(char, cause) {
    const count = getCount();
    const causeEmoji = {
      physical: '🗡', suicide: '🪢', mafia: '🔫', accumulated: '🩸'
    }[cause] || '☠';
    const days = char.daysAlive;
    const traumas = char.traumas.length;

    // Visual grid tipo Wordle
    const blocks = Array.from({ length: Math.min(days, 10) }, (_, i) => {
      if (i >= traumas) return '🟫';
      return '🟥';
    }).join('');

    return `💀 DEATH SPIRAL — Muerte #${count} 💀
${causeEmoji} ${char.name} (${char.age})
Sobrevivió: ${days}d · Traumas: ${traumas}
${blocks}

Probá vos. Es peor.`;
  }

  async function copyShareCard(char, cause) {
    const text = shareCard(char, cause);
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (e) {
      return false;
    }
  }

  return { getCount, shareCard, copyShareCard };
})();

/* === FAKE COMMUNITY STATS === */

const FakeStats = (() => {

  function generate(char, cause) {
    // Genera stats fake basados en el hash del nombre para coherencia
    const seed = char.name.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
    const rand = (n) => ((seed * (n + 1) * 9301 + 49297) % 233280) / 233280;

    const survivePercent = Math.min(95, Math.floor(rand(1) * 60 + 20));
    const daysComparison = Math.floor(rand(2) * 80 + 10);
    const boludoPercent = Math.floor(rand(3) * 60 + 10);

    const causeStats = {
      physical: Math.floor(rand(4) * 30 + 40),
      suicide: Math.floor(rand(5) * 20 + 10),
      mafia: Math.floor(rand(6) * 15 + 5),
      accumulated: Math.floor(rand(7) * 20 + 5)
    };

    return [
      `${survivePercent}% de jugadores murieron antes que vos.`,
      `Sos ${boludoPercent}% ${boludoPercent > 50 ? 'más' : 'menos'} boludo que el promedio.`,
      `Tu run duró ${daysComparison}% del promedio mundial.`,
      `El ${causeStats[cause] || 30}% murieron de la misma causa que vos.`,
      char.traumas.length > 5
        ? `Tu personaje tuvo más traumas que el ${Math.floor(rand(8) * 30 + 60)}% de los jugadores.`
        : `El ${Math.floor(rand(8) * 40 + 50)}% de jugadores tuvieron MÁS traumas que vos.`
    ];
  }

  return { generate };
})();
