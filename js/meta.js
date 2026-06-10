/* === META PROGRESSION ===
 * Bilis currency + skill tree + daily login bonus
 * Run objectives + combo system foundation */

/* === BILIS CURRENCY === */

const Bilis = (() => {

  function get() { return Profile.get().bilis || 0; }

  function add(amount, reason) {
    Profile.update(p => {
      p.bilis = (p.bilis || 0) + amount;
      if (!p.bilisHistory) p.bilisHistory = [];
      p.bilisHistory.unshift({ amount, reason, date: Date.now() });
      if (p.bilisHistory.length > 50) p.bilisHistory = p.bilisHistory.slice(0, 50);
    });
  }

  function spend(amount, reason) {
    const current = get();
    if (current < amount) return false;
    Profile.update(p => {
      p.bilis = current - amount;
      if (!p.bilisHistory) p.bilisHistory = [];
      p.bilisHistory.unshift({ amount: -amount, reason, date: Date.now() });
    });
    return true;
  }

  function calculateRunEarnings(char, cause) {
    let total = char.daysAlive * 2;                 // 2 bilis por día
    total += char.choicesMade;                       // 1 por decisión
    total += char.traumas.length * 3;               // bonus por sufrir
    if (cause === 'accumulated') total += 30;       // morir bien jodido
    if (char.daysAlive >= 20) total += 50;
    if (char.daysAlive >= 40) total += 100;
    if (char.daysAlive >= 50) total += 500;         // win condition
    return total;
  }

  return { get, add, spend, calculateRunEarnings };
})();

/* === SKILL TREE === */

const SKILL_TREE = [
  {
    id: 'extra_health', icon: '❤', name: '+10 salud inicial',
    desc: 'Empezás con 110 de salud.', cost: 50, max: 5,
    apply: (char, level) => { char.stats.health += 10 * level; }
  },
  {
    id: 'extra_sanity', icon: '🧠', name: '+10 cordura inicial',
    desc: 'Empezás con 110 de cordura.', cost: 50, max: 5,
    apply: (char, level) => { char.stats.sanity += 10 * level; }
  },
  {
    id: 'extra_luck', icon: '🍀', name: '+3 luck inicial',
    desc: 'Más probabilidad de outcomes favorables.', cost: 80, max: 5,
    apply: (char, level) => { char.stats.luck += 3 * level; }
  },
  {
    id: 'starting_money', icon: '💰', name: 'Empezás con $500 extra',
    desc: 'Bolsillo más gordo al iniciar.', cost: 30, max: 10,
    apply: (char, level) => { char.stats.money += 500 * level; }
  },
  {
    id: 'reroll_scenario', icon: '🎲', name: '1 reroll de escenario por partida',
    desc: 'Podés saltear un escenario que no te gusta.', cost: 100, max: 3,
    apply: (char, level) => { char._rerollsAvailable = level; }
  },
  {
    id: 'extra_skill', icon: '⭐', name: 'Empezás con +1 habilidad',
    desc: 'Una habilidad random extra.', cost: 120, max: 2,
    apply: (char, level) => {
      for (let i = 0; i < level; i++) {
        const extra = pick(DATA.habilidades);
        if (!char.skills.includes(extra)) char.skills.push(extra);
      }
    }
  },
  {
    id: 'less_defects', icon: '🩹', name: '-1 defecto físico inicial',
    desc: 'Empezás con menos cargas.', cost: 200, max: 1,
    apply: (char, level) => {
      if (char.physicalDefects.length > 1) char.physicalDefects.shift();
    }
  },
  {
    id: 'combo_multiplier', icon: '🔥', name: 'Combos x1.5 más fuertes',
    desc: 'Multiplica recompensas de combo.', cost: 150, max: 3,
    apply: (char, level) => { char._comboMultiplier = 1 + level * 0.5; }
  },
  {
    id: 'starting_item', icon: '🎒', name: 'Empezás con 1 item random',
    desc: 'Un item utilizable desde el inicio.', cost: 80, max: 3,
    apply: (char, level) => {
      char._startingItems = level;
    }
  },
  {
    id: 'flee_master', icon: '🏃', name: 'Mejor chance de huir en combate',
    desc: '+20% chance de huida exitosa.', cost: 90, max: 2,
    apply: (char, level) => { char._fleeBonus = 0.2 * level; }
  }
];

const SkillTree = (() => {

  function getLevel(id) {
    return Profile.get().skillTreeLevels?.[id] || 0;
  }

  function purchase(id) {
    const skill = SKILL_TREE.find(s => s.id === id);
    if (!skill) return false;
    const currentLevel = getLevel(id);
    if (currentLevel >= skill.max) return false;
    const cost = skill.cost * (currentLevel + 1);  // costo aumenta con nivel
    if (!Bilis.spend(cost, `Skill: ${skill.name}`)) return false;
    Profile.update(p => {
      if (!p.skillTreeLevels) p.skillTreeLevels = {};
      p.skillTreeLevels[id] = currentLevel + 1;
    });
    return true;
  }

  function getNextCost(id) {
    const skill = SKILL_TREE.find(s => s.id === id);
    if (!skill) return null;
    const lvl = getLevel(id);
    if (lvl >= skill.max) return null;
    return skill.cost * (lvl + 1);
  }

  function applyAllToChar(char) {
    SKILL_TREE.forEach(skill => {
      const lvl = getLevel(skill.id);
      if (lvl > 0) skill.apply(char, lvl);
    });
  }

  function getAll() { return SKILL_TREE; }

  return { getLevel, purchase, getNextCost, applyAllToChar, getAll };
})();

/* === DAILY LOGIN BONUS === */

