/* === MOCKERY ===
 * Frases burlonas para el death screen.
 * Humor negro crudo sin filtros. Selección contextual.
 */

const MOCKERY_VERY_FAST = [
  "Eso no fue muy taki taki rumba de tu parte...",
  "Terrible fraca, hermano.",
  "Un discapacitado lo hubiera hecho mejor.",
  "Tu personaje murió más rápido que mi abuela en la pileta.",
  "Hasta Helen Keller pilotearía mejor un personaje.",
  "Sobreviviste menos que un judío en Auschwitz.",
  "Hasta un Down con Parkinson lo hace mejor.",
  "Tu coeficiente intelectual jugando esto = 12.",
  "Fracasaste tan rápido que ni Dios te ayudó.",
  "Le ganaste a Cobaín en velocidad de autodestrucción.",
  "Murió como vivió: dando lástima.",
  "Tu personaje duró menos que un pacto entre menemistas.",
  "Hasta los soldados de Malvinas duraron más que vos.",
  "Pibe, ¿estás jugando con los pies o qué?",
  "Una marmota cieguita con epilepsia jugaría mejor.",
  "Hasta el muñeco del Pim Pam Pum aguanta más golpes.",
  "Te superó hasta Diego Maradona con las dos manos atadas.",
  "Decisiones de mierda. Literalmente.",
  "Tu personaje murió tan rápido que el doctor no firmó el certificado.",
  "Fracaso instantáneo. Récord olímpico de pésimo.",
  "Lo asesinaste vos mismo con decisiones de mierda.",
  "Un alzheimerizado con Tourette hubiera durado más.",
  "Tu juego duró menos que un matrimonio en Cancún."
];

const MOCKERY_AVERAGE = [
  "Promedio. Mediocre. Como vos.",
  "Ni fu ni fa. Como tu vida real.",
  "Aguantó algo. Pero igual murió de mierda.",
  "Decisiones tibias. Resultado tibio. Vida tibia.",
  "Sobreviviste lo justo para sufrir más.",
  "Pasó por la vida sin pena ni gloria. Mucha pena, cero gloria.",
  "Un veterano de Malvinas hubiera durado igual. Y eso no es elogio.",
  "Tu personaje hizo lo mínimo indispensable para morirse igual.",
  "Estuvo cerca de ser respetable. Cerca. Pero no.",
  "Sobrevivió. Hasta que no.",
  "Mediocridad olímpica. Bronce eterno.",
  "Hiciste lo que cualquier indigente del Once hubiera hecho.",
  "Tu performance está documentada como 'meh' en los anales del juego.",
  "Aguantó lo que aguanta un yogur abierto al sol.",
  "Si la vida fuera una nota: 4 raspando."
];

const MOCKERY_DECENT = [
  "Sobreviviste un buen rato. Igual te moriste como un boludo.",
  "No tan mal. Pero igual fracasaste, eh.",
  "Aguantaste varios golpes. Hasta que el último te volteó.",
  "Decente. Para ser un pobre diablo.",
  "Mostraste algo de carácter. Después te quebraste, claro.",
  "Tu personaje casi parecía un humano funcional. Casi.",
  "Sobreviviste más que el matrimonio de tus viejos.",
  "Para alguien tan tarado, no estuvo mal del todo.",
  "Buen intento. Igual seguís siendo un perdedor.",
  "Aguantaste como aguantan las penas: lentamente, sin gloria.",
  "Tu performance amerita un aplauso. Lento. Sarcástico.",
  "Casi parecía que ibas a sobrevivir. Casi."
];

const MOCKERY_LEGENDARY = [
  "Respeto irónico. Aguantaste un montón.",
  "Pibe, ¿sos un cucaracho o qué? No te morías más.",
  "Tu personaje es un sobreviviente nato. Lástima que igual cayó.",
  "Hasta yo me sorprendí. Igual te morís, claro.",
  "Récord personal de aguante. Récord absoluto de fracaso.",
  "Vos jugás esto como si tu vida dependiera de la del personaje. Igual murió.",
  "Sobreviviste tanto que tuvimos que matarte a propósito.",
  "Es la primera vez que el juego se cansa antes que el personaje.",
  "Tu pobre diablo merece un monumento. De cartón. Quemado.",
  "Hasta los soldados japoneses de la guerra se rinden antes."
];

const MOCKERY_BY_CAUSE = {
  suicide: [
    "Encima se mató. Ni el juego pudo con tu inutilidad.",
    "Suicidio. La salida fácil. Como toda tu vida.",
    "Eligió la salida cobarde. Cómo no.",
    "Se mató antes de que lo mataran. Eficiente, al menos."
  ],
  mafia: [
    "La mafia te ajustó las cuentas. Como debe ser.",
    "Le debías a todo el mundo. Te cobraron en sangre. Bien.",
    "El Chino no perdona. Vos lo sabías y aún así.",
    "Plata mal manejada = bala bien colocada."
  ],
  accumulated: [
    "Tu cuerpo dijo basta. Encima eso.",
    "Tantos traumas que ni el ataúd quiso aceptarlo entero.",
    "Te rompiste de tanto romperte. Poético, en el mal sentido."
  ],
  physical: [
    "Le partieron la cabeza y vos seguías haciendo decisiones de mierda.",
    "Murió como nació: gritando y desnudo.",
    "Sangrando hasta el final. Estilo."
  ]
};

const MOCKERY_BONUS = {
  brokeAsf: [
    "Encima murió debiendo plata. Generacionalmente pobre.",
    "Murió sin un peso. Como su padre. Y el padre de su padre.",
    "Ni para el cajón le alcanza. Caridad parroquial."
  ],
  sanityFull: [
    "Murió sin enterarse que estaba vivo. Bendita inconsciencia.",
    "Mantuvo la cordura intacta. Total, nunca la usó.",
    "Murió mentalmente sano. Físicamente reventado."
  ],
  manyTraumas: [
    "Más traumas que un veterano de Malvinas en una bengala.",
    "Su cuerpo era un libro de anatomía de lo que NO debe pasarte.",
    "Acumuló traumas como otros acumulan figuritas."
  ]
};

function getMockery(char, deathCause) {
  let pool;
  if (char.daysAlive < 4) pool = MOCKERY_VERY_FAST;
  else if (char.daysAlive < 10) pool = MOCKERY_AVERAGE;
  else if (char.daysAlive < 20) pool = MOCKERY_DECENT;
  else pool = MOCKERY_LEGENDARY;

  let main = pick(pool);
  let extras = [];

  // Bonus contextual
  if (MOCKERY_BY_CAUSE[deathCause] && randomChance(0.7)) {
    extras.push(pick(MOCKERY_BY_CAUSE[deathCause]));
  }
  if (char.stats.money < -800 && randomChance(0.5)) {
    extras.push(pick(MOCKERY_BONUS.brokeAsf));
  }
  if (char.stats.sanity >= 90 && randomChance(0.5)) {
    extras.push(pick(MOCKERY_BONUS.sanityFull));
  }
  if (char.traumas.length >= 8 && randomChance(0.6)) {
    extras.push(pick(MOCKERY_BONUS.manyTraumas));
  }

  // Limitar a 2 frases máximo
  if (extras.length > 1) extras = [extras[0]];

  return [main, ...extras].join(' ');
}
