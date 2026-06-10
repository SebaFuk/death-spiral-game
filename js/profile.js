/* === PROFILE ===
 * Centralizes persistent player data across sessions.
 * Storage: localStorage. */

const Profile = (() => {

  const KEY = 'death_spiral_profile_v2';

  const DEFAULTS = {
    gamesPlayed: 0,
    streak: 0,                  // muertes consecutivas (siempre +1, no se resetea)
    achievements: [],           // array de IDs unlocked
    unlockedLegendary: [],      // legendary chars IDs unlocked
    perlas: [],                 // {id, text, char, date}
    quotesUnlocked: [],         // quote IDs collected
    unlockedScenarios: [],      // scenario IDs unlocked beyond starter pool
    unlockedProfessions: [],
    legacy: null,               // herencia para próximo char (deudas, casa, enemigo)
    aggregateStats: {
      totalDays: 0,
      totalChoices: 0,
      totalTraumas: 0,
      deaths: { physical: 0, suicide: 0, mafia: 0, accumulated: 0 },
      longestRun: 0,
      shortestRun: null,
      impactCount: { violencia: 0, cobarde: 0, social: 0, traicion: 0, estupido: 0 },
      worstChoice: null,       // {text, healthLost}
      bestChoice: null,
      mostUsedProfession: {},  // {profName: count}
      lastGameSeed: null
    },
    hallOfShame: [],            // top 10 con avatarSeed congelado + traumas
    settings: {
      difficulty: 'normal'      // normal | iron | pacifista
    }
  };

  let cache = null;

  function load() {
    if (cache) return cache;
    try {
      const raw = localStorage.getItem(KEY);
      cache = raw ? merge(DEFAULTS, JSON.parse(raw)) : structuredClone(DEFAULTS);
    } catch (e) {
      cache = structuredClone(DEFAULTS);
    }
    return cache;
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(cache));
    } catch (e) {}
  }

  function merge(defaults, stored) {
    // Deep merge: defaults provide structure, stored overrides
    const out = structuredClone(defaults);
    for (const k of Object.keys(stored || {})) {
      if (stored[k] !== null && typeof stored[k] === 'object' && !Array.isArray(stored[k])) {
        out[k] = merge(defaults[k] || {}, stored[k]);
      } else {
        out[k] = stored[k];
      }
    }
    return out;
  }

  function get() { return load(); }

  function update(fn) {
    load();
    fn(cache);
    save();
  }

  function reset() {
    cache = structuredClone(DEFAULTS);
    save();
  }

  /* === AGGREGATE STATS === */

  function recordGameEnd(char, cause) {
    update(p => {
      p.gamesPlayed++;
      p.streak++;
      const s = p.aggregateStats;
      s.totalDays += char.daysAlive;
      s.totalChoices += char.choicesMade;
      s.totalTraumas += char.traumas.length;
      s.deaths[cause] = (s.deaths[cause] || 0) + 1;
      if (char.daysAlive > s.longestRun) s.longestRun = char.daysAlive;
      if (s.shortestRun === null || char.daysAlive < s.shortestRun) s.shortestRun = char.daysAlive;
      // Impact tally
      (char.history || []).forEach(h => {
        // no tenemos impact en history... lo trackeamos aparte
      });
      // Profesión usada
      s.mostUsedProfession[char.profession] = (s.mostUsedProfession[char.profession] || 0) + 1;
    });
  }

  function recordImpact(impact) {
    update(p => {
      p.aggregateStats.impactCount[impact] = (p.aggregateStats.impactCount[impact] || 0) + 1;
    });
  }

  function recordWorstChoice(choiceText, healthLost) {
    update(p => {
      const s = p.aggregateStats;
      if (!s.worstChoice || healthLost > s.worstChoice.healthLost) {
        s.worstChoice = { text: choiceText, healthLost };
      }
    });
  }

  /* === ACHIEVEMENTS === */

  function unlockAchievement(id) {
    let unlocked = false;
    update(p => {
      if (!p.achievements.includes(id)) {
        p.achievements.push(id);
        unlocked = true;
      }
    });
    return unlocked;
  }

  function hasAchievement(id) {
    return load().achievements.includes(id);
  }

  /* === LEGENDARY === */

  function unlockLegendary(id) {
    let unlocked = false;
    update(p => {
      if (!p.unlockedLegendary.includes(id)) {
        p.unlockedLegendary.push(id);
        unlocked = true;
      }
    });
    return unlocked;
  }

  function hasLegendary(id) {
    return load().unlockedLegendary.includes(id);
  }

  /* === PERLAS === */

  function addPerla(perla) {
    update(p => {
      p.perlas.unshift({ ...perla, date: Date.now() });
      if (p.perlas.length > 50) p.perlas = p.perlas.slice(0, 50);
    });
  }

  /* === QUOTES === */

  function unlockQuote(id) {
    update(p => {
      if (!p.quotesUnlocked.includes(id)) p.quotesUnlocked.push(id);
    });
  }

  /* === LEGACY === */

  function setLegacy(legacy) {
    update(p => { p.legacy = legacy; });
  }

  function consumeLegacy() {
    const p = load();
    const l = p.legacy;
    update(pp => { pp.legacy = null; });
    return l;
  }

  /* === HALL OF SHAME === */

  function addHallOfShame(entry) {
    update(p => {
      p.hallOfShame.push(entry);
      p.hallOfShame.sort((a, b) => b.daysAlive - a.daysAlive);
      p.hallOfShame = p.hallOfShame.slice(0, 10);
    });
  }

  function getHallOfShame() {
    return load().hallOfShame;
  }

  /* === UNLOCKS (scenarios, professions) === */

  function unlockScenario(id) {
    update(p => {
      if (!p.unlockedScenarios.includes(id)) p.unlockedScenarios.push(id);
    });
  }

  function unlockProfession(name) {
    update(p => {
      if (!p.unlockedProfessions.includes(name)) p.unlockedProfessions.push(name);
    });
  }

  /* === DIFFICULTY === */

  function setDifficulty(mode) {
    update(p => { p.settings.difficulty = mode; });
  }

  function getDifficulty() {
    return load().settings.difficulty;
  }

  return {
    get, update, reset, save,
    recordGameEnd, recordImpact, recordWorstChoice,
    unlockAchievement, hasAchievement,
    unlockLegendary, hasLegendary,
    addPerla,
    unlockQuote,
    setLegacy, consumeLegacy,
    addHallOfShame, getHallOfShame,
    unlockScenario, unlockProfession,
    setDifficulty, getDifficulty
  };
})();
