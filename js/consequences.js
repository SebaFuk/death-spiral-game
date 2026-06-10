/* === CONSEQUENCE ENGINE ===
 * applyChoice: aplica delta a stats, genera trauma, narrativa, evalúa muerte.
 */

const TRAUMA_TYPES = [
  { type: 'lost_eye', label: 'Perdió un ojo', side: 'left', severity: 25 },
  { type: 'lost_eye', label: 'Perdió el otro ojo', side: 'right', severity: 25 },
  { type: 'lost_ear', label: 'Le arrancaron una oreja', side: 'left', severity: 15 },
  { type: 'lost_ear', label: 'Le arrancaron la otra oreja', side: 'right', severity: 15 },
  { type: 'lost_nose', label: 'Le mordieron la nariz', severity: 20 },
  { type: 'lost_hair', label: 'Perdió el pelo por estrés', severity: 10 },
  { type: 'broken_teeth', label: 'Le rompieron los dientes', severity: 15 },
  { type: 'scar_face', label: 'Cicatriz facial profunda', severity: 12, x: 130, y: 180 },
  { type: 'burn', label: 'Quemadura de tercer grado', severity: 18, x: 115, y: 225 },
  { type: 'bandage', label: 'Fractura de cráneo', severity: 30 },
  { type: 'blood_drip', label: 'Hemorragia en la boca', severity: 22, x: 150, y: 260 },
  { type: 'bruise', label: 'Hematoma desfigurante', severity: 10, x: 135, y: 200 },
  { type: 'stitches', label: 'Sutura facial mal hecha', severity: 14, x: 115, y: 195 }
];

const NARRATIVE_TEMPLATES = {
  violencia: [
    "Saltaron las trompadas. {NOMBRE} no salió bien parado.",
    "Hubo sangre. Mucha. Y no era toda ajena.",
    "El forcejeo terminó mal. Algo crujió.",
    "Lo dejaron tirado en {LUGAR_PASADO}. Apenas respirando.",
    "{NOMBRE} dio batalla. Perdió, pero dio batalla.",
    "El cuchillo tocó hueso. {NOMBRE} sintió cómo se le iba la vida un cachito."
  ],
  cobarde: [
    "{NOMBRE} se cagó encima. Literal.",
    "Salió corriendo como nunca. Las lágrimas le mojaban la cara.",
    "Se quedó duro. No pudo mover ni un músculo.",
    "Se hizo pis del miedo. Le pasó factura emocional.",
    "Lloró desconsolado en el {LUGAR_PASADO}. Nadie lo abrazó.",
    "Se acurrucó en posición fetal. Le rompieron las costillas igual."
  ],
  social: [
    "Quedó debiendo favores. De los oscuros.",
    "Le sacaron hasta el último mango.",
    "Lo metieron en algo turbio. No se va a poder despegar fácil.",
    "Aceptó. Ahora le deben respeto, pero también odio.",
    "Lo vieron entrar. Lo vieron salir distinto.",
    "Le pidieron 'un favor más'. Sabe que nunca para."
  ],
  traicion: [
    "{NOMBRE} apuñaló por la espalda. La sensación duraría décadas.",
    "Se quedó con todo. Y con la culpa.",
    "Vendió al {NPC_PASADO}. Le entró un fajo en el bolsillo y un peso en el alma.",
    "Salió ganando. Pero el espejo no lo iba a perdonar.",
    "Cambió un amigo por unos pesos. Y volvería a hacerlo.",
    "Lo delató con tal de salvar su culo. Funcionó. Por ahora."
  ],
  estupido: [
    "Salió mal. Muy mal. ¿Cómo no lo previó?",
    "La idea sonaba genial en su cabeza. Después no tanto.",
    "Le explotó en la cara. Casi literalmente.",
    "Hizo lo más imbécil que podía hacer. Y lo hizo con ganas.",
    "El plan duró 12 segundos. El daño duraría meses.",
    "Hasta {NPC_PASADO} se rió en su cara antes de irse."
  ]
};

