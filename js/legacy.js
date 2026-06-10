/* === LEGACY ===
 * Cuando un personaje muere con ciertos flags/condiciones, deja herencia para el próximo.
 * Affecta stats iniciales, flags, narrativa de inicio. */

const Legacy = (() => {

  function generateLegacy(char, cause) {
    const ctx = char.storyContext;
    const flags = ctx.pendingFlags;
    const legacy = {
      fromName: char.name,
      fromDays: char.daysAlive,
      effects: []
    };

    if (flags.includes('debe_mafia') || flags.includes('debe_favor_mafia')) {
      legacy.effects.push({
        type: 'inherit_debt',
        amount: -randomBetween(500, 1500),
        narrative: `La mafia se enteró que sos pariente de ${char.name}. Heredaste su deuda. Cuidado.`
      });
    }
    if (flags.includes('policia_busca')) {
      legacy.effects.push({
        type: 'inherit_wanted',
        narrative: `La policía sigue buscando al asesino de ${char.name} (eras vos, pero ahora sos otra persona). Mejor pasar desapercibido.`
      });
    }
    if (flags.includes('mato_a_alguien')) {
      legacy.effects.push({
        type: 'inherit_enemy',
        narrative: `La familia del muerto de ${char.name} jura vengarse. Tenés un enemigo de entrada.`
      });
    }
    if (char.stats.money >= 3000) {
      legacy.effects.push({
        type: 'inherit_money',
        amount: Math.floor(char.stats.money * 0.4),
        narrative: `${char.name} dejó plata escondida. La encontraste vos. Suerte.`
      });
    }
    if (char.traumas.length >= 8) {
      legacy.effects.push({
        type: 'cursed_lineage',
        sanityPenalty: 15,
        narrative: `La sangre de ${char.name} viene torcida. Empezás con cordura disminuida.`
      });
    }
    if (cause === 'suicide') {
      legacy.effects.push({
        type: 'suicide_lineage',
        sanityPenalty: 20,
        narrative: `${char.name} se mató. La familia carga el estigma. Empezás más quebrado.`
      });
    }

    if (legacy.effects.length === 0) return null;
    return legacy;
  }

  function applyLegacyToChar(char, legacy) {
    if (!legacy) return null;

    const notes = [];
    legacy.effects.forEach(e => {
      switch (e.type) {
        case 'inherit_debt':
          char.stats.money += e.amount;
          notes.push(e.narrative);
          break;
        case 'inherit_money':
          char.stats.money += e.amount;
          notes.push(e.narrative + ` (+$${e.amount})`);
          break;
        case 'inherit_wanted':
          if (!char.storyContext.pendingFlags.includes('policia_busca')) {
            char.storyContext.pendingFlags.push('policia_busca');
          }
          notes.push(e.narrative);
          break;
        case 'inherit_enemy':
          if (!char.storyContext.pendingFlags.includes('debe_mafia')) {
            char.storyContext.pendingFlags.push('debe_mafia');
          }
          notes.push(e.narrative);
          break;
        case 'cursed_lineage':
        case 'suicide_lineage':
          char.stats.sanity = Math.max(20, char.stats.sanity - e.sanityPenalty);
          notes.push(e.narrative);
          break;
      }
    });

    return {
      fromName: legacy.fromName,
      fromDays: legacy.fromDays,
      notes
    };
  }

  function showLegacyNotice(applied) {
    if (!applied || applied.notes.length === 0) return;
    const modal = document.createElement('div');
    modal.className = 'legacy-modal';
    modal.innerHTML = `
      <div class="legacy-box">
        <div class="legacy-skull">⚱</div>
        <div class="legacy-title">HERENCIA DE ${escapeHtmlSafe(applied.fromName)}</div>
        <div class="legacy-sub">Sobrevivió ${applied.fromDays} días. Te dejó esto:</div>
        <ul class="legacy-notes">
          ${applied.notes.map(n => `<li>${escapeHtmlSafe(n)}</li>`).join('')}
        </ul>
        <button class="legacy-close">ACEPTAR LA MALDICIÓN</button>
      </div>
    `;
    document.body.appendChild(modal);
    modal.querySelector('.legacy-close').addEventListener('click', () => {
      modal.classList.add('closing');
      setTimeout(() => modal.remove(), 300);
    });
  }

  function escapeHtmlSafe(s) {
    return String(s).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[c]);
  }

  return { generateLegacy, applyLegacyToChar, showLegacyNotice };
})();
