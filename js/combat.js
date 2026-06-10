/* === COMBAT (Pokemon-style) ===
 * State machine driving CombatUI.
 * Renders intro, battle, applies actions, resolves outcome. */

const Combat = (() => {

  const ENEMY_TEMPLATES = [
    { name: 'Patovica', hp: 80, atk: 18, def: 6, weapon: 'puños como yunque', desc: 'gordo con cuello de toro' },
    { name: 'Pibe chorro', hp: 35, atk: 12, def: 2, weapon: 'cuchillo carnicero', desc: 'flaco re drogado' },
    { name: 'Sicario freelance', hp: 60, atk: 25, def: 8, weapon: 'Bersa calibre 22', desc: 'profesional, te mira a los ojos' },
    { name: 'Barrabrava de la 12', hp: 70, atk: 16, def: 5, weapon: 'cadena de hierro', desc: 'pelado con tatuaje en el cuello' },
    { name: 'Travesti con cuchillo', hp: 45, atk: 14, def: 4, weapon: 'tacos puntiagudos', desc: 'enojada, gritando' },
    { name: 'Cobrador apostólico', hp: 65, atk: 17, def: 6, weapon: 'bate con clavos', desc: 'frío, calculador' },
    { name: 'Cana corrupto', hp: 75, atk: 20, def: 10, weapon: 'pistola reglamentaria', desc: 'sonríe mientras te apunta' },
    { name: 'Jubilada armada', hp: 30, atk: 22, def: 1, weapon: 'escopeta recortada', desc: 'no le tiembla el pulso' },
    { name: 'Carnicero motosierra', hp: 90, atk: 28, def: 4, weapon: 'motosierra encendida', desc: 'sin habilitación' },
    { name: 'Mafioso polaco', hp: 70, atk: 22, def: 8, weapon: 'Glock 17', desc: 'no habla español, pero entiende plata' }
  ];

  let state = null;

  function shouldEnterCombat(option, scenario, char) {
    if (option.impact !== 'violencia') return false;
    if (Math.random() > 0.70) return false;
    return true;
  }

  function startCombat(char, scenario, option, onResolve) {
    const enemyCount = randomBetween(1, scenario.isBoss ? 3 : 2);
    const enemies = [];
    for (let i = 0; i < enemyCount; i++) {
      const tmpl = pick(ENEMY_TEMPLATES);
      const hpJitter = randomBetween(-10, 10);
      enemies.push({
        ...tmpl,
        hp: tmpl.hp + hpJitter,
        maxHp: tmpl.hp + hpJitter,
        alive: true,
        id: 'e_' + i
      });
    }

    state = {
      char,
      scenario,
      option,
      enemies,
      turn: 0,
      log: [],
      onResolve,
      playerDefending: false,
      fleeAttempts: 0,
      actions: {
        attack: playerAttack,
        defend: playerDefend,
        flee: playerFlee,
        openItem: openItemMenu
      }
    };

    // Pause drone, ramp battle music? For now just intro.
    CombatUI.playIntro(() => {
      CombatUI.render(state);
    });
  }

  function calcPlayerAtk(char) {
    const baseAtk = 18;
    const violentSkills = (char.skills || []).filter(s =>
      /estrangular|cuchillo|golpe|esconder cadáver|atacar/i.test(s)
    ).length;
    return baseAtk + violentSkills * 4 + Math.floor((char.stats.luck || 10) / 3);
  }

  function calcPlayerDef(char) {
    let def = 5;
    const debilitating = (char.physicalDefects || []).filter(d =>
      /silla de ruedas|sin piernas|enano|obeso mórbido|sin brazo|manco|joroba/i.test(d)
    ).length;
    return Math.max(1, def - debilitating * 2);
  }

  function playerAttack(targetId) {
    const enemy = state.enemies.find(e => e.id === targetId);
    if (!enemy || !enemy.alive) return;
    const atk = calcPlayerAtk(state.char);

    // Miss check (5%)
    if (Math.random() < 0.05) {
      state.log.push({ side: 'player', text: `Tirás contra ${enemy.name} y FALLÁS como un boludo.` });
      CombatUI.render(state);
      CombatUI.playMissEffect(targetId);
      SoundEngine.click && SoundEngine.click();
      endPlayerTurn();
      return;
    }

    const isCrit = Math.random() < 0.15;
    let dmg = Math.max(1, atk - enemy.def + randomBetween(-5, 8));
    if (isCrit) dmg = Math.round(dmg * 1.8);
    enemy.hp -= dmg;
    state.log.push({ side: 'player', text: `Golpeás a ${enemy.name} por ${dmg}${isCrit ? ' ¡CRÍTICO!' : ''} de daño.` });
    SoundEngine.hit && SoundEngine.hit();
    CombatUI.render(state);
    CombatUI.playAttackEffect(targetId, isCrit);
    CombatUI.playDamageNumber(`[data-enemy-id="${targetId}"]`, dmg, isCrit);

    if (enemy.hp <= 0) {
      enemy.alive = false;
      state.log.push({ side: 'kill', text: `💀 ${enemy.name} cae. ${pick(['Sangre por todos lados.', 'Se quedó duro.', 'Ni se quejó.', 'Hizo ruido de hueso al caer.'])}` });
      SoundEngine.trauma && SoundEngine.trauma();
      setTimeout(() => CombatUI.render(state), 500);
    }
    endPlayerTurn();
  }

  function playerDefend() {
    state.playerDefending = true;
    state.log.push({ side: 'player', text: `${state.char.name.split(' ')[0]} se cubre. Defensa duplicada.` });
    SoundEngine.click && SoundEngine.click();
    CombatUI.render(state);
    CombatUI.playDefendEffect();
    endPlayerTurn();
  }

  function playerFlee() {
    state.fleeAttempts++;
    const fleeBonus = state.char._fleeBonus || 0;
    const successChance = 0.4 + (state.char.stats.luck || 10) / 50 - state.fleeAttempts * 0.1 + fleeBonus;
    if (Math.random() < successChance) {
      state.log.push({ side: 'player', text: '¡Lográs escapar! Pero no fue heroico.' });
      CombatUI.render(state);
      CombatUI.playFleeEffect();
      setTimeout(() => resolve('flee'), 900);
    } else {
      state.log.push({ side: 'player', text: 'Intentaste huir pero te alcanzan. Te golpean por la espalda.' });
      state.char.stats.health -= 8;
      CombatUI.render(state);
      CombatUI.playFleeEffect();
      setTimeout(() => CombatUI.playPlayerHitEffect(), 300);
      setTimeout(enemyTurn, 800);
    }
  }

  function openItemMenu() {
    if (!Inventory || Inventory.getItems(state.char).length === 0) {
      state.log.push({ side: 'item', text: 'No tenés items utilizables.' });
      CombatUI.render(state);
      return;
    }
    const items = Inventory.getItems(state.char);
    const menu = document.querySelector('.battle-menu');
    if (!menu) return;
    menu.innerHTML = items.map(it => `
      <button class="bm-btn bm-use-item" data-item="${it.id}" title="${escapeAttr(it.desc)}">
        ${it.icon} ${escapeText(it.name)}
      </button>
    `).join('') + `<button class="bm-btn bm-back">← Volver</button>`;
    menu.querySelectorAll('.bm-use-item').forEach(b => {
      b.addEventListener('click', () => playerUseItem(b.dataset.item));
    });
    menu.querySelector('.bm-back').addEventListener('click', () => CombatUI.render(state));
  }

  function playerUseItem(itemId) {
    const used = Inventory.useItem(itemId, state.char, state);
    if (used) {
      state.log.push({ side: 'item', text: used.narrative });
      SoundEngine.moneyUp && SoundEngine.moneyUp();
      CombatUI.render(state);
      CombatUI.playItemEffect();
      if (state.enemies.every(e => !e.alive)) {
        setTimeout(() => resolve('victory'), 1100);
        return;
      }
      endPlayerTurn();
    }
  }

  function endPlayerTurn() {
    if (state.enemies.every(e => !e.alive)) {
      setTimeout(() => resolve('victory'), 600);
      return;
    }
    setTimeout(enemyTurn, 900);
  }

  function enemyTurn() {
    const alive = state.enemies.filter(e => e.alive);
    let i = 0;
    const playOne = () => {
      if (i >= alive.length) {
        state.playerDefending = false;
        state.turn++;
        if (state.char.stats.health <= 0) {
          state.char.stats.health = 0;
          CombatUI.render(state);
          setTimeout(() => resolve('defeat'), 800);
          return;
        }
        CombatUI.render(state);
        return;
      }
      const enemy = alive[i];
      const def = calcPlayerDef(state.char) * (state.playerDefending ? 2 : 1);
      const dmg = Math.max(1, enemy.atk - def + randomBetween(-4, 6));
      state.char.stats.health -= dmg;
      state.log.push({ side: 'enemy', text: `${enemy.name} te ataca con ${enemy.weapon}. -${dmg} HP` });
      SoundEngine.hit && SoundEngine.hit();
      CombatUI.render(state);
      CombatUI.playPlayerHitEffect();
      CombatUI.playDamageNumber('.player-sprite-wrap', dmg, false);
      i++;
      setTimeout(playOne, 800);
    };
    playOne();
  }

  function resolve(outcome) {
    const char = state.char;
    const kills = state.enemies.filter(e => !e.alive).length;
    const survivors = state.enemies.filter(e => e.alive).length;

    let result = {
      narrative: '',
      deltas: { healthDelta: 0, sanityDelta: 0, moneyDelta: 0 },
      newTrauma: null,
      deathCause: null
    };

    if (outcome === 'victory') {
      result.narrative = `Saliste vivo. Mataste a ${kills} ${kills === 1 ? 'tipo' : 'tipos'}.`;
      result.deltas.sanityDelta = -kills * 8;
      result.deltas.moneyDelta = kills * randomBetween(100, 400);
      if (kills > 0) {
        if (!char.storyContext.pendingFlags.includes('mato_a_alguien')) {
          char.storyContext.pendingFlags.push('mato_a_alguien');
        }
        if (kills >= 2 && !char.storyContext.pendingFlags.includes('policia_busca')) {
          char.storyContext.pendingFlags.push('policia_busca');
        }
      }
      if (Math.random() < 0.4) {
        result.newTrauma = generateRandomTrauma(char);
        if (result.newTrauma) {
          char.traumas.push(result.newTrauma);
          char.stats.health -= result.newTrauma.severity;
        }
      }
      SoundEngine.moneyUp && SoundEngine.moneyUp();
    } else if (outcome === 'flee') {
      result.narrative = `Huiste. ${survivors > 0 ? `${survivors} quedaron buscándote.` : 'Pero ya no había vuelta.'}`;
      result.deltas.sanityDelta = -15;
      result.deltas.healthDelta = -randomBetween(5, 15);
      if (survivors > 0 && Math.random() < 0.5) {
        if (!char.storyContext.pendingFlags.includes('debe_mafia')) {
          char.storyContext.pendingFlags.push('debe_mafia');
        }
      }
    } else if (outcome === 'defeat') {
      result.narrative = `Te dejaron tirado. Apenas respirás. ${pick(['Te dieron por muerto.', 'Sangre en la vereda.', 'Apenas te moviste.'])}`;
      result.deltas.healthDelta = -10;
      result.newTrauma = generateRandomTrauma(char);
      if (result.newTrauma) char.traumas.push(result.newTrauma);
      result.deathCause = 'physical';
    }

    char.stats.health = Math.max(0, char.stats.health);
    char.stats.sanity = Math.max(0, char.stats.sanity + result.deltas.sanityDelta);
    char.stats.money += result.deltas.moneyDelta;

    CombatUI.closeUI();
    const onResolve = state.onResolve;
    state = null;
    setTimeout(() => onResolve(result), 500);
  }

  function escapeAttr(s) {
    return String(s ?? '').replace(/"/g, '&quot;');
  }
  function escapeText(s) {
    return String(s ?? '').replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[c]);
  }

  return { shouldEnterCombat, startCombat };
})();
