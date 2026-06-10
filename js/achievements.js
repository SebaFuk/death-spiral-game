/* === ACHIEVEMENTS ===
 * Definidos como objetos {id, icon, title, desc, hint, check}.
 * check(char, cause, profile) → bool */

const ACHIEVEMENTS = [

  // === SOBREVIVENCIA ===
  {
    id: 'first_death', icon: '☠', title: 'Bautismo de sangre',
    desc: 'Morir por primera vez. Felicitaciones, bienvenido.',
    hint: 'Jugá una partida.',
    check: () => true
  },
  {
    id: 'survive_10', icon: '🩹', title: 'Resistente',
    desc: 'Sobrevivir 10 días.', hint: 'Aguantá 10 días sin morir.',
    check: c => c.daysAlive >= 10
  },
  {
    id: 'survive_20', icon: '🛡', title: 'Cucaracha humana',
    desc: 'Sobrevivir 20 días.', hint: 'Aguantá 20 días.',
    check: c => c.daysAlive >= 20
  },
  {
    id: 'survive_40', icon: '🏆', title: 'Leyenda del barrio',
    desc: 'Sobrevivir 40 días.', hint: 'Aguantá 40 días sin morir.',
    check: c => c.daysAlive >= 40
  },
  {
    id: 'survive_60', icon: '👑', title: 'Inmortal accidental',
    desc: 'Sobrevivir 60 días. Casi imposible.', hint: '60 días. Buena suerte.',
    check: c => c.daysAlive >= 60
  },

  // === MUERTE ===
  {
    id: 'die_fast', icon: '⚡', title: 'Fugaz',
    desc: 'Morir en menos de 3 días.', hint: 'Suicidate rápido.',
    check: c => c.daysAlive < 3
  },
  {
    id: 'die_instant', icon: '💥', title: 'Récord olímpico de mediocridad',
    desc: 'Morir en la primera escena.', hint: 'En el primer turno, terminado.',
    check: c => c.choicesMade <= 1
  },
  {
    id: 'die_by_suicide', icon: '🪢', title: 'Salida fácil',
    desc: 'Muerte por suicidio.', hint: 'Que la cordura llegue a 0.',
    check: (c, cause) => cause === 'suicide'
  },
  {
    id: 'die_by_mafia', icon: '🔫', title: 'Te ajustaron las cuentas',
    desc: 'Muerte por mafia.', hint: 'Endeudate hasta el cuello.',
    check: (c, cause) => cause === 'mafia'
  },
  {
    id: 'die_accumulated', icon: '🩸', title: 'Despedazado',
    desc: 'Muerte por carga acumulada (12+ traumas).', hint: 'Acumulá muchos traumas.',
    check: (c, cause) => cause === 'accumulated'
  },

  // === TRAUMAS ===
  {
    id: 'trauma_5', icon: '🤕', title: 'Cuerpo de Cristo',
    desc: 'Acumular 5 traumas en una partida.', hint: 'Cobrá 5 traumas.',
    check: c => c.traumas.length >= 5
  },
  {
    id: 'trauma_10', icon: '🦴', title: 'Mapa de cicatrices',
    desc: 'Acumular 10 traumas.', hint: 'Cobrá 10 traumas y sobreviví.',
    check: c => c.traumas.length >= 10
  },
  {
    id: 'no_trauma', icon: '🍀', title: 'Cara bonita',
    desc: 'Morir sin un solo trauma físico.', hint: 'Mantené el avatar limpio.',
    check: c => c.traumas.length === 0
  },

  // === PERSONALIDAD ===
  {
    id: 'always_cobarde', icon: '🐔', title: 'Cobarde profesional',
    desc: 'Hacer 5 decisiones cobardes en una partida.',
    hint: 'Elegí siempre la opción de huir.',
    check: c => (c._counts?.cobarde || 0) >= 5
  },
  {
    id: 'always_violencia', icon: '🗡', title: 'Psicópata funcional',
    desc: '5 decisiones violentas en una partida.',
    hint: 'Atacá en todas las escenas.',
    check: c => (c._counts?.violencia || 0) >= 5
  },
  {
    id: 'always_traicion', icon: '🐍', title: 'Judas del Conurbano',
    desc: '5 traiciones en una partida.', hint: 'Traicioná todo lo que se mueva.',
    check: c => (c._counts?.traicion || 0) >= 5
  },
  {
    id: 'always_estupido', icon: '🤡', title: 'Boludo legendario',
    desc: '5 decisiones estúpidas en una partida.', hint: 'Hacé locuras.',
    check: c => (c._counts?.estupido || 0) >= 5
  },
  {
    id: 'pacifist', icon: '🕊', title: 'Pacifista impossible',
    desc: 'Morir sin elegir violencia ni una vez.',
    hint: 'Nunca atacar.',
    check: c => (c._counts?.violencia || 0) === 0 && c.choicesMade >= 3
  },

  // === GUITA ===
  {
    id: 'rich', icon: '💰', title: 'Rico y muerto',
    desc: 'Morir con más de $5000.', hint: 'Acumulá guita y morí igual.',
    check: c => c.stats.money >= 5000
  },
  {
    id: 'broke', icon: '🪙', title: 'Pobre hasta el final',
    desc: 'Morir debiendo más de $1500.', hint: 'Endeudate y morí.',
    check: c => c.stats.money <= -1500
  },

  // === FLAGS Y COMBOS ===
  {
    id: 'wanted', icon: '🚨', title: 'Buscado',
    desc: 'Morir con la policía buscándote.', hint: 'Hacé algo violento, morí prófugo.',
    check: c => c.storyContext.pendingFlags.includes('policia_busca')
  },
  {
    id: 'serial_killer', icon: '🔪', title: 'Asesino serial',
    desc: 'Setear 3 veces el flag de matar a alguien.',
    hint: 'Matá a múltiples NPCs en una partida.',
    check: c => (c._flagSetCount?.mato_a_alguien || 0) >= 3
  },
  {
    id: 'addicted', icon: '💊', title: 'Enganchado al paco',
    desc: 'Morir con flag de adicción activa.', hint: 'Caé en el paco y no salgas.',
    check: c => c.storyContext.pendingFlags.includes('adicto')
  },
  {
    id: 'all_flags', icon: '🎯', title: 'Combo de cancer',
    desc: 'Tener 4 flags activas al mismo tiempo.',
    hint: 'Jodete por todos lados a la vez.',
    check: c => c.storyContext.pendingFlags.length >= 4
  },

  // === META ===
  {
    id: 'games_5', icon: '🎮', title: 'Reincidente',
    desc: 'Jugar 5 partidas.', hint: 'Jugá 5 veces.',
    check: (c, cause, p) => p.gamesPlayed >= 5
  },
  {
    id: 'games_25', icon: '🎰', title: 'Adicto al fracaso',
    desc: 'Jugar 25 partidas.', hint: 'Jugá 25 veces.',
    check: (c, cause, p) => p.gamesPlayed >= 25
  },
  {
    id: 'games_100', icon: '💀', title: 'Esto ya es enfermo',
    desc: 'Jugar 100 partidas.', hint: 'Andá a un psicólogo.',
    check: (c, cause, p) => p.gamesPlayed >= 100
  },

  // === HARD / HIDDEN ===
  {
    id: 'die_no_money', icon: '🪙', title: 'Muerto y sin un peso',
    desc: 'Morir con exactamente $0.', hint: 'Que tu cuenta termine en cero exacto.',
    check: c => c.stats.money === 0
  },
  {
    id: 'survive_no_choice', icon: '🐢', title: 'Lento pero seguro',
    desc: 'Sobrevivir 5 días con 2 o menos decisiones.', hint: 'Andá lento, no tomes decisiones rápido.',
    check: c => c.daysAlive >= 5 && c.choicesMade <= 2
  },
  {
    id: 'all_traumas_in_one', icon: '🩻', title: 'Cuerpo de Frankenstein',
    desc: 'Acumular todos los tipos de trauma posibles en una partida.', hint: 'Pelea hasta no poder más.',
    check: c => new Set(c.traumas.map(t => t.type)).size >= 8
  },
  {
    id: 'boss_killer', icon: '🗿', title: 'Mata-bosses',
    desc: 'Sobrevivir 3 bosses en una partida.', hint: 'Pasá muchas escenas y bancate los eventos especiales.',
    check: c => (c._bossesSeen?.length || 0) >= 3
  },
  {
    id: 'legendary_player', icon: '⭐', title: 'Coleccionista',
    desc: 'Desbloquear 5 personajes legendarios.', hint: 'Jugá hasta conseguir varios logros.',
    check: (c, cause, p) => p.unlockedLegendary.length >= 5
  },
  {
    id: 'all_difficulties', icon: '🎲', title: 'Probaste todo',
    desc: 'Jugar en los 4 modos de dificultad al menos una vez.', hint: 'Cambiá de modo y jugá cada uno.',
    check: (c, cause, p) => (p._modesPlayed?.length || 0) >= 4
  },
  {
    id: 'rich_quick', icon: '💸', title: 'Capitalista veloz',
    desc: 'Conseguir $5000 antes del día 5.', hint: 'Hacé guita rápido, sin importar el método.',
    check: c => c.stats.money >= 5000 && c.daysAlive <= 5
  },
  {
    id: 'broke_quick', icon: '🕳', title: 'Quemador serial',
    desc: 'Endeudarte $1500 antes del día 5.', hint: 'Quemá la guita rápido.',
    check: c => c.stats.money <= -1500 && c.daysAlive <= 5
  },
  {
    id: 'no_flags', icon: '😇', title: 'Sin culpa',
    desc: 'Morir sin ningún flag activo (limpio).', hint: 'Andá por la vida sin meterte en nada.',
    check: c => c.storyContext.pendingFlags.length === 0 && c.choicesMade >= 5
  },
  {
    id: 'easter_seasonal', icon: '🎉', title: 'Suertudo del calendario',
    desc: 'Jugar durante un evento estacional.', hint: 'Probá en fechas especiales del calendario.',
    check: (c, cause, p) => p._sawSeasonalEvent === true
  }
];

