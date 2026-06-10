/* === PERLAS Y QUOTES ===
 * Perlas: momentos memorables generados durante la partida (combos raros, muertes únicas)
 * Quotes: últimas palabras coleccionables tipo Pokédex */

const QUOTES = [
  { id: 'q01', text: "Al menos no me vio mi madre." },
  { id: 'q02', text: "La concha de tu madre." },
  { id: 'q03', text: "Era todo verso." },
  { id: 'q04', text: "Decile a mi tía que la rifa era trucha." },
  { id: 'q05', text: "No tenía que haberme metido en esto." },
  { id: 'q06', text: "Dios, ¿en serio?" },
  { id: 'q07', text: "Sabía que iba a terminar así." },
  { id: 'q08', text: "Avisale al gordo que le debo." },
  { id: 'q09', text: "Pucha." },
  { id: 'q10', text: "Era mi mejor amigo." },
  { id: 'q11', text: "No siento la pierna." },
  { id: 'q12', text: "Mamá." },
  { id: 'q13', text: "Vení, no me dejes acá solo." },
  { id: 'q14', text: "El doctor me había dicho que tomara las pastillas." },
  { id: 'q15', text: "Esto es por la patria." },
  { id: 'q16', text: "Cobaina jugaba mejor." },
  { id: 'q17', text: "Tomá, cobrá esto." },
  { id: 'q18', text: "No le creas a tu hermano." },
  { id: 'q19', text: "Hoy me iba a confesar." },
  { id: 'q20', text: "El River sale campeón este año." },
  { id: 'q21', text: "El Boca sale campeón este año." },
  { id: 'q22', text: "¿Esto es el cielo o el infierno?" },
  { id: 'q23', text: "Dios no existe." },
  { id: 'q24', text: "Dios sí existe y es un hijo de puta." },
  { id: 'q25', text: "Le dije al cura que no me confiara." },
  { id: 'q26', text: "Avisale a mi hijo que no soy su padre." },
  { id: 'q27', text: "Te juro que no fui yo." },
  { id: 'q28', text: "Estoy limpio. Lo juro." },
  { id: 'q29', text: "Me cagaron." },
  { id: 'q30', text: "Por las dudas, decile a la policía que fui yo." },
  { id: 'q31', text: "Andate a la concha de tu hermana." },
  { id: 'q32', text: "Le rompí el cráneo a propósito, sí." },
  { id: 'q33', text: "Me hubiera ido al Chaco." },
  { id: 'q34', text: "Mañana arreglo todo." },
  { id: 'q35', text: "El que faltaba era el SIDA." },
  { id: 'q36', text: "Fue Menem." },
  { id: 'q37', text: "Es la última, te juro." },
  { id: 'q38', text: "Decile a tu vieja que estuve bien." },
  { id: 'q39', text: "El reloj era trucho igual." },
  { id: 'q40', text: "Soy más vivo muerto que vivo." },
  { id: 'q41', text: "Andate." },
  { id: 'q42', text: "¿Quién apagó la luz?" },
  { id: 'q43', text: "Carajo." },
  { id: 'q44', text: "Tenía razón mi vieja." },
  { id: 'q45', text: "Esto es por todos los que me cagaron." },
  { id: 'q46', text: "Avisale al panchero del 14 que tenía razón." },
  { id: 'q47', text: "No tenía que haber salido hoy." },
  { id: 'q48', text: "El Mundial 78 fue arreglado." },
  { id: 'q49', text: "Maradona estaba doping." },
  { id: 'q50', text: "Cuando me muera, plántenme un olivo." },
  { id: 'q51', text: "Soy peronista hasta la muerte. Literal." },
  { id: 'q52', text: "Voten a quien sea menos al de siempre." },
  { id: 'q53', text: "Saquen al perro." },
  { id: 'q54', text: "Le mentí a todos." },
  { id: 'q55', text: "Era pibe nomás." },
  { id: 'q56', text: "Hay otro Dios escondido." },
  { id: 'q57', text: "Era hermosa la vida hasta hoy." },
  { id: 'q58', text: "Me debían 200 mangos." },
  { id: 'q59', text: "Avisale al cura que no era pedófilo." },
  { id: 'q60', text: "Avisale al cura que sí era pedófilo." },
  { id: 'q61', text: "Toda mi guita está enterrada en el patio." },
  { id: 'q62', text: "Toda mi guita está en un colchón viejo." },
  { id: 'q63', text: "Soy yo, soy yo." },
  { id: 'q64', text: "No me hagan upa, déjenme acá." },
  { id: 'q65', text: "Me voy con mi viejo." },
  { id: 'q66', text: "El pollo no estaba bien." },
  { id: 'q67', text: "Sí, lo hice." },
  { id: 'q68', text: "No fue tan grave." },
  { id: 'q69', text: "Otra vez sopa." },
  { id: 'q70', text: "Pásenme un fernet antes." },
  { id: 'q71', text: "Decile a Cacho que cumplió." },
  { id: 'q72', text: "Decile a Cacho que no cumplió." },
  { id: 'q73', text: "Era todo culpa del bondi." },
  { id: 'q74', text: "Que no me velen, gasten esa guita." },
  { id: 'q75', text: "Que me velen con cumbia." },
  { id: 'q76', text: "Que me crémen, así no le pago al cementerio." },
  { id: 'q77', text: "El mate estaba lavado." },
  { id: 'q78', text: "La verdad ya no importa." },
  { id: 'q79', text: "Decile a mi hermana que sí me acosté con su novio." },
  { id: 'q80', text: "Decile a mi hermana que no me acosté con su novio (era mentira)." },
  { id: 'q81', text: "Esto es un karma." },
  { id: 'q82', text: "Me lo merezco." },
  { id: 'q83', text: "No me lo merezco." },
  { id: 'q84', text: "Era el último día antes de jubilarme." },
  { id: 'q85', text: "Yo no escribí esa nota." },
  { id: 'q86', text: "Yo sí escribí esa nota." },
  { id: 'q87', text: "Avisale a Maradona que lo amo." },
  { id: 'q88', text: "Maradona ya está muerto, ¿no?" },
  { id: 'q89', text: "Soy demasiado joven." },
  { id: 'q90', text: "Soy demasiado viejo para esto." },
  { id: 'q91', text: "Me hubiera ido a Italia." },
  { id: 'q92', text: "Me hubiera quedado en Italia." },
  { id: 'q93', text: "El asado estaba podrido." },
  { id: 'q94', text: "Decile a mi mujer que se vaya a la concha de la lora." },
  { id: 'q95', text: "Decile a mi mujer que la amo." },
  { id: 'q96', text: "Las dos cosas: que la amo y que se vaya." },
  { id: 'q97', text: "Boom." },
  { id: 'q98', text: "Listo, terminé." },
  { id: 'q99', text: "Solo tenía 23 años (mintió)." },
  { id: 'q100', text: "Buenas noches, los pastores." },
  { id: 'q101', text: "Me cago en la patria." },
  { id: 'q102', text: "Viva la patria." },
  { id: 'q103', text: "Las dos cosas, depende del día." },
  { id: 'q104', text: "Decile a Cristina que la amo." },
  { id: 'q105', text: "Decile a Macri que se vaya a la mierda." },
  { id: 'q106', text: "No fui peronista nunca." },
  { id: 'q107', text: "Sí fui peronista. De los buenos." },
  { id: 'q108', text: "El diablo está en los detalles." },
  { id: 'q109', text: "Me llevo el remordimiento." },
  { id: 'q110', text: "Avisale al colectivero del 60 que era él." },
  { id: 'q111', text: "Soy más argentino muerto que vivo." },
  { id: 'q112', text: "Quería ser cantante." },
  { id: 'q113', text: "Tengo una hija que no conoce a su padre." },
  { id: 'q114', text: "Su padre soy yo." },
  { id: 'q115', text: "Casi gano el Loto el 17 de septiembre." },
  { id: 'q116', text: "Le pegué al portero porque sí." },
  { id: 'q117', text: "Una sola vida tenía. Mal usada." },
  { id: 'q118', text: "Era todo mentira lo del cáncer." },
  { id: 'q119', text: "Era todo verdad lo del cáncer." },
  { id: 'q120', text: "Robé en el supermercado chino." },
  { id: 'q121', text: "Maté al gato del vecino. Lo siento, vecino." },
  { id: 'q122', text: "Avisen a Dios que estoy yendo." },
  { id: 'q123', text: "Avisen al diablo que ya estoy." },
  { id: 'q124', text: "Estuve drogado los últimos 12 años." },
  { id: 'q125', text: "Mi obra cumbre fue robar un colectivo." },
  { id: 'q126', text: "Me arrepiento de no haberle pegado a más curas." },
  { id: 'q127', text: "Me arrepiento de haberle pegado a un cura." },
  { id: 'q128', text: "Era todo amor." },
  { id: 'q129', text: "Era todo odio." },
  { id: 'q130', text: "Mi mejor amigo me cagó. Pero lo perdono." },
  { id: 'q131', text: "Mi mejor amigo me cagó. Que se pudra." },
  { id: 'q132', text: "Volvería a hacer todo lo malo." },
  { id: 'q133', text: "Volvería a hacer todo lo bueno (3 cosas)." },
  { id: 'q134', text: "Avísenle al cartonero que era él." },
  { id: 'q135', text: "Me hice cagar de risa al final, eh." },
  { id: 'q136', text: "Lo bueno: ya no hay impuestos." },
  { id: 'q137', text: "Voy a votar igual desde la tumba." },
  { id: 'q138', text: "El cura tenía razón. Fui un pecador." },
  { id: 'q139', text: "El cura era pedófilo. Voy en paz." },
  { id: 'q140', text: "Era yo. Era yo todo el tiempo." },
  { id: 'q141', text: "Que me toquen una de Riquelme en el velorio." },
  { id: 'q142', text: "Llamen a mi exmujer y díganle que la perdono." },
  { id: 'q143', text: "Llamen a mi exmujer y díganle que la maldigo." },
  { id: 'q144', text: "Avisen al carnicero del 50 que su carne es horrible." },
  { id: 'q145', text: "Me voy con la conciencia liviana porque nunca la usé." },
  { id: 'q146', text: "Hijos de puta." },
  { id: 'q147', text: "Era mi destino desde los 12." },
  { id: 'q148', text: "Cuidado con la pizza del miércoles." },
  { id: 'q149', text: "Adiós, mundo cruel y cumbianchero." },
  { id: 'q150', text: "Se cierra la persiana. Apagá la luz." }
];

