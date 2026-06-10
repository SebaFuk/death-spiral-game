/* === PROFILE UI ===
 * Renders profile screen tabs. */

const ProfileUI = (() => {

  function init() {
    document.getElementById('btn-profile').addEventListener('click', () => {
      SoundEngine.click && SoundEngine.click();
      show();
    });
    document.getElementById('btn-profile-back').addEventListener('click', () => {
      SoundEngine.click && SoundEngine.click();
      showScreen('intro');
    });
    document.querySelectorAll('.ptab').forEach(btn => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.tab;
        switchTab(tab);
      });
    });
  }

  function show() {
    renderAll();
    showScreen('profile');
  }

  function switchTab(tab) {
    document.querySelectorAll('.ptab').forEach(b =>
      b.classList.toggle('active', b.dataset.tab === tab)
    );
    document.querySelectorAll('.ptab-content').forEach(c =>
      c.classList.toggle('active', c.id === 'ptab-' + tab)
    );
  }

  function renderAll() {
    const p = Profile.get();
    document.getElementById('profile-streak').textContent = p.streak;
    renderLogros(p);
    renderStats(p);
    renderHall(p);
    renderPerlas(p);
    renderQuotes(p);
    renderUnlocks(p);
    renderModes(p);
  }

  function renderLogros(p) {
    const container = document.getElementById('ptab-logros');
    const all = Achievements.getAll();
    const unlockedCount = p.achievements.length;
    container.innerHTML = `
      <p class="quote-counter">${unlockedCount} / ${all.length} desbloqueados</p>
      <div class="ach-grid">
        ${all.map(a => {
          const unlocked = p.achievements.includes(a.id);
          return `
            <div class="ach-card ${unlocked ? 'unlocked' : 'locked'}">
              <div class="ach-icon">${a.icon}</div>
              <div class="ach-body">
                <div class="ach-title">${escapeHtml(a.title)}</div>
                <div class="ach-desc">${escapeHtml(unlocked ? a.desc : '???')}</div>
                <div class="ach-hint">${unlocked ? '✓ DESBLOQUEADO' : '🔒 ' + escapeHtml(a.hint)}</div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderStats(p) {
    const s = p.aggregateStats;
    const avgDays = p.gamesPlayed > 0 ? (s.totalDays / p.gamesPlayed).toFixed(1) : '0';
    const mostUsedProf = topKey(s.mostUsedProfession);
    const mostDeath = topKey(s.deaths);
    const mostImpact = topKey(s.impactCount);

    document.getElementById('ptab-stats').innerHTML = `
      <div class="stat-list">
        <div class="stat-row"><span class="sr-label">Partidas jugadas</span><span class="sr-value">${p.gamesPlayed}</span></div>
        <div class="stat-row"><span class="sr-label">Días totales sobrevividos</span><span class="sr-value">${s.totalDays}</span></div>
        <div class="stat-row"><span class="sr-label">Promedio de días</span><span class="sr-value">${avgDays}</span></div>
        <div class="stat-row"><span class="sr-label">Run más largo</span><span class="sr-value">${s.longestRun}d</span></div>
        <div class="stat-row"><span class="sr-label">Run más corto</span><span class="sr-value">${s.shortestRun ?? '—'}d</span></div>
        <div class="stat-row"><span class="sr-label">Decisiones totales</span><span class="sr-value">${s.totalChoices}</span></div>
        <div class="stat-row"><span class="sr-label">Traumas totales</span><span class="sr-value">${s.totalTraumas}</span></div>
        <div class="stat-row"><span class="sr-label">Causa muerte más común</span><span class="sr-value">${labelCause(mostDeath) || '—'}</span></div>
        <div class="stat-row"><span class="sr-label">Estilo de juego dominante</span><span class="sr-value">${labelImpact(mostImpact) || '—'}</span></div>
        <div class="stat-row"><span class="sr-label">Profesión más jugada</span><span class="sr-value" style="font-size: 13px;">${escapeHtml(mostUsedProf || '—')}</span></div>
        <div class="stat-row"><span class="sr-label">Peor decisión registrada</span><span class="sr-value" style="font-size: 12px;">${escapeHtml(s.worstChoice?.text?.slice(0, 40) || '—')}</span></div>
      </div>
    `;
  }

  function renderHall(p) {
    const container = document.getElementById('ptab-hall');
    const hall = p.hallOfShame || [];
    if (hall.length === 0) {
      container.innerHTML = `<p class="perla-empty">No hay nadie en el Hall todavía. Jugá y morí.</p>`;
      return;
    }
    container.innerHTML = `<div class="hall-grid"></div>`;
    const grid = container.querySelector('.hall-grid');
    hall.forEach((h, i) => {
      const card = document.createElement('div');
      card.className = 'hall-card';
      card.innerHTML = `
        <div class="hall-rank">#${i + 1}</div>
        <div class="hall-avatar" id="hall-av-${i}"></div>
        <div class="hall-name">${escapeHtml(h.name)}</div>
        <div class="hall-meta">${h.age} años · ${escapeHtml((h.profession || '').slice(0, 30))}</div>
        <div class="hall-days">${h.daysAlive}d · ${h.traumas?.length || 0} traumas</div>
        <div style="font-size:11px; color:var(--ink-soft); margin-top:6px;">${escapeHtml(h.deathCause || '—')}</div>
      `;
      grid.appendChild(card);
      // Render frozen avatar
      if (h.avatarSeed) {
        const fakeChar = { avatarSeed: h.avatarSeed, traumas: h.traumas || [] };
        renderAvatar(fakeChar, document.getElementById(`hall-av-${i}`));
      }
    });
  }

  function renderPerlas(p) {
    const container = document.getElementById('ptab-perlas');
    if ((p.perlas || []).length === 0) {
      container.innerHTML = `<p class="perla-empty">Sin perlas todavía. Jugá hasta que algo memorable pase.</p>`;
      return;
    }
    container.innerHTML = `
      <div class="perla-list">
        ${p.perlas.map(pl => `
          <div class="perla-card">
            <div class="perla-title">${escapeHtml(pl.title || 'Momento memorable')}</div>
            <div class="perla-text">${escapeHtml(pl.text || '')}</div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderQuotes(p) {
    const all = Perlas.getAllQuotes();
    const unlocked = new Set(p.quotesUnlocked || []);
    document.getElementById('ptab-quotes').innerHTML = `
      <p class="quote-counter">${unlocked.size} / ${all.length} frases coleccionadas</p>
      <div class="quote-grid">
        ${all.map(q => {
          const u = unlocked.has(q.id);
          return `<div class="quote-cell ${u ? 'unlocked' : 'locked'}">${u ? '"' + escapeHtml(q.text) + '"' : '??? bloqueada'}</div>`;
        }).join('')}
      </div>
    `;
  }

  function renderUnlocks(p) {
    const profs = Unlocks.getAllProfessionsWithLockStatus();
    const scens = Unlocks.getAllScenariosWithLockStatus();
    const leg = Legendary.getAllWithLockStatus();
    document.getElementById('ptab-unlocks').innerHTML = `
      <div class="unlock-section">
        <h3>⭐ Personajes legendarios</h3>
        ${leg.map(l => `
          <div class="unlock-item ${l.unlocked ? 'unlocked' : 'locked'}">
            <span>${l.unlocked ? '⭐ ' + escapeHtml(l.name) : '🔒 ???'}</span>
            <span class="unlock-status">${l.unlocked ? 'DESBLOQUEADO' : 'Logro: ' + escapeHtml(Achievements.get(l.unlockedBy)?.title || l.unlockedBy)}</span>
          </div>
        `).join('')}
      </div>
      <div class="unlock-section">
        <h3>💼 Profesiones extra</h3>
        ${profs.map(prof => `
          <div class="unlock-item ${prof.unlocked ? 'unlocked' : 'locked'}">
            <span>${prof.unlocked ? escapeHtml(prof.name) : '🔒 ???'}</span>
            <span class="unlock-status">${prof.unlocked ? '✓' : prof.unlockAfter + ' partidas'}</span>
          </div>
        `).join('')}
      </div>
      <div class="unlock-section">
        <h3>📜 Escenarios extra</h3>
        ${scens.map(s => `
          <div class="unlock-item ${s.unlocked ? 'unlocked' : 'locked'}">
            <span>${s.unlocked ? escapeHtml(s.id) : '🔒 ???'}</span>
            <span class="unlock-status">${s.unlocked ? '✓' : s.minGames + ' partidas'}</span>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderModes(p) {
    const current = Profile.getDifficulty();
    document.getElementById('ptab-modes').innerHTML = `
      <p class="quote-counter">Modo actual: <b style="color:var(--bile)">${escapeHtml(DIFFICULTIES[current]?.name || 'Normal')}</b></p>
      <div class="mode-grid">
        ${Difficulty.getAll().map(d => `
          <div class="mode-card ${d.id === current ? 'active' : ''}" data-mode-id="${d.id}">
            <div class="mode-name">${escapeHtml(d.name)}</div>
            <div class="mode-desc">${escapeHtml(d.desc)}</div>
          </div>
        `).join('')}
      </div>
    `;
    document.querySelectorAll('.mode-card').forEach(card => {
      card.addEventListener('click', () => {
        Difficulty.set(card.dataset.modeId);
        renderModes(Profile.get());
        SoundEngine.click && SoundEngine.click();
      });
    });
  }

  function topKey(obj) {
    if (!obj) return null;
    let max = -1, key = null;
    for (const k of Object.keys(obj)) {
      if (obj[k] > max) { max = obj[k]; key = k; }
    }
    return key;
  }

  function labelCause(c) {
    return { physical: 'Muerte violenta', suicide: 'Suicidio', mafia: 'Mafia', accumulated: 'Carga acumulada' }[c];
  }
  function labelImpact(i) {
    return { violencia: 'Violento', cobarde: 'Cobarde', social: 'Social', traicion: 'Traidor', estupido: 'Estúpido' }[i];
  }

  function escapeHtml(s) {
    return String(s ?? '').replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[c]);
  }

  return { init, show, switchTab, renderAll };
})();
