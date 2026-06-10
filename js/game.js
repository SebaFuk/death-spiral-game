/* === GAME LOOP === */

const state = {
  character: null,
  currentScenario: null,
  sceneCount: 0,
  selectMode: 'random',
  objectives: [],
  _wasCritical: false
};

document.addEventListener('DOMContentLoaded', () => {

  document.getElementById('btn-start').addEventListener('click', () => {
    SoundEngine.init();
    SoundEngine.startDrone();
    showCharacterSelect();
  });
  // Fast restart: skip intro, straight to select
  document.getElementById('btn-restart').addEventListener('click', () => {
    SoundEngine.startDrone();
    showCharacterSelect();
  });
  document.getElementById('btn-reroll').addEventListener('click', () => {
    SoundEngine.click();
    showCharacterSelect();
  });
  document.getElementById('btn-next').addEventListener('click', nextTurn);

  // Win continue
  const winBtn = document.getElementById('btn-win-continue');
  if (winBtn) winBtn.addEventListener('click', () => {
    SoundEngine.startDrone();
    showCharacterSelect();
  });

  // Mute toggle
  const muteBtn = document.getElementById('btn-mute');
  muteBtn.addEventListener('click', () => {
    const nowMuted = !SoundEngine.isMuted();
    SoundEngine.setMuted(nowMuted);
    muteBtn.textContent = nowMuted ? '🔇' : '🔊';
    if (nowMuted) SoundEngine.stopDrone();
    else SoundEngine.startDrone();
  });
  SoundEngine.init();
  if (SoundEngine.isMuted()) muteBtn.textContent = '🔇';

  // Share buttons
  document.getElementById('btn-share').addEventListener('click', async () => {
    if (state.character) await ShareEngine.shareScreenshot(state.character);
  });
  document.getElementById('btn-download').addEventListener('click', async () => {
    if (state.character) await ShareEngine.downloadScreenshot(state.character);
  });
  document.getElementById('btn-copy').addEventListener('click', async () => {
    if (!state.character) return;
    const ok = await ShareEngine.copyTextSummary(state.character, state._lastCause);
    flashCopyBtn('btn-copy', ok, '📋 COPIAR');
  });
  document.getElementById('btn-copy-streak').addEventListener('click', async () => {
    if (!state.character) return;
    const ok = await Streak.copyShareCard(state.character, state._lastCause);
    flashCopyBtn('btn-copy-streak', ok, '📋 COPIAR CARD');
  });

  // Select toggles
  document.querySelectorAll('.stoggle').forEach(t => {
    t.addEventListener('click', () => {
      document.querySelectorAll('.stoggle').forEach(s => s.classList.remove('active'));
      t.classList.add('active');
      state.selectMode = t.dataset.mode;
      showCharacterSelect();
    });
  });

  // Modo Dado
  const diceBtn = document.getElementById('btn-dice-mode');
  if (diceBtn) {
    diceBtn.addEventListener('click', () => {
      SoundEngine.init();
      SoundEngine.choose();
      showScreen('dice-mode');
      DiceMode.start();
    });
  }

  // Skill tree
  document.getElementById('btn-skilltree').addEventListener('click', () => {
    SoundEngine.click();
    showSkillTree();
  });
  document.getElementById('btn-skilltree-back').addEventListener('click', () => {
    SoundEngine.click();
    showScreen('intro');
  });

  ProfileUI.init();

  // Bilis HUD on intro
  updateIntroBilis();

  // Daily bonus check
  const bonus = DailyBonus.checkAndGrant();
  if (bonus) {
    setTimeout(() => {
      DailyBonus.showBonusToast(bonus);
      updateIntroBilis();
    }, 800);
  }

  const best = getBestRecord();
  if (best) document.getElementById('hud-record').textContent = best + 'd';

  // Seasonal banner on intro
  const seasonBadge = Seasonal.getEventBadge();
  if (seasonBadge) {
    const banner = document.createElement('div');
    banner.className = 'seasonal-banner';
    banner.textContent = `🎉 EVENTO ACTIVO: ${seasonBadge} — escenarios especiales habilitados`;
    document.body.appendChild(banner);
  }

  // Track mode played
  Profile.update(p => {
    if (!p._modesPlayed) p._modesPlayed = [];
    const current = Profile.getDifficulty();
    if (!p._modesPlayed.includes(current)) p._modesPlayed.push(current);
  });
});