function applyChoice(char, option, scenario) {
  const impact = option.impact;
  const luck = char.stats.luck;
  let healthDelta = 0;
  let sanityDelta = 0;
  let moneyDelta = 0;
  let newTrauma = null;

  // Impactos base por tipo
  switch (impact) {
    case 'violencia':
      healthDelta = -randomBetween(15, 40);
      sanityDelta = -randomBetween(5, 15);
      if (randomChance(0.5)) newTrauma = generateRandomTrauma(char);
      moneyDelta = randomBetween(-100, 300);
      break;
    case 'cobarde':
      sanityDelta = -randomBetween(10, 25);
      healthDelta = -randomBetween(0, 10);
      moneyDelta = randomBetween(-300, 50);
      break;
    case 'social':
      sanityDelta = -randomBetween(5, 15);
      moneyDelta = randomBetween(-500, 200);
      healthDelta = -randomBetween(0, 8);
      break;
    case 'traicion':
      sanityDelta = -randomBetween(15, 30);
      moneyDelta = randomBetween(100, 600);
      if (randomChance(0.25)) newTrauma = generateRandomTrauma(char);
      break;
    case 'estupido':
      // Random extremo
      if (randomChance(0.4)) {
        healthDelta = -randomBetween(20, 50);
        if (randomChance(0.7)) newTrauma = generateRandomTrauma(char);
      } else if (randomChance(0.3)) {
        moneyDelta = randomBetween(500, 1500);
        sanityDelta = -10;
      } else {
        sanityDelta = -randomBetween(20, 40);
        healthDelta = -randomBetween(5, 20);
      }
      break;
  }

  // Modificador de suerte
  if (luck < 5 && randomChance(0.4)) {
    healthDelta -= 15;
    if (!newTrauma && randomChance(0.5)) newTrauma = generateRandomTrauma(char);
  }
  if (luck > 15 && randomChance(0.3)) {
    healthDelta = Math.floor(healthDelta * 0.5);
    moneyDelta += 100;
  }

  // Aplicar deltas
  char.stats.health = clamp(char.stats.health + healthDelta, 0, 100);
  char.stats.sanity = clamp(char.stats.sanity + sanityDelta, 0, 100);
  char.stats.money += moneyDelta;
  if (newTrauma) {
    char.traumas.push(newTrauma);
    char.stats.health -= newTrauma.severity;
    char.stats.health = clamp(char.stats.health, 0, 100);
  }

  char.daysAlive += randomBetween(1, 3);
  char.choicesMade++;

  // Story flags
  applyFlagChanges(char, option, impact);
  char.storyContext.lastImpact = impact;
  char.storyContext.lastChoiceText = option.text;

  const narrative = generateNarrative(impact, char, scenario);
  char.storyContext.lastNarrative = narrative;

  // Log a history
  char.history.push({
    scene: scenario.text,
    choice: option.text,
    narrative,
    deltas: { healthDelta, sanityDelta, moneyDelta },
    trauma: newTrauma ? newTrauma.label : null
  });

  // Death check
  const deathCause = checkDeath(char, impact);

  return {
    narrative,
    deltas: { healthDelta, sanityDelta, moneyDelta },
    newTrauma,
    deathCause
  };
}

function checkDeath(char, lastImpact) {
  if (char.stats.health <= 0) return 'physical';
  if (char.stats.sanity <= 0) return 'suicide';
  if (char.stats.money <= -2000) return 'mafia';
  if (char.traumas.length >= 12) return 'accumulated';

  // Crit aleatorio para malas decisiones con baja suerte
  if (char.stats.luck < 4 && lastImpact === 'violencia' && randomChance(0.18)) {
    return 'physical';
  }
  if (char.stats.luck < 6 && lastImpact === 'estupido' && randomChance(0.15)) {
    return 'physical';
  }

  return null;
}

function generateRandomTrauma(char) {
  // No repetir el mismo trauma (mismo type + side si aplica)
  const existing = new Set(char.traumas.map(t => t.type + (t.side || '')));
  const available = TRAUMA_TYPES.filter(t => !existing.has(t.type + (t.side || '')));
  if (available.length === 0) return null;
  return { ...pick(available) };
}

function generateNarrative(impact, char, scenario) {
  const template = pick(NARRATIVE_TEMPLATES[impact] || NARRATIVE_TEMPLATES.estupido);
  const firstName = char.name.split(' ')[0];
  return template
    .replaceAll('{NOMBRE}', firstName)
    .replaceAll('{LUGAR_PASADO}', scenario.slots['{LUGAR}'] || 'la calle')
    .replaceAll('{NPC_PASADO}', scenario.slots['{NPC}'] || 'el otro');
}

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}