const Achievements = (() => {

  function checkAll(char, cause) {
    const profile = Profile.get();
    const newly = [];
    ACHIEVEMENTS.forEach(a => {
      if (profile.achievements.includes(a.id)) return;
      try {
        if (a.check(char, cause, profile)) {
          Profile.unlockAchievement(a.id);
          newly.push(a);
        }
      } catch (e) {}
    });
    return newly;
  }

  function getAll() { return ACHIEVEMENTS; }
  function get(id) { return ACHIEVEMENTS.find(a => a.id === id); }

  function showUnlockToast(achievement) {
    const toast = document.createElement('div');
    toast.className = 'achievement-toast';
    toast.innerHTML = `
      <div class="at-icon">${achievement.icon}</div>
      <div class="at-body">
        <div class="at-label">¡LOGRO DESBLOQUEADO!</div>
        <div class="at-title">${achievement.title}</div>
        <div class="at-desc">${achievement.desc}</div>
      </div>
    `;
    document.body.appendChild(toast);
    if (typeof SoundEngine !== 'undefined') {
      SoundEngine.moneyUp();
      setTimeout(() => SoundEngine.moneyUp(), 100);
    }
    setTimeout(() => toast.classList.add('show'), 50);
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    }, 4000);
  }

  function showAllToasts(achievements) {
    achievements.forEach((a, i) => {
      setTimeout(() => showUnlockToast(a), i * 800);
    });
  }

  return { checkAll, getAll, get, showUnlockToast, showAllToasts };
})();