function updateIntroBilis() {
  const el = document.getElementById('intro-bilis-count');
  if (el) el.textContent = Bilis.get();
}

function flashCopyBtn(id, ok, label) {
  const btn = document.getElementById(id);
  if (!ok) return;
  btn.textContent = '✓ COPIADO';
  btn.classList.add('success');
  setTimeout(() => {
    btn.textContent = label;
    btn.classList.remove('success');
  }, 1800);
}

/* === SKILL TREE UI === */
function showSkillTree() {
  const grid = document.getElementById('skilltree-grid');
  const bilisEl = document.getElementById('skilltree-bilis');
  bilisEl.textContent = Bilis.get();

  grid.innerHTML = '';
  SkillTree.getAll().forEach(skill => {
    const lvl = SkillTree.getLevel(skill.id);
    const maxed = lvl >= skill.max;
    const cost = SkillTree.getNextCost(skill.id);
    const canBuy = !maxed && cost !== null && Bilis.get() >= cost;
    const card = document.createElement('div');
    card.className = 'ach-card skill-card ' + (maxed ? 'maxed' : (lvl > 0 ? 'owned' : ''));
    card.innerHTML = `
      <div class="ach-icon">${skill.icon}</div>
      <div class="ach-body">
        <div class="ach-title">${escapeHtml(skill.name)}</div>
        <div class="ach-desc">${escapeHtml(skill.desc)}</div>
        <div class="skill-level">Nivel ${lvl} / ${skill.max}${maxed ? ' · MAX' : ''}</div>
      </div>
      <button class="skill-card-buy" data-skill="${skill.id}" ${canBuy ? '' : 'disabled'}>
        ${maxed ? 'MAX' : `${cost} 💵`}
      </button>
    `;
    grid.appendChild(card);
  });

  grid.querySelectorAll('.skill-card-buy').forEach(b => {
    b.addEventListener('click', () => {
      if (b.disabled) return;
      const ok = SkillTree.purchase(b.dataset.skill);
      if (ok) {
        SoundEngine.moneyUp();
        showSkillTree();  // re-render
      }
    });
  });

  showScreen('skilltree');
}

