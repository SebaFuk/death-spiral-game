/* === LEGENDARY CHARACTERS ===
 * Predefined characters with unique stats, unlocked via achievements. */

const LEGENDARY_CHARS = [

  {
    id: 'leg_cura_caido',
    unlockedBy: 'die_by_mafia',
    name: 'Padre Hipólito "El Caído"',
    age: 58,
    profession: 'Cura villero pedófilo prófugo de tres parroquias',
    physicalDefects: ['Calvo prematuro a los 18', 'Sin dientes (todos)'],
    mentalDefects: ['Pedófilo reprimido (apenas se contiene)', 'Cree ser Jesucristo redivivo'],
    skills: ['Convence a abuelas de firmar testamentos', 'Hace contrabando de hostias entre parroquias', 'Puede llorar a pedido en velorios de desconocidos'],
    stats: { health: 100, sanity: 70, money: 2500, luck: 18 },
    desc: 'El cura más temido del Conurbano. Empieza con guita y buena suerte, pero con cordura ya quebrada.'
  },

  {
    id: 'leg_viuda_negra',
    unlockedBy: 'survive_20',
    name: 'La Viuda Negra (Yésica Romualdo)',
    age: 47,
    profession: 'Estafadora piramidal de jubilados',
    physicalDefects: ['Vitiligo extremo (90% del cuerpo)'],
    mentalDefects: ['Sociópata funcional (sin empatía)'],
    skills: ['Convence a abuelas de firmar testamentos', 'Sabe envenenar perros sin dejar rastro', 'Sabe golpear sin dejar marcas visibles'],
    stats: { health: 100, sanity: 100, money: 0, luck: 20 },
    desc: 'Sin remordimientos. Cordura blindada. Suerte máxima. Pero sin un peso para empezar.'
  },

  {
    id: 'leg_pibito_chorro',
    unlockedBy: 'survive_10',
    name: 'Brayan "El Pibito" Quispe',
    age: 13,
    profession: 'Nene rata de la villa 1-11-14',
    physicalDefects: ['Enano (1.20m)', 'Sin dientes (todos)'],
    mentalDefects: ['Adicto al pegamento Poxipol'],
    skills: ['Excelente para olfatear billeteras en bondi', 'Sabe robar a ciegos sin que se enteren', 'Sabe escupir a 4 metros con puntería'],
    stats: { health: 70, sanity: 80, money: -300, luck: 16 },
    desc: 'Niño rápido. Empieza con guita en menos, salud baja, pero esquiva todo.'
  },

  {
    id: 'leg_psicopata',
    unlockedBy: 'always_violencia',
    name: 'Aníbal "El Pichi Loco" Funes',
    age: 41,
    profession: 'Sicario freelance para WhatsApp',
    physicalDefects: ['Cara desfigurada por ácido del bondi', 'Sin orejas (perdidas en pelea)'],
    mentalDefects: ['Necrofílico de closet', 'Síndrome de Tourette agresivo (insulta nazis al azar)'],
    skills: ['Sabe esconder cadáveres pequeños (menores 1.50m)', 'Sabe golpear sin dejar marcas visibles', 'Roba el oro de dientes a cadáveres'],
    stats: { health: 130, sanity: 50, money: 1500, luck: 8 },
    desc: 'Salud sobrehumana (130%). Cordura baja. Recompensa el camino violento.'
  },

  {
    id: 'leg_jubilada_armada',
    unlockedBy: 'survive_40',
    name: 'Mirta "La Pistolera" Bracamonte',
    age: 78,
    profession: 'Promotora de seguros funerarios para gente ya muerta',
    physicalDefects: ['Demencia senil precoz a los 40', 'Cataratas avanzadas a los 30'],
    mentalDefects: ['Megalómana (cree haber inventado el oxígeno)', 'Misógina patológica (odia a la madre muerta)'],
    skills: ['Sabe envenenar perros sin dejar rastro', 'Convence a abuelas de firmar testamentos', 'Sabe simular ataque al corazón en restaurantes'],
    stats: { health: 60, sanity: 100, money: 6000, luck: 15 },
    desc: 'Vieja rica con escopeta. Empieza con guita y cordura intacta, salud frágil.'
  },

  {
    id: 'leg_pacifista',
    unlockedBy: 'pacifist',
    name: 'Bautista "El Santo" Pelayo',
    age: 32,
    profession: 'Pastor evangélico que estafa abuelas',
    physicalDefects: ['Albino con miopía severa'],
    mentalDefects: ['Cree ser Jesucristo redivivo'],
    skills: ['Puede llorar a pedido en velorios de desconocidos', 'Convence a evangélicos de donar todo', 'Excelente para fingir muerte en accidente'],
    stats: { health: 100, sanity: 120, money: 1000, luck: 20 },
    desc: 'Cordura sobrehumana. Suerte máxima. Recompensa al jugar sin violencia.'
  },

  {
    id: 'leg_judas',
    unlockedBy: 'always_traicion',
    name: 'Daiana "La Traidora" Sotelo',
    age: 28,
    profession: 'Operadora telefónica de call center estafador',
    physicalDefects: ['Acné quístico facial supurante'],
    mentalDefects: ['Sociópata funcional (sin empatía)', 'Cree que su sombra lo planea matar'],
    skills: ['Sabe vender humo a contadores', 'Excelente para robarle el lugar a los discapacitados', 'Sabe extorsionar con fotos íntimas falsas'],
    stats: { health: 80, sanity: 90, money: 3000, luck: 14 },
    desc: 'Recompensa al jugador traicionero. Guita inicial alta, traiciones más rentables.'
  },

  {
    id: 'leg_combo_cancer',
    unlockedBy: 'all_flags',
    name: 'Cosme "El Quilombero" Cucinelli',
    age: 35,
    profession: 'Distribuidor de pastillas a niños en jardines',
    physicalDefects: ['Sífilis terciaria con demencia', 'Pulmón colapsado (respira por una sonda)', 'Lepra avanzada (dedos cayéndose)'],
    mentalDefects: ['Esquizofrénico paranoide sin medicación', 'Adicto a la cocaína cortada con cal'],
    skills: ['Sabe esconder cadáveres pequeños (menores 1.50m)', 'Identifica drogas con la lengua (peligrosamente)', 'Domina el insulto en 4 dialectos villeros'],
    stats: { health: 50, sanity: 50, money: -800, luck: 6 },
    desc: 'Hardcore mode. Todo en contra. Para los que ya dominan el juego.'
  },

  {
    id: 'leg_riquelme',
    unlockedBy: 'survive_60',
    name: 'Román "El Pelado de Don Torcuato" Quinto',
    age: 45,
    profession: 'Ex-jugador semi-profesional caído en desgracia',
    physicalDefects: ['Obeso mórbido (180kg)', 'Pelvis fracturada mal soldada'],
    mentalDefects: ['Megalómano (cree haber inventado el oxígeno)'],
    skills: ['Convence a abuelas de firmar testamentos', 'Imita perfectamente a Menem ebrio', 'Maestro del "no fui yo" con cara de mártir'],
    stats: { health: 150, sanity: 130, money: 4000, luck: 18 },
    desc: 'Premio máximo. Solo para los que sobrevivieron 60 días alguna vez. Estatuas en todos los stats.'
  },

  {
    id: 'leg_yuyo',
    unlockedBy: 'die_by_suicide',
    name: 'Yuyo "El Trapito" Mamani',
    age: 22,
    profession: 'Recolector de paco en Tribunales',
    physicalDefects: ['Tartamudo severo', 'Sin dientes (todos)'],
    mentalDefects: ['Pensamientos suicidas constantes', 'Adicto al pegamento Poxipol'],
    skills: ['Sabe escupir a 4 metros con puntería', 'Excelente para olfatear billeteras en bondi'],
    stats: { health: 60, sanity: 30, money: -50, luck: 22 },
    desc: 'Suerte sobrenatural. Cordura mínima. Para los que ya conocen el lado oscuro.'
  },

  {
    id: 'leg_serafina',
    unlockedBy: 'serial_killer',
    name: 'Serafina "La Carnicera" Risso',
    age: 52,
    profession: 'Carnicera sin habilitación con motosierra',
    physicalDefects: ['Acromegalia (manos gigantes)', 'Sin dientes (todos)'],
    mentalDefects: ['Necrofílica de closet', 'TOC con cadáveres (tiene que tocarlos)'],
    skills: ['Sabe descuartizar un chivo en 4 minutos', 'Sabe esconder cadáveres pequeños', 'Roba el oro de dientes a cadáveres'],
    stats: { health: 140, sanity: 80, money: 2000, luck: 12 },
    desc: 'Premio para psicópatas seriales. Habilidades letales, salud bestial.'
  },

  {
    id: 'leg_oracle',
    unlockedBy: 'all_difficulties',
    name: 'El Oráculo del Once (sin nombre real)',
    age: 99,
    profession: 'Lector de manos en plaza con halitosis',
    physicalDefects: ['Cataratas avanzadas a los 30', 'Lepra avanzada (dedos cayéndose)'],
    mentalDefects: ['Cree haber sido abducido por aliens (varias veces)'],
    skills: ['Negociador de almas con el Diablo (firma mala)', 'Maestro del "no fui yo" con cara de mártir', 'Sabe vender humo a contadores'],
    stats: { health: 80, sanity: 200, money: 1500, luck: 25 },
    desc: 'Premio mítico. 99 años, cordura imposible, suerte máxima.'
  }
];