const DailyBonus = (() => {

  function checkAndGrant() {
    const p = Profile.get();
    const today = new Date().toDateString();
    if (p.lastLoginDate === today) return null;  // ya cobró hoy

    let streak = 1;
    if (p.lastLoginDate) {
      const last = new Date(p.lastLoginDate);
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      if (last.toDateString() === yesterday.toDateString()) {
        streak = (p.dailyStreak || 0) + 1;
      }
    }

    // Tabla recompensas
    const reward = Math.min(10 + streak * 10, 200);
    Profile.update(pp => {
      pp.lastLoginDate = today;
      pp.dailyStreak = streak;
    });
    Bilis.add(reward, `Login día ${streak}`);

    return { streak, reward };
  }

  function getStreak() { return Profile.get().dailyStreak || 0; }

  function showBonusToast(info) {
    if (!info) return;
    const toast = document.createElement('div');
    toast.className = 'daily-bonus-toast';
    toast.innerHTML = `
      <div class="db-icon">🎁</div>
      <div class="db-body">
        <div class="db-label">BONUS DIARIO — DÍA ${info.streak}</div>
        <div class="db-amount">+${info.reward} BILIS</div>
        <div class="db-tip">${info.streak < 7 ? `Mañana volvé para +${Math.min(10 + (info.streak + 1) * 10, 200)}` : '¡Racha legendaria!'}</div>
      </div>
    `;
    document.body.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 50);
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    }, 5000);
  }

  return { checkAndGrant, getStreak, showBonusToast };
})();

/* === RUN OBJECTIVES === */

const OBJECTIVE_POOL = [
  { id: 'obj_survive_5', desc: 'Sobreviví 5 días', reward: 30, check: c => c.daysAlive >= 5 },
  { id: 'obj_survive_10', desc: 'Sobreviví 10 días', reward: 60, check: c => c.daysAlive >= 10 },
  { id: 'obj_kill_2', desc: 'Matá a 2 NPCs', reward: 50, check: c => (c._counts?.violencia || 0) >= 2 },
  { id: 'obj_kill_5', desc: 'Matá a 5 NPCs', reward: 120, check: c => (c._counts?.violencia || 0) >= 5 },
  { id: 'obj_get_2000', desc: 'Conseguí $2000', reward: 40, check: c => c.stats.money >= 2000 },
  { id: 'obj_get_5000', desc: 'Conseguí $5000', reward: 100, check: c => c.stats.money >= 5000 },
  { id: 'obj_no_violence', desc: 'No elegir violencia ni una vez', reward: 80, check: c => (c._counts?.violencia || 0) === 0 && c.daysAlive >= 5 },
  { id: 'obj_3_traumas', desc: 'Acumulá 3 traumas', reward: 40, check: c => c.traumas.length >= 3 },
  { id: 'obj_betray_3', desc: 'Traicioná 3 veces', reward: 50, check: c => (c._counts?.traicion || 0) >= 3 },
  { id: 'obj_2_bosses', desc: 'Sobreviví 2 bosses', reward: 90, check: c => (c._bossesSeen?.length || 0) >= 2 },
  { id: 'obj_4_flags', desc: 'Tener 4 flags activas a la vez', reward: 70, check: c => c.storyContext.pendingFlags.length >= 4 },
  { id: 'obj_clean', desc: 'Morir sin flags activas', reward: 60, check: c => c.storyContext.pendingFlags.length === 0 && c.choicesMade >= 5 }
];

const Objectives = (() => {

  function generateForRun() {
    return pickN(OBJECTIVE_POOL, 3).map(o => ({ ...o, completed: false }));
  }

  function check(char, objectives) {
    const completed = [];
    objectives.forEach(o => {
      if (o.completed) return;
      if (o.check(char)) {
        o.completed = true;
        completed.push(o);
        Bilis.add(o.reward, `Objetivo: ${o.desc}`);
      }
    });
    return completed;
  }

  function showCompletedToast(obj) {
    const toast = document.createElement('div');
    toast.className = 'objective-toast';
    toast.innerHTML = `
      <div class="ot-icon">✓</div>
      <div class="ot-body">
        <div class="ot-label">OBJETIVO COMPLETADO</div>
        <div class="ot-desc">${escapeHtmlSafe(obj.desc)}</div>
        <div class="ot-reward">+${obj.reward} BILIS</div>
      </div>
    `;
    document.body.appendChild(toast);
    SoundEngine.moneyUp && SoundEngine.moneyUp();
    setTimeout(() => toast.classList.add('show'), 50);
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    }, 3000);
  }

  return { generateForRun, check, showCompletedToast };
})();

/* === COMBO SYSTEM === */

const Combo = (() => {

  function init(char) {
    char._combo = { streak: 0, multiplier: 1 };
  }

  function isGoodOutcome(impact, deltas) {
    // Considera "bueno" si no perdió mucha salud/cordura
    if ((deltas.healthDelta || 0) < -20) return false;
    if ((deltas.sanityDelta || 0) < -25) return false;
    return true;
  }

  function update(char, impact, deltas) {
    if (!char._combo) init(char);
    if (isGoodOutcome(impact, deltas)) {
      char._combo.streak++;
      char._combo.multiplier = Math.min(3, 1 + char._combo.streak * 0.15);
    } else {
      char._combo.streak = 0;
      char._combo.multiplier = 1;
    }
    return char._combo;
  }

  function getMultiplier(char) {
    return char._combo?.multiplier || 1;
  }

  function applyBonus(char, baseAmount, type = 'money') {
    const mult = getMultiplier(char) * (char._comboMultiplier || 1);
    return Math.round(baseAmount * mult);
  }

  return { init, update, getMultiplier, applyBonus };
})();

function escapeHtmlSafe(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[c]);
}