/* === CHARACTER SELECT === */
function showCharacterSelect() {
  const grid = document.getElementById('char-cards');
  grid.innerHTML = '';

  let candidates;
  if (state.selectMode === 'legendary') {
    const unlocked = Legendary.getUnlockedList();
    if (unlocked.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 60px; color: var(--ink-soft); font-style: italic;">
          No tenés ningún legendario desbloqueado todavía. Cumplí logros para conseguirlos.<br><br>
          <button class="reroll-btn" onclick="document.querySelector('.stoggle[data-mode=random]').click()">← Volver a random</button>
        </div>
      `;
      showScreen('select');
      return;
    }
    candidates = pickN(unlocked, Math.min(3, unlocked.length)).map(l => Legendary.buildCharFromLegendary(l));
  } else {
    candidates = [generateCharacter(), generateCharacter(), generateCharacter()];
  }

  // Pre-apply skill tree to preview stats (without mutating original)
  candidates.forEach(char => SkillTree.applyAllToChar(char));

  candidates.forEach((char, idx) => {
    const isLeg = char.isLegendary;
    const synergies = SynergyEngine.getActiveSynergies(char);
    const card = document.createElement('div');
    card.className = 'char-card' + (isLeg ? ' legendary' : '');
    card.innerHTML = `
      <div class="cc-avatar" id="cc-avatar-${idx}"></div>
      <div>
        <div class="cc-name">${isLeg ? '⭐ ' : ''}${escapeHtml(char.name)}</div>
        <div class="cc-meta">${char.age} años</div>
      </div>
      <div class="cc-prof">${escapeHtml(char.profession)}</div>
      <div class="cc-tags">
        ${char.physicalDefects.slice(0, 2).map(d => `<span class="cc-tag">${escapeHtml(d)}</span>`).join('')}
        ${char.mentalDefects.slice(0, 1).map(d => `<span class="cc-tag">${escapeHtml(d)}</span>`).join('')}
      </div>
      <div class="cc-stats">
        <span>❤ ${char.stats.health}</span><span>🧠 ${char.stats.sanity}</span><span>💰 ${char.stats.money}</span><span>🍀 ${char.stats.luck}</span>
      </div>
      ${synergies.length > 0 ? `<div style="font-size:11px; color:var(--blood-bright); font-family:'Courier Prime',monospace; padding:6px; background:rgba(199,48,48,0.1); border-left:2px solid var(--blood-bright);">⚡ ${synergies.length} sinergia${synergies.length > 1 ? 's' : ''} activa${synergies.length > 1 ? 's' : ''}</div>` : ''}
      <div class="cc-pick">${isLeg ? 'JUGAR LEGENDARIO' : 'ELEGIR ESTE FRACASADO'}</div>
    `;
    card.addEventListener('click', () => {
      SoundEngine.choose();
      startNewGameWith(char);
    });
    grid.appendChild(card);
    renderAvatar(char, document.getElementById(`cc-avatar-${idx}`));
  });
  showScreen('select');
}

/* === NEW GAME === */
function startNewGameWith(char) {
  resetScenarioHistory();
  state.character = char;
  state.sceneCount = 0;
  state._lastCause = null;
  state._pendingDeath = null;
  state._wasCritical = false;
  char._counts = {};
  char._flagSetCount = {};
  char._bossesSeen = [];

  // Difficulty mods
  Difficulty.applyToStats(char);

  // Init combo, inventory, objectives
  Combo.init(char);
  Inventory.init(char);
  state.objectives = Objectives.generateForRun();

  // Apply legacy from previous run
  const legacy = Profile.consumeLegacy();
  if (legacy) {
    const applied = Legacy.applyLegacyToChar(char, legacy);
    Legacy.showLegacyNotice(applied);
  }

  SoundEngine.newCharacter();

  renderCharacterInfo(char);
  renderStats(char);
  renderTraumas(char);
  renderHud(char);
  renderFlags(char);
  renderObjectives();
  renderInventory();
  renderSynergiesPanel();
  renderCombo();
  renderBilisHud();
  renderAvatar(char, document.getElementById('avatar-container'));

  document.getElementById('log-list').innerHTML = '';
  document.getElementById('consequence-box').hidden = true;

  // Apply visual filter classes (cataratas, miopía, etc.) to game screen
  const gameScreen = document.getElementById('screen-game');
  gameScreen.className = 'screen active';
  Effects.getViewClasses(char).forEach(c => gameScreen.classList.add(c));

  showScreen('game');
  presentScenario();
}

/* === SCENARIO === */
function presentScenario() {
  state.sceneCount++;
  document.getElementById('scene-num').textContent = state.sceneCount;
  SoundEngine.nextScene();

  state.currentScenario = nextScenario(state.character, state.sceneCount);

  const card = document.getElementById('scenario-card');
  card.classList.remove('fade-in');
  void card.offsetWidth;
  card.classList.add('fade-in');

  const isBoss = state.currentScenario.isBoss;
  const textEl = document.getElementById('scenario-text');
  textEl.textContent = Effects.transformText(state.currentScenario.text, state.character);
  if (isBoss) card.classList.add('boss-scene');
  else card.classList.remove('boss-scene');

  // Critical mode check
  applyCriticalMode();

  const opts = document.getElementById('options-container');
  opts.innerHTML = '';
  state.currentScenario.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    const letter = ['A', 'B', 'C'][i];

    // Risk preview
    const preview = Preview.computePreview(state.character, opt);
    const previewText = Preview.formatPreview(preview);
    const riskLevel = Preview.getRiskLevel(preview);
    const synergyTag = preview.synergy
      ? `<span class="option-synergy">${escapeHtml(preview.synergy.name)}</span>`
      : '';

    const optText = Effects.transformText(opt.text, state.character);
    btn.innerHTML = `
      <div>
        <span class="option-letter">${letter}.</span> ${escapeHtml(optText)} ${synergyTag}
      </div>
      <span class="option-preview risk-${riskLevel}">${previewText}</span>
    `;
    btn.addEventListener('click', () => handleChoice(i));
    opts.appendChild(btn);
  });

  document.getElementById('consequence-box').hidden = true;
}

/* === CHOICE HANDLING === */
function handleChoice(idx) {
  const option = state.currentScenario.options[idx];
  const char = state.character;
  SoundEngine.choose();

  document.querySelectorAll('.option-btn').forEach(b => b.disabled = true);

  if (!char._counts) char._counts = {};
  char._counts[option.impact] = (char._counts[option.impact] || 0) + 1;

  const diff = Difficulty.getActive();
  if (diff.instantDeathOnViolence && option.impact === 'violencia') {
    char.stats.health = 0;
  }

  (option.setFlags || []).forEach(f => {
    if (!char._flagSetCount) char._flagSetCount = {};
    char._flagSetCount[f] = (char._flagSetCount[f] || 0) + 1;
  });

  // Combat trigger for violencia
  if (Combat.shouldEnterCombat(option, state.currentScenario, char)) {
    Combat.startCombat(char, state.currentScenario, option, (combatResult) => {
      finalizeChoice(option, combatResult);
    });
    return;
  }

  const result = applyChoice(char, option, state.currentScenario);
  finalizeChoice(option, result);
}

function finalizeChoice(option, result) {
  const char = state.character;

  // Combo update
  const combo = Combo.update(char, option.impact, result.deltas);

  // Money bonus from combo
  if (result.deltas.moneyDelta > 0 && combo.multiplier > 1) {
    const bonus = Combo.applyBonus(char, result.deltas.moneyDelta) - result.deltas.moneyDelta;
    if (bonus > 0) {
      char.stats.money += bonus;
      result.deltas.moneyDelta += bonus;
    }
  }

  // Record stats globally
  Profile.recordImpact(option.impact);
  if ((result.deltas.healthDelta || 0) < -20) {
    Profile.recordWorstChoice(option.text, Math.abs(result.deltas.healthDelta));
  }

  // Sounds
  if (result.newTrauma) SoundEngine.trauma();
  else if (result.deltas.healthDelta < -10) SoundEngine.hit();
  if (result.deltas.moneyDelta > 100) SoundEngine.moneyUp();
  else if (result.deltas.moneyDelta < -100) SoundEngine.moneyDown();

  // Animations
  const left = document.querySelector('.left-panel');
  left.classList.remove('flash');
  void left.offsetWidth;
  left.classList.add('flash');

  if (result.newTrauma) {
    const avatar = document.getElementById('avatar-container');
    avatar.classList.remove('shake');
    void avatar.offsetWidth;
    avatar.classList.add('shake');
  }

  renderStats(char);
  renderTraumas(char);
  renderHud(char);
  renderFlags(char);
  renderCombo();
  renderInventory();
  if (result.newTrauma) renderAvatar(char, document.getElementById('avatar-container'));

  // Critical mode
  applyCriticalMode();

  // Objectives check
  const completed = Objectives.check(char, state.objectives);
  completed.forEach((o, i) => {
    setTimeout(() => Objectives.showCompletedToast(o), i * 600);
  });
  if (completed.length > 0) renderObjectives();

  // Random chance to drop item
  if (Math.random() < 0.15) {
    Inventory.addRandomItem(char);
    renderInventory();
  }

  // Show consequence
  let conseqText = Effects.transformText(result.narrative, char);
  const deltaStr = formatDeltas(result.deltas, result.newTrauma);
  if (deltaStr) conseqText += '\n\n' + deltaStr;
  if (combo.multiplier > 1.4) {
    conseqText += `\n🔥 COMBO x${combo.multiplier.toFixed(1)}`;
  }

  // Apply on-turn drain (hemofílico, diabético, etc.)
  const drain = Effects.applyOnTurnDrain(char);
  if (drain > 0) {
    conseqText += `\n💀 Tu cuerpo te drena -${drain.toFixed(1)} hp/turno (defectos crónicos)`;
    renderStats(char);
    // Check muerte por drain
    if (char.stats.health <= 0) {
      state._pendingDeath = 'accumulated';
    }
  }

  document.getElementById('consequence-text').textContent = conseqText;
  document.getElementById('consequence-box').hidden = false;

  addToLog(state.sceneCount, option.text, result.narrative);

  // Win condition check
  if (char.daysAlive >= 50 && !state._pendingWin) {
    state._pendingWin = true;
    document.getElementById('btn-next').textContent = "🏆 LEYENDA DEL BARRIO 🏆";
    return;
  }

  if (result.deathCause) {
    state._pendingDeath = result.deathCause;
    document.getElementById('btn-next').textContent = "VER EL FINAL ☠";
  } else {
    state._pendingDeath = null;
    document.getElementById('btn-next').textContent = "SEGUIR HUNDIÉNDOSE →";
  }
}

function applyCriticalMode() {
  const char = state.character;
  const isCritical = char.stats.health < 15 && char.stats.health > 0;
  const right = document.querySelector('.right-panel');
  if (!right) return;
  if (isCritical && !state._wasCritical) {
    state._wasCritical = true;
    right.classList.add('critical-mode');
    // Flash "AGUANTÁ!" banner
    const banner = document.createElement('div');
    banner.className = 'critical-banner';
    banner.textContent = '¡AGUANTÁ!';
    document.body.appendChild(banner);
    SoundEngine.hit();
    setTimeout(() => SoundEngine.hit(), 200);
    setTimeout(() => banner.remove(), 600);
  } else if (!isCritical && state._wasCritical) {
    state._wasCritical = false;
    right.classList.remove('critical-mode');
  }
}

function formatDeltas(deltas, trauma) {
  const parts = [];
  if (deltas.healthDelta) parts.push(`❤ ${deltas.healthDelta > 0 ? '+' : ''}${deltas.healthDelta}`);
  if (deltas.sanityDelta) parts.push(`🧠 ${deltas.sanityDelta > 0 ? '+' : ''}${deltas.sanityDelta}`);
  if (deltas.moneyDelta) parts.push(`💰 ${deltas.moneyDelta > 0 ? '+' : ''}$${Math.abs(deltas.moneyDelta)}`);
  if (trauma) parts.push(`🩸 ${trauma.label}`);
  return parts.length ? '[ ' + parts.join('  ·  ') + ' ]' : '';
}

function nextTurn() {
  if (state._pendingWin) {
    state._pendingWin = false;
    endGameWin();
    return;
  }
  if (state._pendingDeath) {
    endGame(state._pendingDeath);
    return;
  }
  presentScenario();
}

/* === END GAME (DEATH) === */
function endGame(cause) {
  const char = state.character;
  state._lastCause = cause;
  SoundEngine.stopDrone();
  if (cause === 'suicide') SoundEngine.suicide();
  else SoundEngine.death();

  // Iron Diablo mode: wipe profile
  const diff = Difficulty.getActive();
  if (diff.deathOnEnd) {
    if (confirm('IRON DIABLO: Tu personaje murió. Esto borrará TODO tu progreso (logros, perlas, stats). ¿Confirmás?')) {
      Profile.reset();
    }
  }

  // Bilis earnings
  const earned = Bilis.calculateRunEarnings(char, cause);
  Bilis.add(earned, `Run de ${char.name}`);

  document.getElementById('bilis-earned').textContent = `+${earned} BILIS ganados`;

  const deathNarr = generateDeath(char, cause);
  document.getElementById('death-narrative').textContent = deathNarr;

  document.getElementById('death-name').textContent = char.name;
  document.getElementById('death-age').textContent = char.age + ' años';
  document.getElementById('death-prof').textContent = char.profession;
  document.getElementById('death-days').textContent = char.daysAlive;
  document.getElementById('death-choices').textContent = char.choicesMade;
  document.getElementById('death-traumas').textContent = char.traumas.length;
  document.getElementById('death-sanity').textContent = char.stats.sanity;
  document.getElementById('death-cause').textContent = causeLabel(cause);
  document.getElementById('mockery-text').textContent = getMockery(char, cause);

  const fakeList = document.getElementById('fake-stats-list');
  fakeList.innerHTML = '';
  FakeStats.generate(char, cause).forEach(line => {
    const li = document.createElement('li');
    li.textContent = line;
    fakeList.appendChild(li);
  });

  Profile.recordGameEnd(char, cause);
  Perlas.pickQuote();
  Perlas.detectPerla(char, cause);
  const generatedLegacy = Legacy.generateLegacy(char, cause);
  if (generatedLegacy) Profile.setLegacy(generatedLegacy);

  Profile.addHallOfShame({
    name: char.name, age: char.age, profession: char.profession,
    daysAlive: char.daysAlive,
    traumas: char.traumas.map(t => ({ ...t })),
    avatarSeed: char.avatarSeed,
    deathCause: causeLabel(cause),
    timestamp: Date.now()
  });

  saveHighscore({
    name: char.name, daysAlive: char.daysAlive,
    traumas: char.traumas.length, finalSanity: char.stats.sanity,
    deathCause: causeLabel(cause)
  });
  renderHighscores();

  // Biografía completa
  const bioMedium = Biography.generateMedium(char, cause);
  const bioLong = Biography.generateLong(char, cause);
  const bioContent = document.getElementById('death-bio-content');
  if (bioContent) {
    bioContent.textContent = bioMedium;
    document.querySelectorAll('#screen-death .dm-bio-tab').forEach(t => {
      const newT = t.cloneNode(true);
      t.parentNode.replaceChild(newT, t);
      newT.addEventListener('click', () => {
        document.querySelectorAll('#screen-death .dm-bio-tab').forEach(x => x.classList.remove('active'));
        newT.classList.add('active');
        bioContent.textContent = newT.dataset.len === 'long' ? bioLong : bioMedium;
      });
    });
    const saveBtn = document.getElementById('btn-save-bio');
    if (saveBtn) {
      const newSave = saveBtn.cloneNode(true);
      saveBtn.parentNode.replaceChild(newSave, saveBtn);
      newSave.addEventListener('click', () => {
        const activeLen = document.querySelector('#screen-death .dm-bio-tab.active')?.dataset.len;
        Biography.downloadAsText(activeLen === 'long' ? bioLong : bioMedium, char);
      });
    }
  }

  document.getElementById('streak-text').textContent = Streak.shareCard(char, cause);

  const best = getBestRecord();
  if (best) document.getElementById('hud-record').textContent = best + 'd';

  updateIntroBilis();
  showScreen('death');

  setTimeout(() => {
    const newly = Achievements.checkAll(char, cause);
    Achievements.showAllToasts(newly);
  }, 600);
}

/* === END GAME (WIN — DAY 50) === */
function endGameWin() {
  const char = state.character;
  state._lastCause = 'leyenda';
  SoundEngine.stopDrone();
  SoundEngine.moneyUp();
  setTimeout(() => SoundEngine.moneyUp(), 200);
  setTimeout(() => SoundEngine.moneyUp(), 400);

  Bilis.add(500, `LEYENDA — ${char.name}`);

  document.getElementById('win-narrative').textContent =
    `${char.name} llegó a los ${char.daysAlive} días vivos. Imposible. ` +
    `Acumuló ${char.traumas.length} traumas, ${char.choicesMade} decisiones lamentables, ` +
    `y aún así sigue caminando por el barrio. La gente le tiene miedo. ` +
    `Los pibes lo señalan. Es leyenda. ` +
    `Hasta que el destino lo alcance.`;

  document.getElementById('win-stats').innerHTML = `
    <div><b>${char.name}</b> (${char.age} años)</div>
    <div>${char.profession}</div>
    <div style="margin-top: 10px;">❤ ${char.stats.health} · 🧠 ${char.stats.sanity} · 💰 $${char.stats.money}</div>
    <div>${char.daysAlive} días · ${char.traumas.length} traumas · ${char.choicesMade} decisiones</div>
  `;

  Profile.recordGameEnd(char, 'win');
  Profile.update(p => {
    if (!p.legendarySurvivors) p.legendarySurvivors = [];
    p.legendarySurvivors.push({
      name: char.name, age: char.age, days: char.daysAlive,
      avatarSeed: char.avatarSeed, traumas: char.traumas.map(t => ({ ...t })),
      timestamp: Date.now()
    });
  });

  updateIntroBilis();
  showScreen('win');

  setTimeout(() => {
    const newly = Achievements.checkAll(char, 'win');
    Achievements.showAllToasts(newly);
  }, 800);
}

function causeLabel(cause) {
  return {
    physical: 'Muerte violenta',
    suicide: 'Suicidio',
    mafia: 'Ajuste de cuentas',
    accumulated: 'Carga acumulada'
  }[cause] || 'Desconocida';
}

function addToLog(sceneNum, choice, narrative) {
  const ul = document.getElementById('log-list');
  const li = document.createElement('li');
  li.innerHTML = `<b>#${sceneNum}</b> ${escapeHtml(choice)} → <i>${escapeHtml(narrative)}</i>`;
  ul.prepend(li);
}

function showScreen(name) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('screen-' + name).classList.add('active');
}

/* === RENDERERS === */
function renderObjectives() {
  const ul = document.getElementById('list-objectives');
  if (!ul) return;
  ul.innerHTML = '';
  state.objectives.forEach(o => {
    const li = document.createElement('li');
    li.className = o.completed ? 'done' : '';
    li.innerHTML = `${escapeHtml(o.desc)}<span class="obj-reward">+${o.reward} bilis</span>`;
    ul.appendChild(li);
  });
}

function renderInventory() {
  const char = state.character;
  if (!char) return;
  const box = document.getElementById('inventory-box');
  const list = document.getElementById('list-inventory');
  const items = Inventory.getItems(char);
  if (items.length === 0) {
    box.hidden = true;
    return;
  }
  box.hidden = false;
  list.innerHTML = '';
  items.forEach((it, idx) => {
    const span = document.createElement('span');
    span.className = 'inv-item';
    span.innerHTML = `<span class="inv-icon">${it.icon}</span>${escapeHtml(it.name)}`;
    span.title = it.desc;
    span.addEventListener('click', () => {
      if (it.type === 'combat') {
        alert('Este item solo se usa en combate.');
        return;
      }
      const result = Inventory.useItem(it.id, char, null);
      if (result) {
        document.getElementById('consequence-text').textContent = result.narrative;
        document.getElementById('consequence-box').hidden = false;
        renderStats(char);
        renderInventory();
        renderFlags(char);
        SoundEngine.moneyUp();
      }
    });
    list.appendChild(span);
  });
}

function renderSynergiesPanel() {
  const char = state.character;
  if (!char) return;
  const container = document.getElementById('synergies-container');
  if (!container) return;
  container.innerHTML = SynergyEngine.renderSynergiesPanel(char);
}

function renderCombo() {
  const char = state.character;
  if (!char) return;
  const combo = char._combo || { streak: 0, multiplier: 1 };
  const hud = document.getElementById('combo-hud');
  const val = document.getElementById('hud-combo');
  if (combo.streak >= 2) {
    hud.hidden = false;
    val.textContent = `x${combo.multiplier.toFixed(1)} (${combo.streak})`;
  } else {
    hud.hidden = true;
  }
}

function renderBilisHud() {
  document.getElementById('hud-bilis').textContent = Bilis.get();
}

function escapeHtml(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[c]);
}
