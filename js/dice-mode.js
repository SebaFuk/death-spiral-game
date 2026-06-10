/* === MODO DADO ===
 * Char random único. Tirás dado 6 caras (+ 10% chance combo cara 7).
 * Historia turn-by-turn coherente. Termina cuando sale 6 (muerte). */

const DiceMode = (() => {

  let char = null;
  let storyLog = [];        // array de párrafos coherentes
  let turnCount = 0;
  let lastFace = null;
  let pendingDeath = false;

  /* === FACE OUTCOMES (mini-historias coherentes) === */

  const FACE_HANDLERS = {
    1: handleContinue,    // Continuar normal
    2: handleTwist,       // Twist crazy
    3: handleEnemy,       // Aparece enemigo (combat narrado)
    4: handleOpportunity, // Oportunidad turbia
    5: handleMemory,      // Recuerdo / flashback
    6: handleSuddenDeath  // Final súbito
  };

  /* === MAIN FLOW === */

  function start() {
    // Char random ÚNICO sin elección
    char = generateCharacter();
    if (typeof Difficulty !== 'undefined') Difficulty.applyToStats(char);
    if (typeof SkillTree !== 'undefined') SkillTree.applyAllToChar(char);
    if (typeof Inventory !== 'undefined') Inventory.init(char);

    storyLog = [];
    turnCount = 0;
    lastFace = null;
    pendingDeath = false;

    // Intro biográfica corta
    const intro = generateIntro(char);
    storyLog.push(intro);

    renderUI();
  }

  function stripParens(s) {
    return String(s || '').replace(/\s*\([^)]*\)/g, '').trim();
  }

  function generateIntro(char) {
    const defects = char.physicalDefects.concat(char.mentalDefects).slice(0, 3).map(stripParens);
    const prof = stripParens(char.profession);
    return `Esta es la historia de ${char.name}, ${char.age} años, ${prof.toLowerCase()}. Cargaba con ${defects.join(', ').toLowerCase()}. Su suerte estaba escrita en los dados.`;
  }

  function rollDice() {
    if (pendingDeath) return;
    turnCount++;

    // 10% chance combo. Si combo, cara visible = 7 (combo), después tiramos 2 dados.
    const isCombo = Math.random() < 0.10;

    if (isCombo) {
      // Tira cara 7 en cubo principal
      Dice3D.roll(7, () => {
        showFaceReveal(7, Dice3D.FACE_LABELS[7], true);
        setTimeout(() => triggerComboRoll(), 1200);
      });
      return;
    }

    // Roll normal: cara 6 al 10%, otras 18% c/u
    let face;
    const r = Math.random();
    if (r < 0.10) face = 6;
    else {
      const others = Math.floor(((r - 0.10) / 0.90) * 5) + 1;
      face = Math.min(5, others);
    }
    lastFace = face;

    if (typeof Dice3D !== 'undefined') {
      Dice3D.roll(face, () => afterSingleRoll(face));
    } else {
      setTimeout(() => afterSingleRoll(face), 800);
    }
  }

  function afterSingleRoll(face) {
    const faceInfo = Dice3D?.FACE_LABELS?.[face] || { name: 'CARA ' + face, icon: '🎲' };
    showFaceReveal(face, faceInfo, false);
    setTimeout(() => executeFace(face), 1200);
  }

  function triggerComboRoll() {
    // Genera 2 caras 1-5 (cara 6 NO en combo — sería injusto morir en combo)
    // Pero usuario dijo "no debe ser posible q salga la cara de 7". Las 1-6 sí pueden salir.
    // Permitimos 1-6 ambos pero no 7.
    const face1 = rollNonComboFace();
    const face2 = rollNonComboFace();

    appendStory(`⚡ COMBO! Tiraste 2 dados al mismo tiempo. La realidad se parte en dos eventos simultáneos.`);
    renderStory();

    if (typeof Dice3D !== 'undefined') {
      Dice3D.rollDual(face1, face2, (f1, f2) => afterComboRoll(f1, f2));
    } else {
      setTimeout(() => afterComboRoll(face1, face2), 1500);
    }
  }

  function rollNonComboFace() {
    // 10% cara 6, 90% otras 1-5
    const r = Math.random();
    if (r < 0.10) return 6;
    return Math.floor(((r - 0.10) / 0.90) * 5) + 1;
  }

  function afterComboRoll(face1, face2) {
    // Muestra ambas caras
    showComboFaceReveal(face1, face2);

    setTimeout(() => {
      appendStory(`▸ Primer evento: cara ${face1} — ${Dice3D.FACE_LABELS[face1].name}.`);
      executeFace(face1);
      if (pendingDeath) return;
      setTimeout(() => {
        appendStory(`▸ Y al mismo tiempo... cara ${face2} — ${Dice3D.FACE_LABELS[face2].name}.`);
        executeFace(face2);
      }, 1500);
    }, 1500);
  }

  function executeFace(face) {
    const handler = FACE_HANDLERS[face];
    if (handler) handler();
    renderStory();
    if (!pendingDeath) {
      enableRoll();
    }
  }

  /* === HANDLERS POR CARA === */

  function handleContinue() {
    const scen = nextScenario(char, turnCount);
    const text = Effects.transformText(scen.text, char);
    // Auto-pick mejor opción según luck o random
    const option = pick(scen.options);
    const optText = Effects.transformText(option.text, char);
    const result = applyChoice(char, option, scen);

    appendStory(`📖 ${text}`);
    appendStory(`→ ${char.name.split(' ')[0]} ${pickPastVerb(option.impact)}: ${optText.toLowerCase()}`);
    appendStory(`✦ ${Effects.transformText(result.narrative, char)}`);

    checkVitals(result);
  }

  function handleTwist() {
    const twists = [
      `Un rayo caído del cielo le pegó a {NPC}. {NPC} no sobrevivió. {NOMBRE} se quedó mirando el cadáver tres horas.`,
      `Apareció {NPC} reclamando que {NOMBRE} le debe {MONTO}. {NOMBRE} no recuerda haber visto a {NPC} antes.`,
      `Sonó el celular. Era la mamá muerta de {NOMBRE}. La conversación duró 14 minutos.`,
      `Un cura excomulgado entró por la ventana y le tiró agua bendita en la cara. Se fue corriendo sin explicar.`,
      `Encontró {OBJETO} en su bolsillo. No sabe cómo llegó ahí. Lo guardó.`,
      `Empezó a llover sangre. Solo sobre {NOMBRE}. Cinco minutos exactos.`,
      `{NPC} le confesó que es su hermano gemelo separado al nacer. Era mentira pero {NOMBRE} le creyó.`,
      `Una jubilada del PAMI le tiró la cartera y le pegó con la sombrilla. Sin motivo aparente.`,
      `Apareció el Diablo. Le ofreció el alma a cambio de un asado. {NOMBRE} aceptó. El Diablo no apareció más.`,
      `Vio el futuro por 3 segundos. No le gustó lo que vio.`
    ];
    const t = fillTwistTemplate(pick(twists));
    appendStory(`🌀 TWIST: ${t}`);
    // Stats hit aleatorio
    const delta = randomBetween(-15, 15);
    char.stats.sanity = Math.max(0, Math.min(100, char.stats.sanity + delta));
    char.stats.health = Math.max(0, Math.min(100, char.stats.health + randomBetween(-10, 5)));
    char.daysAlive += randomBetween(1, 3);
  }

  function handleEnemy() {
    const enemyTypes = ['Patovica', 'Pibe chorro', 'Sicario freelance', 'Barrabrava de la 12', 'Cobrador apostólico', 'Mafioso polaco'];
    const enemy = pick(enemyTypes);
    const lugar = pick(DATA.lugares);

    appendStory(`🩸 Apareció ${enemy} en ${lugar}. Sin saludar, atacó.`);

    // Combat narrado simple
    const playerAtk = 15 + randomBetween(0, 10);
    const enemyAtk = 12 + randomBetween(0, 12);
    let playerDmg = Math.max(2, enemyAtk - randomBetween(2, 6));
    let enemyDmg = Math.max(2, playerAtk - randomBetween(2, 5));

    char.stats.health -= playerDmg;
    appendStory(`⚔ ${char.name.split(' ')[0]} recibió ${playerDmg} de daño. Sangró por la oreja.`);

    if (Math.random() < 0.7) {
      appendStory(`⚔ Pero le devolvió. ${enemy} cayó al piso. ${pick(['Muerto.', 'Apenas respirando.', 'En coma instantáneo.'])}`);
      char.storyContext.pendingFlags = char.storyContext.pendingFlags || [];
      if (!char.storyContext.pendingFlags.includes('mato_a_alguien')) {
        char.storyContext.pendingFlags.push('mato_a_alguien');
      }
      char.stats.sanity -= randomBetween(5, 15);
      char.stats.money += randomBetween(100, 400);
    } else {
      appendStory(`⚔ ${enemy} salió corriendo después de robarle ${randomBetween(200, 800)} pesos.`);
      char.stats.money -= randomBetween(200, 800);
    }

    char.daysAlive += randomBetween(1, 2);
    if (char.traumas.length < 12 && Math.random() < 0.4) {
      const trauma = generateRandomTrauma(char);
      if (trauma) {
        char.traumas.push(trauma);
        appendStory(`🩹 Quedó con ${trauma.label}.`);
      }
    }
  }

  function handleOpportunity() {
    const ops = [
      { text: `Un mafioso peruano le ofreció ${randomBetween(2000, 5000)} pesos por llevar un paquete a {LUGAR}. {NOMBRE} aceptó sin preguntar.`, money: 'add', flags: ['debe_favor_mafia'] },
      { text: `Una jubilada lo confundió con su hijo muerto y le firmó el testamento. {NOMBRE} se quedó con ${randomBetween(5000, 15000)} pesos.`, money: 'big', flags: ['gano_plata'] },
      { text: `Encontró una billetera en {LUGAR} con ${randomBetween(500, 2000)} pesos. Adentro había foto de un bebé muerto. No la devolvió.`, money: 'add' },
      { text: `Le ofrecieron trabajo de sicario por dos pesos. Cobró por adelantado.`, money: 'add', flags: ['debe_favor_mafia'] },
      { text: `Una iglesia evangélica le ofreció ${randomBetween(800, 1500)} pesos por confesarse en vivo. Inventó tres asesinatos. Pagaron.`, money: 'add' },
      { text: `El kiosquero ruso le ofreció comprar cocaína cortada con yeso. {NOMBRE} la compró toda con la promesa de revender.`, money: 'sub', flags: ['debe_mafia'] }
    ];
    const op = pick(ops);
    const t = fillTwistTemplate(op.text);
    appendStory(`💼 OPORTUNIDAD: ${t}`);

    if (op.money === 'add') char.stats.money += randomBetween(500, 2000);
    else if (op.money === 'big') char.stats.money += randomBetween(5000, 15000);
    else if (op.money === 'sub') char.stats.money -= randomBetween(1000, 3000);

    (op.flags || []).forEach(f => {
      char.storyContext.pendingFlags = char.storyContext.pendingFlags || [];
      if (!char.storyContext.pendingFlags.includes(f)) char.storyContext.pendingFlags.push(f);
    });

    char.daysAlive += randomBetween(2, 4);
  }

  function handleMemory() {
    const memories = [
      `Recordó a su {NPC_FAMILIAR}, que murió en el {EVENTO_PASADO}. Lloró sin razón.`,
      `Le vino a la cabeza la primera vez que mató un perro. Tenía 7 años. Le dio orgullo.`,
      `Pensó en {ESPOSA_TIPO}, la mujer que lo abandonó. Sigue siendo lo mejor que le pasó.`,
      `Recordó el día que su madre le dijo 'sos un decepcionante'. Tenía razón.`,
      `Volvió mentalmente al velorio de su abuela. Le robó el anillo del cajón.`,
      `Se acordó del olor del PAMI un lunes a las 7 AM. Le dio náuseas físicas.`,
      `Pensó en {NPC} (el dealer del barrio) y se preguntó si todavía estaría vivo.`,
      `Le vino el flashback de cuando le ganó al sicario en truco. Esa noche se sintió poderoso.`,
      `Recordó haberse despertado en una pensión sin ropa interior. Nunca supo qué pasó.`,
      `Pensó en el cura que lo molestaba de chico. Decidió que algún día iba a volver.`
    ];
    const m = fillTwistTemplate(pick(memories));
    appendStory(`🧠 RECUERDO: ${m}`);

    // Flashback afecta cordura
    char.stats.sanity += randomBetween(-15, 5);
    char.stats.sanity = Math.max(0, Math.min(100, char.stats.sanity));
  }

  function handleSuddenDeath() {
    // Muerte coherente con stats
    let cause = 'physical';
    if (char.stats.sanity <= 30) cause = 'suicide';
    else if (char.stats.money <= -1500) cause = 'mafia';
    else if (char.traumas.length >= 8) cause = 'accumulated';
    else if (char.storyContext?.pendingFlags?.includes('debe_mafia')) cause = 'mafia';
    else if (char.storyContext?.pendingFlags?.includes('mato_a_alguien') && Math.random() < 0.5) cause = 'mafia';

    char.stats.health = 0;
    pendingDeath = true;

    const deathTexts = {
      physical: `💀 Un día normal, {NOMBRE} se cruzó con la persona equivocada. ${pick(['Le partieron la cabeza con un fierro.', 'Lo atropelló un colectivo de la línea 60.', 'Recibió un balazo perdido en {LUGAR}.', 'Se cayó borracho en un pozo y nadie lo escuchó gritar.'])}`,
      suicide: `💀 La cordura no le dio para más. ${pick(['Se tiró del balcón del PAMI.', 'Se ahogó solo en la pileta del Polaco.', 'Se cortó las venas con una botella de fernet.', 'Se ahorcó con su propia campera en el baño de un boliche.'])}`,
      mafia: `💀 Mandaron al cobrador. ${pick(['Lo encontraron en pedazos en el Riachuelo.', 'Apareció colgado del puente de Avellaneda.', 'Lo metieron en el baúl de un Falcon blanco. Nunca apareció.', 'Le dieron 17 puñaladas en un descampado.'])}`,
      accumulated: `💀 El cuerpo dijo basta. ${pick(['Convulsionó en {LUGAR} y no se levantó más.', 'Se desplomó pidiendo agua.', 'La sangre le falló. Todos los traumas le pasaron factura.', 'Su corazón dijo "hasta acá".'])}`
    };

    const txt = fillTwistTemplate(deathTexts[cause] || deathTexts.physical);
    appendStory(txt);
    appendStory(`Tenía ${char.age} años. Vivió ${char.daysAlive} días desde el inicio de su crónica. Acumuló ${char.traumas.length} traumas. ${pick(['Nadie fue al velorio.', 'Lo enterraron en cal viva, por las dudas.', 'El cura no quiso bendecirlo.', 'Su madre, en el más allá, sonrió aliviada.'])}`);

    char._deathCause = cause;

    // Show final + biografía después de un delay
    setTimeout(() => endGame(), 2500);
  }

  /* === HELPERS === */

  function appendStory(text) {
    const transformed = Effects.transformText(text, char);
    storyLog.push(transformed);
  }

  function fillTwistTemplate(t) {
    let r = t;
    r = r.replaceAll('{NOMBRE}', char.name.split(' ')[0]);
    r = r.replaceAll('{NPC}', pick(DATA.npcs));
    r = r.replaceAll('{NPC_FAMILIAR}', pick(['tío', 'abuela', 'prima', 'hermano', 'padrastro']));
    r = r.replaceAll('{LUGAR}', pick(DATA.lugares));
    r = r.replaceAll('{OBJETO}', pick(DATA.objetos));
    r = r.replaceAll('{MONTO}', '$' + randomBetween(500, 5000));
    r = r.replaceAll('{ESPOSA_TIPO}', pick(['una prostituta del Once', 'la viuda del kiosquero', 'su prima hermana']));
    r = r.replaceAll('{EVENTO_PASADO}', pick(['velorio del Negro', 'cumple del Polaco', 'asado de pascuas del 89']));
    return r;
  }

  function pickPastVerb(impact) {
    return {
      violencia: 'atacó',
      cobarde: 'huyó',
      social: 'aceptó',
      traicion: 'traicionó',
      estupido: 'hizo una boludez'
    }[impact] || 'reaccionó';
  }

  function checkVitals(result) {
    if (char.stats.health <= 0) {
      pendingDeath = true;
      appendStory(`💀 ${char.name.split(' ')[0]} no aguantó esa decisión. Murió en el acto.`);
      char._deathCause = 'physical';
      setTimeout(() => endGame(), 2000);
    } else if (char.stats.sanity <= 0) {
      pendingDeath = true;
      appendStory(`💀 La cordura le cedió. ${char.name.split(' ')[0]} terminó solo, mal y sin sentido.`);
      char._deathCause = 'suicide';
      setTimeout(() => endGame(), 2000);
    }
  }

  function endGame() {
    pendingDeath = true;
    // Mostrar pantalla final con biografía
    showBiographyScreen();
  }

  /* === UI === */

  function renderUI() {
    const screen = document.getElementById('screen-dice-mode');
    if (!screen) return;

    screen.innerHTML = `
      <div class="dice-mode-wrap">
        <header class="dm-header">
          <button id="btn-dm-quit" class="back-btn">← SALIR</button>
          <h2 class="profile-title">🎲 MODO DADO</h2>
          <div class="dm-stats">
            <span>❤ <b id="dm-hp">${char.stats.health}</b></span>
            <span>🧠 <b id="dm-sanity">${char.stats.sanity}</b></span>
            <span>💰 <b id="dm-money">$${char.stats.money}</b></span>
            <span>📅 <b id="dm-days">${char.daysAlive}d</b></span>
          </div>
        </header>

        <div class="dm-grid">
          <aside class="dm-char-panel">
            <div class="dm-avatar" id="dm-avatar"></div>
            <div class="dm-bio">
              <div class="dm-name">${escapeHtml(char.name)}</div>
              <div class="dm-meta">${char.age} años</div>
              <div class="dm-prof">${escapeHtml(char.profession)}</div>
              <details class="dm-defects">
                <summary>Defectos &amp; habilidades</summary>
                <div><strong>Físicos:</strong><br>${char.physicalDefects.map(d => '• ' + escapeHtml(d)).join('<br>')}</div>
                <div><strong>Mentales:</strong><br>${char.mentalDefects.map(d => '• ' + escapeHtml(d)).join('<br>')}</div>
                <div><strong>Habilidades:</strong><br>${char.skills.map(d => '• ' + escapeHtml(d)).join('<br>')}</div>
              </details>
            </div>
            <div class="dice-3d-container" id="dice-3d-container"></div>
            <button class="big-btn dm-roll-btn" id="dm-roll-btn">🎲 TIRAR DADO</button>
            <div class="dm-face-reveal" id="dm-face-reveal"></div>
          </aside>

          <section class="dm-story-panel">
            <div class="dm-story-title">📜 CRÓNICA EN VIVO</div>
            <div class="dm-story" id="dm-story"></div>
          </section>
        </div>
      </div>
    `;

    // Render avatar
    renderAvatar(char, document.getElementById('dm-avatar'));

    // Bind roll
    document.getElementById('dm-roll-btn').addEventListener('click', () => {
      rollDice();
      disableRoll();
    });
    document.getElementById('btn-dm-quit').addEventListener('click', () => {
      if (typeof Dice3D !== 'undefined') Dice3D.dispose();
      showScreen('intro');
    });

    // Init 3D dice
    setTimeout(() => {
      const cont = document.getElementById('dice-3d-container');
      if (cont && typeof THREE !== 'undefined' && typeof Dice3D !== 'undefined') {
        Dice3D.init(cont);
      }
    }, 100);

    renderStory();
  }

  function renderStory() {
    const out = document.getElementById('dm-story');
    if (!out) return;
    out.innerHTML = storyLog.map(p => `<p class="dm-story-p">${escapeHtml(p).replace(/\n/g, '<br>')}</p>`).join('');
    out.scrollTop = out.scrollHeight;

    // Update stats
    document.getElementById('dm-hp').textContent = Math.max(0, char.stats.health);
    document.getElementById('dm-sanity').textContent = Math.max(0, char.stats.sanity);
    document.getElementById('dm-money').textContent = '$' + char.stats.money;
    document.getElementById('dm-days').textContent = char.daysAlive + 'd';
  }

  function disableRoll() {
    const btn = document.getElementById('dm-roll-btn');
    if (btn) { btn.disabled = true; btn.textContent = '🎲 Tirando...'; }
  }
  function enableRoll() {
    const btn = document.getElementById('dm-roll-btn');
    if (btn) { btn.disabled = false; btn.textContent = '🎲 TIRAR DADO'; }
  }

  function showFaceReveal(face, info, isCombo) {
    const box = document.getElementById('dm-face-reveal');
    if (!box) return;
    box.innerHTML = `
      <div class="dm-face-card" style="border-color: ${info.color}">
        <div class="dm-face-num">${face}</div>
        <div class="dm-face-icon">${info.icon}</div>
        <div class="dm-face-name">${info.name}</div>
        ${isCombo ? '<div class="dm-face-combo">⚡ COMBO ACTIVADO — 2 dados rolando ⚡</div>' : ''}
      </div>
    `;
  }

  function showComboFaceReveal(face1, face2) {
    const box = document.getElementById('dm-face-reveal');
    if (!box) return;
    const i1 = Dice3D.FACE_LABELS[face1];
    const i2 = Dice3D.FACE_LABELS[face2];
    box.innerHTML = `
      <div class="dm-face-combo-pair">
        <div class="dm-face-card" style="border-color: ${i1.color}">
          <div class="dm-face-num">${face1}</div>
          <div class="dm-face-icon">${i1.icon}</div>
          <div class="dm-face-name">${i1.name}</div>
        </div>
        <div class="dm-face-card" style="border-color: ${i2.color}">
          <div class="dm-face-num">${face2}</div>
          <div class="dm-face-icon">${i2.icon}</div>
          <div class="dm-face-name">${i2.name}</div>
        </div>
      </div>
    `;
  }

  function showBiographyScreen() {
    const wrap = document.querySelector('.dice-mode-wrap');
    if (!wrap) return;

    // Mostrar overlay con bio
    const overlay = document.createElement('div');
    overlay.className = 'dm-end-overlay';
    overlay.innerHTML = `
      <div class="dm-end-box">
        <h2 class="death-title">☠ FIN ☠</h2>
        <p class="death-narrative">${escapeHtml(char.name)} murió. Acá su crónica completa:</p>

        <div class="dm-bio-tabs">
          <button class="dm-bio-tab active" data-len="medium">📄 Versión media</button>
          <button class="dm-bio-tab" data-len="long">📖 Versión larga</button>
          <button class="dm-bio-tab" data-len="run">🎲 Solo el run</button>
        </div>

        <div class="dm-bio-content" id="dm-bio-content"></div>

        <div class="dm-end-actions">
          <button class="big-btn" id="dm-save-bio">💾 GUARDAR HISTORIA</button>
          <button class="big-btn" id="dm-restart">🎲 OTRA CRÓNICA</button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);

    const bioMedium = Biography.generateMedium(char, char._deathCause || 'physical');
    const bioLong = Biography.generateLong(char, char._deathCause || 'physical');
    const bioRun = storyLog.join('\n\n');

    const content = overlay.querySelector('#dm-bio-content');
    function showBio(len) {
      let bio = bioMedium;
      if (len === 'long') bio = bioLong;
      if (len === 'run') bio = bioRun;
      content.textContent = bio;
    }
    showBio('medium');

    overlay.querySelectorAll('.dm-bio-tab').forEach(t => {
      t.addEventListener('click', () => {
        overlay.querySelectorAll('.dm-bio-tab').forEach(x => x.classList.remove('active'));
        t.classList.add('active');
        showBio(t.dataset.len);
      });
    });

    overlay.querySelector('#dm-save-bio').addEventListener('click', () => {
      const activeLen = overlay.querySelector('.dm-bio-tab.active').dataset.len;
      let bio = bioMedium;
      if (activeLen === 'long') bio = bioLong;
      if (activeLen === 'run') bio = bioRun;
      Biography.downloadAsText(bio, char);
    });

    overlay.querySelector('#dm-restart').addEventListener('click', () => {
      overlay.remove();
      if (typeof Dice3D !== 'undefined') Dice3D.dispose();
      start();
    });

    // Profile record + bilis
    if (typeof Profile !== 'undefined') {
      Profile.recordGameEnd(char, char._deathCause || 'physical');
    }
    if (typeof Bilis !== 'undefined') {
      const earned = Bilis.calculateRunEarnings(char, char._deathCause || 'physical');
      Bilis.add(earned, `Modo Dado - ${char.name}`);
    }
  }

  function escapeHtml(s) {
    return String(s ?? '').replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[c]);
  }

  return { start };
})();
