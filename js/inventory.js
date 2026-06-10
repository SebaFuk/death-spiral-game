/* === INVENTORY ===
 * Items usables durante run. Acquired via escenarios o starting bonus. */

const ITEM_DEFS = {
  faca: {
    id: 'faca', icon: '🔪', name: 'Faca oxidada',
    desc: '+15 daño en combate. Un solo uso.',
    type: 'combat',
    use: (char, combatState) => {
      if (!combatState) return null;
      const alive = combatState.enemies.filter(e => e.alive);
      if (alive.length === 0) return null;
      alive[0].hp -= 25;
      if (alive[0].hp <= 0) alive[0].alive = false;
      return { narrative: `Apuñalás a ${alive[0].name} con la faca. Daño masivo.`, consumed: true };
    }
  },
  pastilla: {
    id: 'pastilla', icon: '💊', name: 'Pastilla misteriosa',
    desc: '+30 salud. Quizás. O te mata.',
    type: 'any',
    use: (char) => {
      if (Math.random() < 0.2) {
        char.stats.health = Math.max(1, char.stats.health - 20);
        return { narrative: 'La pastilla era veneno. Casi te matás.', consumed: true };
      } else {
        char.stats.health = Math.min(100, char.stats.health + 30);
        return { narrative: 'La pastilla te repone. Sentís euforia ácida.', consumed: true };
      }
    }
  },
  faso: {
    id: 'faso', icon: '🚬', name: 'Faso de paco',
    desc: '+20 cordura. -5 salud. Adictivo.',
    type: 'any',
    use: (char) => {
      char.stats.sanity = Math.min(100, char.stats.sanity + 20);
      char.stats.health = Math.max(1, char.stats.health - 5);
      if (Math.random() < 0.3) {
        char.storyContext.pendingFlags.push('adicto');
      }
      return { narrative: 'Una pitada te calma todo. Por un rato.', consumed: true };
    }
  },
  biblia: {
    id: 'biblia', icon: '📖', name: 'Biblia quemada',
    desc: 'Espanta a 1 enemigo en combate. O al diablo.',
    type: 'combat',
    use: (char, combatState) => {
      if (!combatState) return null;
      const alive = combatState.enemies.filter(e => e.alive);
      if (alive.length === 0) return null;
      const target = alive[0];
      target.alive = false;
      return { narrative: `Le mostrás la Biblia quemada a ${target.name}. Sale corriendo aterrado.`, consumed: true };
    }
  },
  guita: {
    id: 'guita', icon: '💵', name: 'Fajo de billetes',
    desc: 'Soborna a 1 enemigo en combate. O comprá tranquilidad.',
    type: 'combat',
    use: (char, combatState) => {
      if (!combatState) return null;
      const alive = combatState.enemies.filter(e => e.alive);
      if (alive.length === 0) return null;
      const target = alive[0];
      target.alive = false;
      char.stats.money -= 500;
      return { narrative: `Sobornás a ${target.name} con $500. Se va contento.`, consumed: true };
    }
  },
  pistola: {
    id: 'pistola', icon: '🔫', name: 'Bersa calibre 22',
    desc: 'Mata 1 enemigo instantáneo en combate. 1 sola bala.',
    type: 'combat',
    use: (char, combatState) => {
      if (!combatState) return null;
      const alive = combatState.enemies.filter(e => e.alive);
      if (alive.length === 0) return null;
      const target = alive[0];
      target.alive = false;
      return { narrative: `BANG. ${target.name} cae con el agujero en la frente.`, consumed: true };
    }
  },
  amuleto: {
    id: 'amuleto', icon: '🍀', name: 'Amuleto del Gauchito Gil',
    desc: '+5 luck permanente esta partida.',
    type: 'any',
    use: (char) => {
      char.stats.luck += 5;
      return { narrative: 'Sentís la protección del Gauchito. La suerte cambia.', consumed: true };
    }
  },
  hostia: {
    id: 'hostia', icon: '🍞', name: 'Hostia consagrada',
    desc: '+15 cordura. Te perdona los pecados.',
    type: 'any',
    use: (char) => {
      char.stats.sanity = Math.min(100, char.stats.sanity + 15);
      const flagsToClear = ['mato_a_alguien', 'traiciono'];
      char.storyContext.pendingFlags = char.storyContext.pendingFlags.filter(f => !flagsToClear.includes(f));
      return { narrative: 'Comulgás. Las culpas se borran. Por ahora.', consumed: true };
    }
  }
};

const Inventory = (() => {

  function init(char) {
    if (!char.inventory) char.inventory = [];
    // Starting items por skill tree
    const startingCount = char._startingItems || 0;
    for (let i = 0; i < startingCount; i++) {
      addRandomItem(char);
    }
  }

  function addItem(char, itemId) {
    if (!char.inventory) char.inventory = [];
    char.inventory.push(itemId);
  }

  function addRandomItem(char) {
    const ids = Object.keys(ITEM_DEFS);
    addItem(char, pick(ids));
  }

  function getItems(char) {
    if (!char.inventory) return [];
    return char.inventory.map(id => ITEM_DEFS[id]).filter(Boolean);
  }

  function useItem(itemId, char, combatState = null) {
    const item = ITEM_DEFS[itemId];
    if (!item) return null;
    const idx = char.inventory.indexOf(itemId);
    if (idx === -1) return null;
    const result = item.use(char, combatState);
    if (result && result.consumed) {
      char.inventory.splice(idx, 1);
    }
    return result;
  }

  function getDef(itemId) { return ITEM_DEFS[itemId]; }

  function getAllDefs() { return ITEM_DEFS; }

  return { init, addItem, addRandomItem, getItems, useItem, getDef, getAllDefs };
})();
