/* === BIOGRAPHY GENERATOR ===
 * Genera biografía completa coherente con stats + defectos + skills + history + causa muerte.
 * Dos versiones: media (6-8 párrafos) y larga (12-15). */

const Biography = (() => {

  /* === POOLS DE EVENTOS POR ETAPA === */

  const NACIMIENTO_TEMPLATES = [
    "{NOMBRE} nació en {LUGAR_NACIMIENTO} un {DIA} de {MES} de {AÑO}. Su madre lo {ACCION_MADRE} apenas vio que tenía {DEFECTO_FISICO_OBVIO}. Su padre {ACCION_PADRE}.",
    "El parto de {NOMBRE} fue un desastre. La partera dijo 'este pibe ya viene con mala estrella'. Tenía razón. Nació en {LUGAR_NACIMIENTO} y nadie lo esperaba.",
    "{NOMBRE} fue el {NUMERO_HIJO} hijo no deseado de una familia de {LUGAR_NACIMIENTO}. Su padre era {OFICIO_PADRE}. Su madre {ACCION_MADRE_2}.",
    "Lo encontraron envuelto en un diario tirado en {LUGAR_NACIMIENTO}. Una vecina lo crió hasta que cumplió 7 años y después lo mandó al hogar de huérfanos.",
    "{NOMBRE} nació prematuro, sietemesino, con bajo peso. Los médicos dijeron que no iba a sobrevivir. Sobrevivió. A veces eso es peor."
  ];

  const INFANCIA_TEMPLATES = [
    "De chico era {TIPO_CHICO}. Sus compañeros lo molestaban por su {DEFECTO_FISICO}. A los {EDAD_INFANCIA} años ya había {ACTO_INFANCIA_NEGATIVO}.",
    "La escuela primaria fue un infierno. {NOMBRE} repitió {REPITE_VECES} veces. La maestra dijo 'este pibe no va a llegar a nada'. Tenía razón.",
    "Su infancia se resume así: cinto, hambre, frío. Aprendió a {SKILL_INFANCIA} antes de aprender a leer.",
    "A los {EDAD_INFANCIA} años descubrieron que tenía {DEFECTO_MENTAL}. Lo llevaron a un médico del PAMI que le recetó {MEDICAMENTO_TRUCHO}. Nunca lo tomó.",
    "Era el chico raro del barrio. Ya desde {EDAD_TEMPRANA} mostraba señales de {SIGNO_TEMPRANO}. Los vecinos cruzaban la vereda cuando lo veían.",
    "Lo expulsaron del colegio a los {EDAD_EXPULSION} años después de {INCIDENTE_ESCOLAR}. Su madre lloró tres días. Después se acostumbró."
  ];

  const ADOLESCENCIA_TEMPLATES = [
    "A los 15 años ya estaba metido en {CRIMEN_TEMPRANO}. Lo agarraron pero como era menor lo soltaron. Aprendió que las consecuencias no existen.",
    "Su primera novia fue {NOVIA_TIPO}. Duró {DURACION_NOVIA}. Cuando lo dejó dijo 'sos peor que un perro'. {NOMBRE} estuvo dos años sin hablar con mujeres.",
    "A los 17 probó {DROGA_TEMPRANA} por primera vez. Le gustó. Demasiado. No volvió a estar sobrio.",
    "Trabajó de {PRIMER_TRABAJO} desde los 13. Lo echaron por {RAZON_DESPIDO}.",
    "Conoció a {NPC} en la villa cuando tenía 16. Esa amistad lo iba a arruinar décadas después.",
    "Su adolescencia fue una serie de cárceles cortas, novias horribles y trabajos peores. Nada nuevo en el barrio."
  ];

  const JUVENTUD_TEMPLATES = [
    "Cuando cumplió 20, ya tenía {NUMERO_CAUSAS} causas penales pendientes. Su tío lo recomendó para trabajar de {PROFESION}. Empezó esa misma semana.",
    "{NOMBRE} encontró su vocación a los {EDAD_VOCACION} años. Sería {PROFESION}. Sus compañeros decían que tenía 'don' para eso. Era el peor cumplido posible.",
    "Conoció a su {RELACION_AMOROSA} en {LUGAR}. Se enamoró rápido. Lo cagaron rápido también. Aprendió a confiar en nadie.",
    "Pasó la juventud entre {LUGAR_FRECUENTE_1} y {LUGAR_FRECUENTE_2}. No hizo nada productivo en esos años. Bebió mucho.",
    "Intentó cambiar varias veces. Se anotó en un curso de {CURSO_TRUCHO}. Abandonó al mes. Volvió al paco."
  ];

  const ADULTEZ_TEMPLATES = [
    "De adulto se especializó en {ESPECIALIDAD}. Era conocido en el barrio como {APODO}. La policía lo tenía fichado pero nunca pudieron probar nada.",
    "{NOMBRE} se casó con {ESPOSA_TIPO}. El matrimonio duró {DURACION_MATRIMONIO}. Tuvieron {NUM_HIJOS} hijos. Ninguno habla con él hoy.",
    "Le diagnosticaron {ENFERMEDAD} a los 35. El médico le dijo que tenía que dejar de fumar/tomar/comer porquerías. {NOMBRE} le dijo que se vaya a la concha de la lora.",
    "Trabajó toda su vida adulta de {PROFESION}. Nunca tuvo otra cosa. No ahorró un peso. No tenía obra social.",
    "Sus únicas amistades eran del barrio: {NPC} (el dealer), {NPC_2} (el cura corrupto) y la viuda del kiosquero ruso."
  ];

  const DECISIONES_INTRO = [
    "Los últimos {DIAS} días de su vida fueron los peores. Empezó cuando {EVENTO_DETONANTE}.",
    "Su vida cambió un {DIA_SEMANA} de mierda. {EVENTO_DETONANTE}.",
    "Todo se fue al carajo en menos de un mes. Acá va lo que pasó:",
    "El final de {NOMBRE} no fue rápido ni limpio. Acá la crónica:"
  ];

  const MUERTE_TEMPLATES = {
    physical: [
      "Y así murió {NOMBRE}, a los {EDAD} años, en {LUGAR_FINAL}. Lo encontraron {COMO_LO_ENCONTRARON}. {EPITAFIO_FINAL}.",
      "El final llegó en {LUGAR_FINAL}. {NOMBRE} no se vio venir el golpe. {DETALLE_MUERTE}. Su madre, en el más allá, suspiró aliviada.",
      "Lo agarraron en {LUGAR_FINAL}. {DETALLE_MUERTE}. Tenía {EDAD} años y los traumas acumulados de tres vidas peores."
    ],
    suicide: [
      "{NOMBRE} no aguantó más. Se {METODO_SUICIDIO} en {LUGAR_FINAL}. Dejó una nota: '{NOTA_SUICIDA}'. Tenía {EDAD} años.",
      "La cordura cedió primero. {NOMBRE} se {METODO_SUICIDIO} en {LUGAR_FINAL}. Nadie se enteró por tres días.",
      "Después de {DIAS} días de descenso, {NOMBRE} eligió el final. {METODO_SUICIDIO}. Lo encontraron en {LUGAR_FINAL}, con cara de paz por primera vez en su vida."
    ],
    mafia: [
      "La deuda no la podía pagar. Mandaron a {SICARIO} con {ARMA}. {NOMBRE} terminó en {LUGAR_FINAL}, en pedazos. {EPITAFIO_FINAL}.",
      "El Chino no perdona. Lo llevaron a {LUGAR_FINAL}, le rompieron las rodillas y después le metieron una bala. {DETALLE_MUERTE}.",
      "Tres tipos lo subieron a una Ford Falcon blanca en {LUGAR_FINAL}. Su cuerpo nunca apareció completo. {EPITAFIO_FINAL}."
    ],
    accumulated: [
      "El cuerpo de {NOMBRE} dijo basta. Demasiados traumas. Se desplomó en {LUGAR_FINAL} y no se levantó más. Tenía {NUM_TRAUMAS} cicatrices visibles y mil internas.",
      "Murió de carga acumulada en {LUGAR_FINAL}. {NUM_TRAUMAS} traumas en {DIAS} días. El corazón dijo 'hasta acá, hermano'.",
      "Convulsionó tres veces en {LUGAR_FINAL}. La cuarta no salió. {NOMBRE} acumuló más golpes que un saco de boxeo. {EPITAFIO_FINAL}."
    ],
    leyenda: [
      "{NOMBRE} sobrevivió 50 días. Lo imposible. Pasó a ser leyenda del barrio. Los pibes lo señalan. Las viejas se persignan. El cura le tiene miedo. Sigue vivo, en alguna parte.",
      "Contra todos los pronósticos, {NOMBRE} llegó a los 50 días. Su nombre se cuenta en las pensiones del Once. Es leyenda viva del fracaso."
    ]
  };

  /* === DATOS RANDOM PARA SLOTS === */

  const SLOT_DATA = {
    DIA: ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'],
    MES: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
    ACCION_MADRE: ['rechazó', 'abandonó', 'odió', 'maldijo en silencio', 'miró con asco', 'lloró sin parar'],
    ACCION_MADRE_2: ['era prostituta en Sarmiento', 'estaba internada en el Borda', 'lo regaló a una vecina', 'lo amamantó tres días y se fue', 'lo cambió por un par de zapatos'],
    ACCION_PADRE: ['nunca apareció', 'se fue al Chaco esa misma semana', 'lo negó hasta el día de su muerte', 'estaba preso en Devoto', 'lo confundió con un perro callejero'],
    LUGAR_NACIMIENTO: ['una pensión de Once', 'la villa 1-11-14', 'un hospital municipal sin papeles', 'el geriátrico abandonado de Lanús', 'la casa tomada de la abuela', 'una zanja en La Tablada'],
    NUMERO_HIJO: ['séptimo', 'cuarto', 'décimo', 'tercer', 'quinto', 'segundo'],
    OFICIO_PADRE: ['cartonero alcohólico', 'cura excomulgado', 'sicario freelance', 'chofer del Sata', 'limpiador de morgues', 'estafador piramidal'],
    TIPO_CHICO: ['tímido y violento', 'gordo y traumado', 'flaco y enfermo', 'silencioso y raro', 'agresivo desde nacimiento', 'pegado a su madre muerta'],
    EDAD_INFANCIA: [6, 7, 8, 9, 10, 11],
    EDAD_TEMPRANA: [4, 5, 6],
    EDAD_EXPULSION: [9, 10, 11, 12],
    ACTO_INFANCIA_NEGATIVO: ['matado un gato a piedrazos', 'incendiado el aula', 'mordido a la directora', 'robado el almuerzo de los compañeros tres meses seguidos', 'tocado raro a otro chico'],
    REPITE_VECES: [2, 3, 4, 5],
    SKILL_INFANCIA: ['robar', 'mentir', 'pegar', 'esconderse', 'fingir epilepsia', 'llorar a pedido'],
    MEDICAMENTO_TRUCHO: ['Rivotril del bueno', 'pastillas blancas de origen dudoso', 'jarabe expectorante con cocaína', 'inyecciones de algo amarillo'],
    SIGNO_TEMPRANO: ['psicopatía juvenil', 'crueldad con animales', 'fascinación por el fuego', 'incontinencia hasta los 12', 'amistad con cadáveres', 'mentira patológica'],
    INCIDENTE_ESCOLAR: ['romperle la cabeza al compañero con un termo', 'meter una rata en el bolso de la maestra', 'mostrarle el pito a la directora', 'masturbarse en el aula', 'envenenar al perro del portero'],
    CRIMEN_TEMPRANO: ['robo de motos', 'venta de pegamento', 'cobranza con violencia', 'tráfico de hostias', 'venta de droga a otros nenes', 'punguismo en bondi'],
    NOVIA_TIPO: ['una prima', 'la travesti del cabaret', 'una jubilada del PAMI', 'la hija del vecino narco', 'una compañera con embarazo previo'],
    DURACION_NOVIA: ['dos semanas', 'tres meses', 'una noche', 'cuatro años de tortura', 'lo que duró una caja de fernet'],
    DROGA_TEMPRANA: ['paco', 'pegamento', 'cocaína cortada con cal', 'jarabe expectorante', 'pastillas robadas del PAMI', 'merca con piedras'],
    PRIMER_TRABAJO: ['cuidacoches', 'trapito', 'pibe de los mandados de un narco', 'limpiador de baños del Borda', 'cobrador apostólico junior'],
    RAZON_DESPIDO: ['robarse la caja', 'tocar raro a una clienta', 'aparecer drogado tres días', 'hacer pis en la mesa del jefe', 'amenazar al dueño con un cuchillo'],
    NUMERO_CAUSAS: [3, 5, 7, 8, 11],
    EDAD_VOCACION: [19, 21, 23, 24, 25],
    RELACION_AMOROSA: ['esposa', 'novia', 'amante', 'pareja del trabajo', 'gemela de un compañero'],
    LUGAR_FRECUENTE_1: ['el bingo de Caballito', 'el casino flotante', 'la sala de espera del PAMI', 'el velorio de cualquiera', 'la comisaría 7ma'],
    LUGAR_FRECUENTE_2: ['el almacén del Polaco', 'la pensión de las prostitutas', 'el bunker de paco', 'el quincho del tío golpeador', 'el cementerio'],
    CURSO_TRUCHO: ['mecánica de motos', 'cocina para hoteles', 'guardia de seguridad', 'cosmiatría', 'recursos humanos por correspondencia'],
    ESPECIALIDAD: ['robar billeteras a ciegos', 'falsificar firmas de jubilados', 'envenenar perros a pedido', 'cobrar deudas con violencia mínima', 'estafar a evangélicos'],
    APODO: ['"El Sapo"', '"Cabezón"', '"El Diente"', '"Pichi"', '"Truchín"', '"El Loco de la Plancha"', '"Tres Dedos"', '"Pelado Chu"'],
    ESPOSA_TIPO: ['una prostituta del Once', 'la viuda del kiosquero', 'su prima hermana', 'una bipolar sin medicar', 'una alcohólica de Lanús'],
    DURACION_MATRIMONIO: ['11 meses', '3 años', 'una semana', 'lo que duraron las fotos del casamiento', '7 años de tortura mutua'],
    NUM_HIJOS: [0, 1, 2, 4, 6, 9, 12],
    ENFERMEDAD: ['cirrosis', 'sífilis terciaria', 'cáncer de garganta', 'enfisema', 'hepatitis C', 'tuberculosis multidroga'],
    EVENTO_DETONANTE: ['conoció a {NPC} en {LUGAR}', 'le mataron a un primo', 'le cayó la AFIP', 'lo dejó la mujer', 'le diagnosticaron algo terminal', 'lo amenazó la mafia'],
    DIA_SEMANA: ['martes', 'miércoles', 'jueves a la madrugada', 'sábado feriado', 'domingo de pascuas'],
    COMO_LO_ENCONTRARON: ['rígido y sonriendo', 'desangrándose despacio', 'mordido por ratas', 'con cara de sorpresa', 'sin un zapato', 'abrazado a una botella'],
    DETALLE_MUERTE: ['Murió rápido, para algo bueno', 'Tardó tres horas en irse', 'Apenas se quejó', 'Tuvo tiempo de putear a todo el mundo', 'Lloró como nunca había llorado'],
    METODO_SUICIDIO: ['colgó con una soga de baño', 'tomó toda la lavandina del kiosco', 'tiró del balcón del PAMI', 'pegó un tiro con la pistola del cuñado', 'prendió fuego solo en la plaza'],
    NOTA_SUICIDA: ['perdón mamá', 'la concha de tu madre, mundo', 'al menos ya no jodo más', 'fue divertido mientras duró', 'culpa del Polaco', 'busquen al cura, él sabe'],
    SICARIO: ['el Pichi Loco', 'dos peruanos del Once', 'el sicario del Chino', 'tu propio primo', 'un cobrador apostólico ruso'],
    ARMA: ['una Bersa calibre 22', 'un machete oxidado', 'un fierro de albañilería', 'una motosierra', 'un cable pelado'],
    EPITAFIO_FINAL: ['Que la tierra le sea pesada', 'Acá yace alguien que no será extrañado', 'Nadie fue al velorio', 'El cura no quiso bendecirlo', 'Lo enterraron en cal viva, por las dudas']
  };

  /* === HELPERS === */

  function pickSlot(name) {
    return pick(SLOT_DATA[name] || ['???']);
  }

  function stripParens(s) {
    return String(s || '').replace(/\s*\([^)]*\)/g, '').trim();
  }

  function fillTemplate(template, char, extras = {}) {
    let result = template;
    const slots = {
      NOMBRE: char.name.split(' ')[0],
      NOMBRE_COMPLETO: char.name,
      EDAD: char.age,
      PROFESION: stripParens(char.profession),
      DIAS: char.daysAlive || 0,
      NUM_TRAUMAS: (char.traumas || []).length,
      DEFECTO_FISICO: stripParens(char.physicalDefects?.[0] || 'algo raro'),
      DEFECTO_FISICO_OBVIO: stripParens(char.physicalDefects?.[0] || 'algo en la cara'),
      DEFECTO_MENTAL: stripParens(char.mentalDefects?.[0] || 'rarezas en la cabeza'),
      SKILL: stripParens(char.skills?.[0] || 'sobrevivir mal'),
      LUGAR: pick(DATA.lugares || ['un lugar dudoso']),
      NPC: pick(DATA.npcs || ['un tipo cualquiera']),
      NPC_2: pick(DATA.npcs || ['otro tipo']),
      AÑO: 2025 - char.age + randomBetween(-2, 2),
      LUGAR_FINAL: extras.lugarFinal || pick(DATA.lugares || ['un lugar']),
      ...extras
    };

    // Reemplazar slots fijos
    for (const [k, v] of Object.entries(slots)) {
      result = result.replaceAll(`{${k}}`, v);
    }
    // Reemplazar slots dinámicos (SLOT_DATA)
    result = result.replace(/\{([A-Z_0-9]+)\}/g, (match, key) => {
      if (SLOT_DATA[key]) return pickSlot(key);
      return match;
    });

    // Pasada extra por si algún slot insertó otros slots
    result = result.replace(/\{([A-Z_0-9]+)\}/g, (match, key) => {
      if (slots[key] !== undefined) return slots[key];
      if (SLOT_DATA[key]) return pickSlot(key);
      return match;
    });

    return result;
  }

  /* === RECAP DE DECISIONES DEL RUN === */

  function generateDecisionRecap(char) {
    const history = char.history || [];
    if (history.length === 0) {
      return "No alcanzó a tomar decisiones importantes. Murió antes.";
    }

    const lines = [`Los últimos ${char.daysAlive} días de ${char.name.split(' ')[0]} fueron así:`];
    const sampleSize = Math.min(history.length, 10);
    const step = Math.max(1, Math.floor(history.length / sampleSize));

    for (let i = 0; i < history.length; i += step) {
      const h = history[i];
      lines.push(`• Día ${Math.floor((i / history.length) * char.daysAlive) + 1}: ${h.choice}. ${h.narrative}`);
    }

    if (char.storyContext?.pendingFlags?.length > 0) {
      const flagLabelsMap = (typeof FLAG_LABELS !== 'undefined') ? FLAG_LABELS : {};
      const readable = char.storyContext.pendingFlags
        .map(f => (flagLabelsMap[f] || f.replace(/_/g, ' ')).toLowerCase())
        .join(', ');
      lines.push(`Al final cargaba con: ${readable}.`);
    }

    return lines.join('\n\n');
  }

  /* === GENERADORES POR ETAPA === */

  function genNacimiento(char) {
    return fillTemplate(pick(NACIMIENTO_TEMPLATES), char);
  }
  function genInfancia(char) {
    return fillTemplate(pick(INFANCIA_TEMPLATES), char);
  }
  function genAdolescencia(char) {
    return fillTemplate(pick(ADOLESCENCIA_TEMPLATES), char);
  }
  function genJuventud(char) {
    return fillTemplate(pick(JUVENTUD_TEMPLATES), char);
  }
  function genAdultez(char) {
    return fillTemplate(pick(ADULTEZ_TEMPLATES), char);
  }
  function genDecisionesIntro(char) {
    return fillTemplate(pick(DECISIONES_INTRO), char);
  }
  function genMuerte(char, cause) {
    const templates = MUERTE_TEMPLATES[cause] || MUERTE_TEMPLATES.physical;
    const lastScene = char.history?.[char.history.length - 1];
    const lugarFinal = lastScene?.scene?.match(/en ([A-Z][^.,]+)/)?.[1] || pick(DATA.lugares);
    return fillTemplate(pick(templates), char, { lugarFinal });
  }

  /* === BIO MEDIA (6-8 párrafos) === */

  function generateMedium(char, cause) {
    return [
      genNacimiento(char),
      genInfancia(char),
      genJuventud(char),
      genAdultez(char),
      genDecisionesIntro(char) + '\n\n' + generateDecisionRecap(char),
      genMuerte(char, cause)
    ].join('\n\n');
  }

  /* === BIO LARGA (12-15 párrafos) === */

  function generateLong(char, cause) {
    return [
      `# CRÓNICA COMPLETA DE ${char.name.toUpperCase()} (${2025 - char.age}-${2025})`,
      '',
      `## I. ORIGEN`,
      genNacimiento(char),
      genNacimiento(char),
      '',
      `## II. INFANCIA`,
      genInfancia(char),
      genInfancia(char),
      '',
      `## III. ADOLESCENCIA`,
      genAdolescencia(char),
      genAdolescencia(char),
      '',
      `## IV. JUVENTUD`,
      genJuventud(char),
      genJuventud(char),
      '',
      `## V. ADULTEZ`,
      genAdultez(char),
      genAdultez(char),
      '',
      `## VI. LOS ÚLTIMOS DÍAS`,
      genDecisionesIntro(char),
      generateDecisionRecap(char),
      '',
      `## VII. EL FINAL`,
      genMuerte(char, cause),
      '',
      `---`,
      `Sobrevivió ${char.daysAlive} días. Acumuló ${(char.traumas || []).length} traumas. Tomó ${char.choicesMade || 0} decisiones lamentables. No será extrañado.`
    ].join('\n\n');
  }

  /* === DOWNLOAD === */

  function downloadAsText(bio, char) {
    const safeName = char.name.replace(/[^a-z0-9]/gi, '_').toLowerCase();
    const blob = new Blob([bio], { type: 'text/plain;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `cronica_${safeName}_${char.daysAlive}d.txt`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }

  return { generateMedium, generateLong, downloadAsText };
})();
