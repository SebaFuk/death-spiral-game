/* === SEASONAL EVENTS ===
 * Scenarios + bosses que solo aparecen en fechas específicas.
 * Verifica fecha del sistema. */

const SEASONAL_EVENTS = [

  {
    id: 'navidad',
    matches: (d) => d.getMonth() === 11 && d.getDate() === 24,
    scenarios: [
      {
        id: 'season_navidad_familia',
        text: "Es Nochebuena. Estás en la cena familiar. Tu tío borracho confiesa que él te molestaba de chico. Tu '{DEFECTO}' empeora el clima.",
        options: [
          { text: "Apuñalarlo con el cuchillo del pavo", impact: "violencia", setFlags: ['mato_a_alguien', 'policia_busca'] },
          { text: "Levantarte y huir llorando", impact: "cobarde" },
          { text: "Chantajearlo por años de silencio", impact: "traicion", setFlags: ['gano_plata', 'extorsionado'] }
        ]
      },
      {
        id: 'season_navidad_papa_noel',
        text: "Un Papá Noel borracho del shopping te pide ayudar a robar los regalos antes del cierre. Comparte 30%.",
        options: [
          { text: "Aceptar el robo navideño", impact: "social", setFlags: ['gano_plata', 'policia_busca'] },
          { text: "Denunciarlo a seguridad", impact: "traicion" },
          { text: "Robarle vos a él primero", impact: "traicion", setFlags: ['gano_plata'] }
        ]
      }
    ]
  },

  {
    id: 'año_nuevo',
    matches: (d) => d.getMonth() === 11 && d.getDate() === 31,
    scenarios: [
      {
        id: 'season_finde_año',
        text: "Es 31. Faltan minutos para las 12. {NPC} te ofrece tomarte 'todo' lo que tiene en la mochila: paco, fentanilo y vino. Tu '{DEFECTO}' los entusiasma.",
        options: [
          { text: "Despedir el año fuerte", impact: "estupido", setFlags: ['adicto', 'lastima_grave'] },
          { text: "Negarse y abrazar a tu vieja", impact: "cobarde" },
          { text: "Quedarte la mochila para revender", impact: "traicion", setFlags: ['gano_plata', 'debe_mafia'] }
        ]
      }
    ]
  },

  {
    id: 'dia_patria',
    matches: (d) => d.getMonth() === 4 && d.getDate() === 25,
    scenarios: [
      {
        id: 'season_25_mayo',
        text: "25 de Mayo. En la plaza, un General retirado te pide que lo acompañes a 'volver al poder'. Tiene 87 años y {OBJETO} oxidado.",
        options: [
          { text: "Sumarte a la revolución senil", impact: "estupido", setFlags: ['policia_busca'] },
          { text: "Avisar a derechos humanos", impact: "traicion" },
          { text: "Robarle la medalla y huir", impact: "traicion", setFlags: ['gano_plata'] }
        ]
      }
    ]
  },

  {
    id: 'viernes_13',
    matches: (d) => d.getDay() === 5 && d.getDate() === 13,
    scenarios: [
      {
        id: 'season_viernes_13',
        text: "Es viernes 13. Tu '{DEFECTO}' atrae todas las maldiciones. {NPC} aparece con {OBJETO} y te pide que rompas un espejo 'para liberar a tu abuela'.",
        options: [
          { text: "Romper el espejo y tomar el riesgo", impact: "estupido", setFlags: ['lastima_grave'] },
          { text: "Huir corriendo del lugar", impact: "cobarde" },
          { text: "Romper a {NPC} con el espejo", impact: "violencia", setFlags: ['mato_a_alguien'] }
        ]
      }
    ]
  },

  {
    id: 'halloween',
    matches: (d) => d.getMonth() === 9 && d.getDate() === 31,
    scenarios: [
      {
        id: 'season_halloween',
        text: "Halloween. Nenes disfrazados golpean tu puerta pidiendo 'dulce o truco'. Tu '{DEFECTO}' los asusta más que el disfraz de Frankenstein.",
        options: [
          { text: "Tirarles agua hirviendo desde el balcón", impact: "violencia", setFlags: ['lastima_grave'] },
          { text: "Darles caramelos vencidos", impact: "social" },
          { text: "Sumarte al grupo y robar casa por casa", impact: "estupido", setFlags: ['policia_busca'] }
        ]
      }
    ]
  },

  {
    id: 'mundial',
    matches: (d) => (d.getMonth() === 11 || d.getMonth() === 10) && d.getFullYear() % 4 === 2,
    scenarios: [
      {
        id: 'season_mundial',
        text: "Argentina pierde por penales. La hinchada quema todo. {NPC} te tira {OBJETO} y grita 'al cana, dale, al cana'. Tu '{DEFECTO}' te paraliza.",
        options: [
          { text: "Atacar al policía con el objeto", impact: "violencia", setFlags: ['mato_a_alguien', 'policia_busca'] },
          { text: "Salir corriendo del bardo", impact: "cobarde" },
          { text: "Robar el comercio del fondo", impact: "traicion", setFlags: ['gano_plata', 'policia_busca'] }
        ]
      }
    ]
  }
];

const Seasonal = (() => {

  function getActiveEvent() {
    const now = new Date();
    return SEASONAL_EVENTS.find(e => e.matches(now)) || null;
  }

  function getActiveScenarios() {
    const ev = getActiveEvent();
    return ev ? ev.scenarios : [];
  }

  function maybeSeasonalScenario() {
    const scenarios = getActiveScenarios();
    if (scenarios.length === 0) return null;
    // 35% chance de inyectar si hay evento activo
    if (Math.random() > 0.35) return null;
    return scenarios[Math.floor(Math.random() * scenarios.length)];
  }

  function markSeen() {
    Profile.update(p => { p._sawSeasonalEvent = true; });
  }

  function getEventBadge() {
    const ev = getActiveEvent();
    if (!ev) return null;
    const labels = {
      navidad: '🎄 Nochebuena',
      año_nuevo: '🎆 Fin de Año',
      dia_patria: '🇦🇷 25 de Mayo',
      viernes_13: '🔮 Viernes 13',
      halloween: '🎃 Halloween',
      mundial: '⚽ Mundial'
    };
    return labels[ev.id] || ev.id;
  }

  return { getActiveEvent, getActiveScenarios, maybeSeasonalScenario, markSeen, getEventBadge };
})();