const Perlas = (() => {

  function pickQuote() {
    const q = QUOTES[Math.floor(Math.random() * QUOTES.length)];
    Profile.unlockQuote(q.id);
    return q;
  }

  function detectPerla(char, cause) {
    // Detecta combos memorables y los agrega a perlas
    const candidates = [];

    if (char.daysAlive < 2 && char.choicesMade <= 1) {
      candidates.push({
        title: 'Récord de mediocridad',
        text: `${char.name} murió en su primera decisión. ${char.choicesMade} elección. ${char.daysAlive} día.`,
        char: snapshotChar(char)
      });
    }
    if (char.daysAlive >= 30) {
      candidates.push({
        title: 'Sobreviviente legendario',
        text: `${char.name} aguantó ${char.daysAlive} días con ${char.traumas.length} traumas. Insólito.`,
        char: snapshotChar(char)
      });
    }
    if (char.traumas.length >= 10) {
      candidates.push({
        title: 'El despedazado',
        text: `${char.name} acumuló ${char.traumas.length} traumas antes de morir. Más cicatrices que cuerpo.`,
        char: snapshotChar(char)
      });
    }
    if (char.stats.money >= 5000) {
      candidates.push({
        title: 'Rico y muerto',
        text: `${char.name} murió con $${char.stats.money} en el bolsillo. Sin disfrutarlos.`,
        char: snapshotChar(char)
      });
    }
    if (char.stats.money <= -1500) {
      candidates.push({
        title: 'Pobre hasta el infierno',
        text: `${char.name} murió debiendo $${Math.abs(char.stats.money)}. Heredó la deuda al limbo.`,
        char: snapshotChar(char)
      });
    }
    if (cause === 'suicide' && char.stats.sanity === 0 && char.daysAlive < 5) {
      candidates.push({
        title: 'Quebrado al toque',
        text: `${char.name} se rindió en ${char.daysAlive} días. La cordura no le dio ni para terminar la semana.`,
        char: snapshotChar(char)
      });
    }
    if (char.storyContext.pendingFlags.length >= 4) {
      candidates.push({
        title: 'Combo de cáncer',
        text: `${char.name} murió con 4 flags activas: ${char.storyContext.pendingFlags.join(', ')}. Récord absoluto de quilombo.`,
        char: snapshotChar(char)
      });
    }
    if ((char._counts?.violencia || 0) >= 6) {
      candidates.push({
        title: 'Psicópata premiado',
        text: `${char.name} eligió violencia ${char._counts.violencia} veces. ${char.profession} y orgulloso.`,
        char: snapshotChar(char)
      });
    }
    if ((char._counts?.violencia || 0) === 0 && char.daysAlive >= 8) {
      candidates.push({
        title: 'Pacifista milagroso',
        text: `${char.name} sobrevivió ${char.daysAlive} días sin atacar a nadie. Milagro o cobardía pura.`,
        char: snapshotChar(char)
      });
    }

    // Agregar al perfil
    candidates.forEach(c => {
      Profile.addPerla({
        id: 'p_' + Date.now() + Math.random().toString(36).slice(2, 6),
        ...c
      });
    });

    return candidates;
  }

  function snapshotChar(char) {
    return {
      name: char.name,
      age: char.age,
      profession: char.profession,
      daysAlive: char.daysAlive,
      traumas: char.traumas.map(t => ({ type: t.type, label: t.label, side: t.side, severity: t.severity, x: t.x, y: t.y })),
      avatarSeed: char.avatarSeed,
      finalStats: { ...char.stats }
    };
  }

  function getAllQuotes() { return QUOTES; }

  return { pickQuote, detectPerla, getAllQuotes, snapshotChar };
})();
