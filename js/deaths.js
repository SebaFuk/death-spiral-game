/* === DEATHS ===
 * Procedural death narrative + epitafio.
 */

const DEATH_TEMPLATES = {
  physical: [
    "{NOMBRE} murió a los {EDAD} años en {LUGAR}. Lo encontraron con {ULTIMO_TRAUMA} y media sonrisa torcida. Llevaba {DIAS} días intentando sobrevivir como {PROFESION}.",
    "Le partieron la cabeza con {OBJETO_RANDOM} en {LUGAR}. {NOMBRE} ni se enteró. Tenía {EDAD} años y un futuro absolutamente nulo.",
    "{NOMBRE}, {PROFESION} de profesión, se desangró tirado en {LUGAR}. Su último pensamiento fue '¿por qué siempre yo?'. La respuesta es obvia.",
    "El final de {NOMBRE} llegó cuando {NPC_RANDOM} lo confundió con otro y le metió {OBJETO_RANDOM} en el cuello. Murió rápido. Para algo bueno había servido la vida.",
    "Lo encontraron rígido en {LUGAR}, abrazado a una botella de cualquier cosa. Tenía {TRAUMAS} traumas visibles y un solo zapato.",
    "{NOMBRE} expiró en {LUGAR} mientras intentaba escapar de algo que él mismo había empezado. Tenía {EDAD} años, los cuales nadie lloró."
  ],
  suicide: [
    "{NOMBRE} no aguantó más. Se colgó en {LUGAR} con una soga improvisada. Tenía {EDAD} años y demasiadas voces en la cabeza.",
    "Se metió {OBJETO_RANDOM} por la boca en {LUGAR}. Murió como vivió: solo y mal acompañado. {DIAS} días le duró la cordura.",
    "Saltó del balcón del PAMI. {NOMBRE} pensó en último momento que igual no iba a llegar a fin de mes. Tenía razón.",
    "{NOMBRE} se voló los sesos con la pistola de {NPC_RANDOM}. Le dejó una nota que decía 'al menos me ahorré la cena familiar del domingo'.",
    "Se tomó toda la lavandina en {LUGAR}. Sufrió 3 horas. {NOMBRE} pensaba que sería más rápido, como tantas cosas en su vida.",
    "{NOMBRE} se prendió fuego en la Plaza de Mayo. Nadie filmó. Hasta para morirse fue irrelevante."
  ],
  mafia: [
    "Le debía $2000 al Chino. El Chino mandó a {NPC_RANDOM} con {OBJETO_RANDOM}. {NOMBRE} apareció en pedazos en {LUGAR}. Pedazos chicos.",
    "El sicario freelance de WhatsApp llegó a {LUGAR} y cumplió su trabajo. {NOMBRE} pagó la deuda con sangre, que es lo único que le quedaba.",
    "Tres tipos lo subieron a una camioneta blanca en {LUGAR}. Nunca lo vieron más. Sus traumas se quedaron flotando.",
    "{NOMBRE} se hizo el vivo con la mafia rusa de Once. Lo encontraron sin lengua, sin manos y sin dignidad póstuma en {LUGAR}.",
    "La deuda le pasó factura. {NOMBRE} terminó como abono para los limoneros de {LUGAR}. {DIAS} días de pánico, un solo final."
  ],
  accumulated: [
    "El cuerpo de {NOMBRE} dijo basta. Demasiados traumas, demasiados golpes. Se desplomó en {LUGAR} y no se levantó más. {TRAUMAS} marcas le quedaron grabadas.",
    "Murió de carga acumulada en {LUGAR}. {NOMBRE} acumuló {TRAUMAS} traumas en {DIAS} días. El corazón dijo 'hasta acá, hermano'.",
    "{NOMBRE} colapsó. Su cuerpo era un mapa de cicatrices y mala suerte. {EDAD} años cumplidos, ni uno bien vivido. Final en {LUGAR}.",
    "El sistema nervioso de {NOMBRE} hizo fundido masivo. Convulsionó en {LUGAR} con {TRAUMAS} marcas visibles. Lo despidieron sin honores."
  ]
};

const EPITAFIOS = [
  "Que la tierra le sea pesada.",
  "Acá yace alguien que no será extrañado.",
  "Nació, sufrió, murió. Fin del resumen.",
  "Le rompieron tanto que ni el ataúd quiso recibirlo.",
  "RIP. No descanse mucho.",
  "Hasta el cura tuvo que improvisar el sermón.",
  "Sus últimas palabras fueron: 'la concha de tu madre'.",
  "El velorio duró menos que su vida.",
  "Lo enterraron en el patio. Salía más barato.",
  "El epitafio dice: 'al menos ya no jode'.",
  "Su madre, desde el más allá, suspiró aliviada.",
  "Pidió ser cremado para no molestar más. Lo tiraron al inodoro."
];

function generateDeath(char, cause) {
  const templates = DEATH_TEMPLATES[cause] || DEATH_TEMPLATES.physical;
  const template = pick(templates);

  const lastTrauma = char.traumas.length > 0
    ? char.traumas[char.traumas.length - 1].label.toLowerCase()
    : 'una mueca de horror';

  const lastScene = char.history.length > 0
    ? char.history[char.history.length - 1]
    : null;
  const lastLugar = lastScene ? (extractLugar(lastScene.scene) || pick(DATA.lugares)) : pick(DATA.lugares);

  const narrative = template
    .replaceAll('{NOMBRE}', char.name)
    .replaceAll('{EDAD}', char.age)
    .replaceAll('{LUGAR}', lastLugar)
    .replaceAll('{PROFESION}', char.profession.toLowerCase())
    .replaceAll('{DIAS}', char.daysAlive)
    .replaceAll('{TRAUMAS}', char.traumas.length)
    .replaceAll('{ULTIMO_TRAUMA}', lastTrauma)
    .replaceAll('{NPC_RANDOM}', pick(DATA.npcs).toLowerCase())
    .replaceAll('{OBJETO_RANDOM}', pick(DATA.objetos).toLowerCase());

  const epitafio = pick(EPITAFIOS);

  return narrative + '\n\n— ' + epitafio;
}

function extractLugar(text) {
  // Heurística: el lugar suele aparecer entre 'en' y un punto
  const m = text.match(/en (un[oa]? )?([A-Z][^.,]+)/);
  return m ? m[2] : null;
}
