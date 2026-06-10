/* === BOSS SCENARIOS ===
 * Eventos especiales únicos que aparecen cada 5 o 10 escenas.
 * Outcomes brutales, NPCs nombrados, alto impacto.
 * Tags: isBoss=true para marcado visual. */

const BOSS_TEMPLATES = [

  {
    id: 'boss_el_chino',
    minScene: 5,
    text: "EL CHINO está acá. El narco más temido de Once. Te mira fijo y dice: 'pibe, vos sos perfecto para un trabajo. Si decís que no, te tiro al Riachuelo'.",
    options: [
      { text: "Aceptar trabajar para él", impact: "social", setFlags: ['debe_favor_mafia', 'gano_plata'] },
      { text: "Decir que no, plantarte", impact: "violencia", setFlags: ['policia_busca'] },
      { text: "Ofrecerle traicionar a otro narco", impact: "traicion", setFlags: ['debe_favor_mafia'] }
    ]
  },

  {
    id: 'boss_pichi_loco',
    minScene: 5,
    text: "EL PICHI LOCO, el psicópata de Lugano que mató a 7 personas conocidas, te encuentra en la calle. Tiene un machete y una sonrisa. Reconoce tu '{DEFECTO}'.",
    options: [
      { text: "Atacarlo primero con lo que tengas", impact: "violencia", setFlags: ['mato_a_alguien'] },
      { text: "Ofrecerle convertirte en su discípulo", impact: "estupido", setFlags: ['traiciono'] },
      { text: "Salir corriendo a máxima velocidad", impact: "cobarde", setFlags: ['lastima_grave'] }
    ]
  },

  {
    id: 'boss_la_polenta',
    minScene: 10,
    text: "LA POLENTA es la madama más temida del Once. Te trae a su 'oficina'. 'Tengo info de vos. Cosas feas. ¿Querés trabajar conmigo o que esto salga en el barrio?'",
    options: [
      { text: "Aceptar trabajar de chongo", impact: "social", setFlags: ['gano_plata', 'extorsionado'] },
      { text: "Negarte y rezar que no salga", impact: "cobarde", setFlags: ['extorsionado'] },
      { text: "Atacarla y huir", impact: "violencia", setFlags: ['policia_busca'] }
    ]
  },

  {
    id: 'boss_cura_demonio',
    minScene: 7,
    text: "EL CURA DEMONIO de Avellaneda. Vino a 'exorcizarte' por una denuncia de los vecinos. Tu '{DEFECTO}' lo convence de que sí estás poseído.",
    options: [
      { text: "Dejarte exorcizar (te ahoga con agua bendita)", impact: "estupido" },
      { text: "Atacarlo en pleno ritual", impact: "violencia", setFlags: ['mato_a_alguien'] },
      { text: "Fingir poseído y atacarlo en trance", impact: "traicion" }
    ]
  },

  {
    id: 'boss_la_yiya',
    minScene: 10,
    text: "LA YIYA, la viuda envenenadora del barrio (4 maridos muertos), te invita a tomar el té. Sabe lo de tu 'gano_plata'.",
    options: [
      { text: "Tomar el té (puede ser veneno)", impact: "estupido" },
      { text: "Casarte con ella (estrategia)", impact: "traicion", setFlags: ['gano_plata'] },
      { text: "Denunciarla a la policía", impact: "cobarde", setFlags: ['policia_busca'] }
    ]
  },

  {
    id: 'boss_el_pelado',
    minScene: 5,
    text: "EL PELADO, sicario freelance que cobra en huevos. Te dice: 'me contrataron para matarte. Te doy 10 minutos para convencerme de no hacerlo'.",
    options: [
      { text: "Ofrecerle más guita de la que cobró", impact: "social", setFlags: ['debe_mafia'] },
      { text: "Ofrecerle matar al que lo contrató", impact: "traicion", setFlags: ['mato_a_alguien'] },
      { text: "Atacarlo primero por sorpresa", impact: "violencia", setFlags: ['lastima_grave'] }
    ]
  },

  {
    id: 'boss_dictador_jubilado',
    minScene: 12,
    text: "EL DICTADOR JUBILADO, ex-genocida que vive en tu cuadra, te invita a 'tomar unos mates'. Quiere reclutar un sucesor para 'volver al orden'.",
    options: [
      { text: "Aceptar y ser su discípulo", impact: "traicion", setFlags: ['gano_plata'] },
      { text: "Apuñalarlo con la bombilla del mate", impact: "violencia", setFlags: ['mato_a_alguien'] },
      { text: "Grabar todo y vendérselo a un periodista", impact: "social", setFlags: ['gano_plata', 'extorsionado'] }
    ]
  },

  {
    id: 'boss_la_madre',
    minScene: 8,
    text: "TU MADRE (que estaba muerta hace años) aparece en {LUGAR_PASADO} y te pregunta '¿en qué te convertiste, hijo?'. Está claramente viva. O un fantasma.",
    options: [
      { text: "Abrazarla y llorar", impact: "cobarde" },
      { text: "Atacarla pensando que es alucinación", impact: "violencia", setFlags: ['mato_a_alguien'] },
      { text: "Pedirle plata", impact: "estupido" }
    ]
  },

  {
    id: 'boss_satanas',
    minScene: 15,
    text: "SATANÁS en persona aparece en {LUGAR_PASADO}. 'Pibe, sos buen material. ¿Querés firmar el pacto? Te ofrezco 50 años más a cambio del alma.'",
    options: [
      { text: "Firmar con sangre", impact: "estupido", setFlags: ['gano_plata'] },
      { text: "Mandarlo a la concha de su madre", impact: "violencia" },
      { text: "Negociar condiciones más blandas", impact: "social", setFlags: ['debe_favor_mafia'] }
    ]
  },

  {
    id: 'boss_periodista',
    minScene: 6,
    text: "UN PERIODISTA DE CRÓNICA TV te aborda con cámara: 'sabemos lo que hiciste'. La cámara está prendida. La gente mira.",
    options: [
      { text: "Confesar todo en vivo llorando", impact: "estupido", setFlags: ['policia_busca'] },
      { text: "Atacar al periodista en vivo", impact: "violencia", setFlags: ['policia_busca', 'mato_a_alguien'] },
      { text: "Ofrecer exclusiva inventada a cambio de silencio", impact: "social", setFlags: ['extorsionado'] }
    ]
  },

  {
    id: 'boss_diego_armando',
    minScene: 20,
    text: "DIEGO ARMANDO MARADONA (resucitado en {LUGAR_PASADO}) te encara: 'pibe, te elegí para mi venganza divina. ¿Estás con la mano de Dios o con los pulpos?'",
    options: [
      { text: "Aceptar la misión divina", impact: "estupido", setFlags: ['mato_a_alguien'] },
      { text: "Pedirle un autógrafo y mandarlo al carajo", impact: "violencia", setFlags: ['lastima_grave'] },
      { text: "Filmarlo para vender el video a TyC", impact: "traicion", setFlags: ['gano_plata'] }
    ]
  },

  {
    id: 'boss_milei_doble',
    minScene: 14,
    text: "EL DOBLE DE MILEI (no es el verdadero, es uno barrial) te ofrece ser su sicario personal. Paga en dólares blue. Tu '{DEFECTO}' lo enamora.",
    options: [
      { text: "Aceptar el contrato libertario", impact: "social", setFlags: ['gano_plata', 'mato_a_alguien'] },
      { text: "Negarlo y huir al socialismo", impact: "cobarde", setFlags: ['extorsionado'] },
      { text: "Matarlo y reclamar el sueldo", impact: "violencia", setFlags: ['mato_a_alguien', 'policia_busca'] }
    ]
  },

  {
    id: 'boss_madre_zombie',
    minScene: 10,
    text: "TU MADRE VUELVE DEL CEMENTERIO. Está pudriéndose pero camina. 'Hijo, vení a abrazarme'. Tiene gusanos en los ojos.",
    options: [
      { text: "Abrazarla y aceptar el contagio", impact: "estupido", setFlags: ['lastima_grave'] },
      { text: "Volver a matarla en defensa propia", impact: "violencia", setFlags: ['mato_a_alguien'] },
      { text: "Internarla en el Borda", impact: "cobarde" }
    ]
  },

  {
    id: 'boss_carlitos_tevez',
    minScene: 18,
    text: "CARLITOS TEVEZ (perdido en Fuerte Apache, en una mala época) te apunta con escopeta. Te confunde con un periodista. Tu '{DEFECTO}' lo enfurece más.",
    options: [
      { text: "Cantarle 'que pasa Tevez'", impact: "estupido", setFlags: ['mato_a_alguien'] },
      { text: "Confesar que sos hincha de River", impact: "cobarde", setFlags: ['lastima_grave'] },
      { text: "Atacarlo con todo", impact: "violencia", setFlags: ['mato_a_alguien', 'policia_busca'] }
    ]
  }
];

function maybeBossScenario(char, sceneCount) {
  // Cada 5 escenas, 50% chance de boss. Cada 10, 80%.
  let chance = 0;
  if (sceneCount % 10 === 0 && sceneCount > 0) chance = 0.80;
  else if (sceneCount % 5 === 0 && sceneCount > 0) chance = 0.50;
  else return null;

  if (Math.random() > chance) return null;

  const eligible = BOSS_TEMPLATES.filter(b => sceneCount >= b.minScene);
  if (eligible.length === 0) return null;

  // No repetir bosses ya vistos en esta partida (track en char)
  if (!char._bossesSeen) char._bossesSeen = [];
  const fresh = eligible.filter(b => !char._bossesSeen.includes(b.id));
  const pool = fresh.length > 0 ? fresh : eligible;
  const template = pool[Math.floor(Math.random() * pool.length)];
  char._bossesSeen.push(template.id);

  return template;
}