const Legendary = (() => {

  function getUnlockedList() {
    return LEGENDARY_CHARS.filter(l => Profile.hasAchievement(l.unlockedBy));
  }

  function getAllWithLockStatus() {
    return LEGENDARY_CHARS.map(l => ({
      ...l,
      unlocked: Profile.hasAchievement(l.unlockedBy)
    }));
  }

  function buildCharFromLegendary(leg) {
    const char = {
      name: leg.name,
      age: leg.age,
      profession: leg.profession,
      physicalDefects: [...leg.physicalDefects],
      mentalDefects: [...leg.mentalDefects],
      skills: [...leg.skills],
      stats: { ...leg.stats },
      traumas: [],
      daysAlive: 0,
      choicesMade: 0,
      avatarSeed: generateAvatarSeed(),
      history: [],
      storyContext: {
        currentLugar: null, currentNPC: null, scenesInLugar: 0,
        pendingFlags: [], lastImpact: null, lastChoiceText: null,
        lastNarrative: null, lastObjeto: null
      },
      isLegendary: true,
      legendaryId: leg.id
    };
    // Aplicar defectos visuales al avatar legendary también
    applyDefectsToAvatar(char);
    applyAgeToAvatar(char);
    if (typeof Effects !== 'undefined') Effects.applyAllToStats(char);
    return char;
  }

  return { getUnlockedList, getAllWithLockStatus, buildCharFromLegendary };
})();
