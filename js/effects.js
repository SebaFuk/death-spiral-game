/* === DEFECT EFFECTS ===
 * Cada defecto/habilidad transforma texto + modifica gameplay.
 * Aplicar via Effects.transformText(text, char) y Effects.applyAllToStats(char). */

/* === TEXT TRANSFORMERS === */

function stutter(text) {
  // T-t-tartamudez sobre primera letra de palabras con cap o consonante inicial
  return text.replace(/\b([A-ZÁÉÍÓÚÑa-záéíóúñ])([a-záéíóúñ]{2,})/g, (match, first, rest) => {
    if (Math.random() < 0.55 && /[bcdfghjklmnpqrstvwxyz]/i.test(first)) {
      return `${first.toLowerCase()}-${first.toLowerCase()}-${first}${rest}`;
    }
    return match;
  });
}

function downMisspell(text) {
  // Faltas ortografía + omitir letras random
  let r = text
    .replace(/qu/gi, 'q')
    .replace(/ce/gi, 'se')
    .replace(/ci/gi, 'si')
    .replace(/v/gi, 'b')
    .replace(/h/gi, '')
    .replace(/ll/gi, 'y')
    .replace(/ñ/gi, 'ni');
  // omitir tildes
  r = r.normalize('NFD').replace(/[̀-ͯ]/g, '');
  // dejar algunas dobles consonantes
  r = r.replace(/(\b\w)/g, (m) => Math.random() < 0.15 ? m + m : m);
  return r;
}

function noTeeth(text) {
  // Sin dientes: sustituir S→J, no puede pronunciar D bien
  return text
    .replace(/s/g, 'j').replace(/S/g, 'J')
    .replace(/d/g, 'l').replace(/D/g, 'L')
    .replace(/z/g, 'j').replace(/Z/g, 'J');
}

function forkedTongueText(text) {
  // Lengua bífida: doble S y siseo
  return text.replace(/s/g, 'ss').replace(/S/g, 'Ss');
}

function touretteInject(text) {
  // Insertar insultos random
  const insults = ['HIJO DE PUTA', 'LA CONCHA', 'CARAJO', 'MIERDA', 'PELOTUDO', 'NAZI'];
  const words = text.split(' ');
  if (words.length < 5) return text;
  const injections = Math.max(1, Math.floor(words.length / 12));
  for (let i = 0; i < injections; i++) {
    const idx = Math.floor(Math.random() * (words.length - 1)) + 1;
    words.splice(idx, 0, `[${pick(insults)}]`);
  }
  return words.join(' ');
}

function ticInject(text) {
  // Tic facial: caracteres extra random
  return text.replace(/\b(\w)/g, (m) => Math.random() < 0.08 ? `${m}-${m}` : m);
}

function gallinaInsert(text) {
  // Cree es gallina: insertar cocorocó
  if (Math.random() < 0.4) {
    return text + ' Cocorocóóó.';
  }
  return text;
}

function napoleonRewrite(text) {
  // Cree ser Napoleón: tercera persona militar
  if (Math.random() < 0.3) {
    return '⚔ ' + text.replace(/\bvo[s]?\b/gi, 'el Emperador').replace(/\btu\b/gi, 'su') + ' ¡A la batalla!';
  }
  return text;
}

function jesusRewrite(text) {
  // Jesucristo redivivo: agrega frases bíblicas
  if (Math.random() < 0.35) {
    const sayings = [' Amén.', ' Bendito sea.', ' En verdad os digo.', ' El Padre proveerá.'];
    return text + pick(sayings);
  }
  return text;
}

function muebleHabla(text) {
  // Habla con muebles: insertar voces de objetos
  if (Math.random() < 0.3) {
    const obj = pick(['la silla', 'la mesa', 'la heladera', 'el ropero', 'el inodoro']);
    const says = pick(['te observa', 'te susurra "no lo hagas"', 'se ríe', 'asiente', 'parece enojado']);
    return text + ` (${obj} ${says})`;
  }
  return text;
}

function paranoidInsert(text) {
  // Esquizofrénico paranoide: voces externas
  if (Math.random() < 0.4) {
    const voices = [
      '... [voz: "te están mirando"]',
      '... [voz: "no confíes"]',
      '... [voz: "ellos saben"]',
      '... [voz: "atrás tuyo"]'
    ];
    return text + ' ' + pick(voices);
  }
  return text;
}

function amnesiaReplace(text) {
  // Amnesia selectiva: nombres propios borrados
  return text.replace(/\b[A-ZÁÉÍÓÚ][a-záéíóú]{3,}\b/g, (m) => {
    if (Math.random() < 0.35) return '___';
    return m;
  });
}

function dementiaShuffle(text) {
  // Demencia: shuffle algunas palabras
  if (Math.random() < 0.3) {
    const w = text.split(' ');
    if (w.length > 3) {
      const i = Math.floor(Math.random() * (w.length - 1));
      [w[i], w[i + 1]] = [w[i + 1], w[i]];
      return w.join(' ');
    }
  }
  return text;
}

function blindEyeText(text) {
  // Ciego de un ojo: omite palabras random a la derecha
  if (Math.random() < 0.2) {
    const words = text.split(' ');
    if (words.length > 5) {
      const start = Math.floor(words.length * 0.7);
      words[start] = '...';
      return words.slice(0, start + 1).join(' ');
    }
  }
  return text;
}

function deafText(text) {
  // Sordomudo: ??? aleatorios para diálogos
  return text.replace(/"[^"]+"/g, '"???"');
}

function papelEater(text) {
  // Adicto a comer papel: caracteres faltan
  return text.replace(/(\w)/g, (m) => Math.random() < 0.06 ? '·' : m);
}

function nazSubliminal(text) {
  // Adora Hitler: sumar palabras
  if (Math.random() < 0.2) {
    return text + ' (Heil.)';
  }
  return text;
}

function suicidalAdd(text) {
  // Pensamientos suicidas: añadir pensamiento sombrío
  if (Math.random() < 0.25) {
    const dark = [
      ' (Igual ya no importa.)',
      ' (Para qué seguir.)',
      ' (Mejor termino con todo.)',
      ' (Hoy es buen día para morir.)'
    ];
    return text + pick(dark);
  }
  return text;
}

function alcoholicText(text) {
  // Alcohólico terminal: arrastra palabras
  return text.replace(/([aeiouAEIOU])/g, (m) => Math.random() < 0.08 ? m + m : m);
}

function megalomanText(text) {
  // Megalómano: exagera
  return text.replace(/\b(un|una|el|la)\b/gi, (m) => Math.random() < 0.3 ? 'el GRAN' : m);
}

function frasesHechas(text) {
  // Adicto frases hechas
  if (Math.random() < 0.3) {
    const f = pick([
      ' Como decía mi abuela.',
      ' La vida es así.',
      ' Como Dios manda.',
      ' Nada nuevo bajo el sol.',
      ' Quien mucho abarca poco aprieta.'
    ]);
    return text + f;
  }
  return text;
}

function tourettePunc(text) {
  // Síndrome Tourette agresivo (alt): puntuación rara
  return text.replace(/\./g, '!').replace(/\?/g, '!!?');
}

function bipolarColor(text) {
  // Bipolar sin medicación: alterna entre EUFORIA y DEPRESIÓN
  const mood = Math.random() < 0.5 ? 'manic' : 'depress';
  if (mood === 'manic') return '✨ ' + text.toUpperCase() + ' ✨';
  return '... ' + text.toLowerCase() + ' ...';
}

function pyromaniacText(text) {
  // Pirómano: añade referencias al fuego
  if (Math.random() < 0.3) {
    return text + ' 🔥 (algo se podría incendiar acá)';
  }
  return text;
}

function aliensText(text) {
  // Abducido por aliens
  if (Math.random() < 0.25) {
    return text + ' (los grises te observan)';
  }
  return text;
}

function gemeloInvisible(text) {
  // Gemelo invisible que critica
  if (Math.random() < 0.3) {
    const crit = pick([
      ' (tu gemelo: "qué pelotudo sos")',
      ' (tu gemelo: "no hagas eso")',
      ' (tu gemelo se ríe)',
      ' (tu gemelo: "te lo dije")'
    ]);
    return text + crit;
  }
  return text;
}

function hipocondriaco(text) {
  // Hipocondríaco
  if (Math.random() < 0.25) {
    const ill = pick([
      ' (sentís un cáncer creciendo)',
      ' (te late raro el corazón)',
      ' (te empieza a doler todo)',
      ' (tenés un tumor seguro)'
    ]);
    return text + ill;
  }
  return text;
}

function obesoSlow(text) {
  // Obeso: respiración entre palabras
  return text.replace(/, /g, ', *jadeo* ');
}

function pelvisCrack(text) {
  return text.replace(/\./g, ' (*crack*) .');
}

function paredesWhisper(text) {
  if (Math.random() < 0.4) {
    return text + ' (las paredes te susurran insultos)';
  }
  return text;
}

function sombraText(text) {
  if (Math.random() < 0.3) {
    return text + ' (tu sombra se mueve sola)';
  }
  return text;
}

/* === REGISTRY === */

const DEFECT_EFFECTS = {
  // Físicos
  "Tartamudo severo": { transformText: stutter },
  "Síndrome de Down": { transformText: downMisspell },
  "Sin dientes (todos)": { transformText: noTeeth },
  "Lengua bífida": { transformText: forkedTongueText },
  "Sordomudo de nacimiento": { transformText: deafText },
  "Ciego del ojo derecho": { transformText: blindEyeText },
  "Obeso mórbido (180kg)": { transformText: obesoSlow, statMod: { health: 25, luck: -3 } },
  "Anoréxico terminal (38kg)": { statMod: { health: -25, sanity: -10 } },
  "Cataratas avanzadas a los 30": { addClass: 'view-cataracts' },
  "Tic facial incontrolable (guiña sin parar)": { transformText: ticInject },
  "Pelvis dislocada que cruje al caminar": { transformText: pelvisCrack },
  "Albino con miopía severa": { addClass: 'view-myopia', statMod: { luck: 2 } },
  "Quemado en toda la cara": { statMod: { sanity: -15 } },
  "Cara desfigurada por ácido del bondi": { statMod: { sanity: -10 } },
  "Sin orejas (perdidas en pelea)": { transformText: deafText },
  "Halitosis intratable (huele a muerto)": { statMod: { luck: -5 } },
  "Hemofílico (sangra una semana de un corte)": { onTurnDrain: 1 },
  "Diabético sin medicación": { onTurnDrain: 0.5 },
  "Lepra avanzada (dedos cayéndose)": { statMod: { health: -10 } },
  "Sífilis terciaria con demencia": { transformText: dementiaShuffle, statMod: { sanity: -15 } },
  "Pulmón colapsado (respira por una sonda)": { statMod: { health: -15, luck: -2 } },
  "Polio de niño (camina con muleta)": { statMod: { luck: -3 } },
  "Hidrocefálico (cabeza gigante)": { statMod: { sanity: 20, luck: -5 } },
  "Gigantismo (2.30m, se golpea con marcos)": { statMod: { health: 30, luck: -3 } },
  "Enano (1.20m)": { statMod: { luck: 3, health: -10 } },
  "Joroba pronunciada (Quasimodo style)": { statMod: { sanity: -5 } },
  "Pene microscópico (3cm en erección)": { statMod: { sanity: -10 } },
  "Eyaculación precoz crónica (2 segundos)": { statMod: { sanity: -5 } },
  "Olor corporal nauseabundo permanente": { statMod: { luck: -3 } },
  "Acné quístico facial supurante": { statMod: { luck: -2, sanity: -5 } },
  "Verrugas gigantes en la cara": { statMod: { luck: -3 } },
  "Sin nariz (la mordió un perro)": { statMod: { sanity: -8 } },
  "Triple amputado (solo brazo derecho)": { statMod: { health: -20 } },
  "Sin testículos (tractor agrario)": { statMod: { sanity: 10, luck: -5 } },
  "Hemorroides externas del tamaño de uvas": { statMod: { sanity: -3 } },
  "Hernia inguinal del tamaño de un melón": { statMod: { health: -5 } },
  "Cojo de la pierna derecha": { statMod: { luck: -2 } },
  "Manco del brazo dominante": { statMod: { luck: -3 } },
  "Tuerto del ojo izquierdo": { statMod: { luck: -2 } },
  "Sin piernas (silla de ruedas oxidada)": { statMod: { luck: -5, health: -10 } },
  "Calvo prematuro a los 18": { statMod: { sanity: -3 } },
  "Pies planos con sudor ácido": { statMod: { luck: -2 } },
  "Eczema descamante en todo el cuerpo": { statMod: { sanity: -5 } },
  "Conjuntivitis purulenta crónica": { addClass: 'view-blur' },
  "Próstata inflamada (orina cada 8 minutos)": { statMod: { sanity: -3 } },

  // Mentales
  "Síndrome de Tourette agresivo (insulta nazis al azar)": { transformText: touretteInject },
  "Cree ser Napoleón Bonaparte": { transformText: napoleonRewrite },
  "Cree ser Jesucristo redivivo": { transformText: jesusRewrite },
  "Le habla a los muebles esperando respuesta": { transformText: muebleHabla },
  "Esquizofrénico paranoide sin medicación": { transformText: paranoidInsert, statMod: { sanity: -20 } },
  "Amnesia selectiva (olvida nombres de sus hijos)": { transformText: amnesiaReplace },
  "Demencia senil precoz a los 40": { transformText: dementiaShuffle, statMod: { sanity: -10 } },
  "Cree que es una gallina (cacarea en estrés)": { transformText: gallinaInsert },
  "Pensamientos suicidas constantes": { transformText: suicidalAdd, statMod: { sanity: -15 } },
  "Alcohólico terminal (vodka al desayuno)": { transformText: alcoholicText },
  "Megalómano (cree haber inventado el oxígeno)": { transformText: megalomanText, statMod: { sanity: 10 } },
  "Adicto a frases hechas (no para)": { transformText: frasesHechas },
  "Bipolar sin tratamiento desde 2003": { transformText: bipolarColor, statMod: { sanity: -10 } },
  "Pirómano (incendia colchones por placer)": { transformText: pyromaniacText },
  "Pirómano religioso (incendia iglesias por orden de Dios)": { transformText: pyromaniacText },
  "Cree haber sido abducido por aliens (varias veces)": { transformText: aliensText },
  "Cree que tiene un gemelo invisible que lo critica": { transformText: gemeloInvisible },
  "Hipocondríaco (cree tener 14 cánceres)": { transformText: hipocondriaco },
  "Cree que las paredes le susurran insultos": { transformText: paredesWhisper },
  "Cree que su sombra lo planea matar": { transformText: sombraText },
  "Adora secretamente a Hitler": { transformText: nazSubliminal },
  "Adicto a comer papel (especialmente fotos)": { transformText: papelEater },
  "Cleptómano compulsivo (roba hasta velas de cumpleaños)": { statMod: { money: 200 } },
  "Sociópata funcional (sin empatía)": { statMod: { sanity: 30 } },
  "Adicto a la cocaína cortada con cal": { statMod: { sanity: -10, health: -5 } },
  "Ludópata empedernido (apostó la casa)": { statMod: { money: -500 } },
  "Adicto al pegamento Poxipol": { statMod: { sanity: -10 } },
  "Necrofílico de closet": { statMod: { sanity: -8 } },
  "Pedófilo reprimido (apenas se contiene)": { statMod: { sanity: -15 } },
  "Síndrome de Diógenes (vive entre basura)": { statMod: { money: -200, sanity: -5 } },
  "Bulímico extremo (vomita en lugares públicos)": { statMod: { health: -10 } },
  "TOC con cadáveres (tiene que tocarlos)": { statMod: { sanity: -10 } },
  "Acumulador compulsivo de uñas propias": { statMod: { sanity: -5 } },
  "Devorador de su propio pelo (tricofagia)": { statMod: { sanity: -8 } },
  "Voyeur en geriátricos": { statMod: { sanity: -5 } },
  "Coprofílico activo": { statMod: { sanity: -12 } },
  "Trastorno antisocial (no se baña hace 6 años)": { statMod: { luck: -5 } },
  "Fobia social paralizante": { statMod: { sanity: -10, luck: -3 } },
  "Misógino patológico (odia a la madre muerta)": { statMod: { sanity: -5 } },
  "Pánico patológico a las mujeres": { statMod: { luck: -3 } },
  "Pánico irracional a las palomas": { statMod: { sanity: -3 } },
  "Fobia patológica a los niños": { statMod: { sanity: -3 } },
  "Cree que su madre lo persigue (ella murió en 1987)": { statMod: { sanity: -15 } },
  "Cree que los judíos lo persiguen por inventos": { statMod: { sanity: -10 } },
  "Pánico a los lunes (paralizante)": { statMod: { sanity: -3 } },
  "Adicto a la pornografía con animales": { statMod: { sanity: -10 } },
  "Fobia a los espejos (rompe todos los que ve)": { addClass: 'view-mirror-broken' },
  "TOC con números pares (todo de 3 en 3)": { statMod: { sanity: -3 } },
  "Coleccionista de partidas de nacimiento ajenas": { statMod: { sanity: -3 } },
  "Fetichista de zapatos de monja": { statMod: { sanity: -3 } },
  "Cree haber matado a alguien en sueños (no recuerda quién)": { statMod: { sanity: -8 } },
  "Cree que su mascota le da órdenes (no tiene mascota)": { statMod: { sanity: -8 } },
  "Cree que el Papa lo persigue por WhatsApp": { statMod: { sanity: -8 } },
  "Cree ser víctima de la dictadura (nació en 1995)": { statMod: { sanity: -5 } },
  "Maníaco religioso (habla con santos imaginarios)": { transformText: jesusRewrite },
  "Fanático de cultos satánicos online": { statMod: { sanity: -10 } },
  "Cree que su esposa lo envenena (es soltero)": { statMod: { sanity: -8 } },
  "Cree que es invisible (no lo es)": { statMod: { sanity: -8 } }
};

/* === ENGINE === */

const Effects = (() => {

  function transformText(text, char) {
    if (!char) return text;
    let result = text;
    const allDefects = [...(char.physicalDefects || []), ...(char.mentalDefects || [])];
    allDefects.forEach(d => {
      const eff = DEFECT_EFFECTS[d];
      if (eff && eff.transformText) {
        try { result = eff.transformText(result); } catch (e) {}
      }
    });
    return result;
  }

  function applyAllToStats(char) {
    const allDefects = [...(char.physicalDefects || []), ...(char.mentalDefects || [])];
    allDefects.forEach(d => {
      const eff = DEFECT_EFFECTS[d];
      if (eff && eff.statMod) {
        Object.entries(eff.statMod).forEach(([stat, mod]) => {
          char.stats[stat] = (char.stats[stat] || 0) + mod;
        });
      }
    });
    // Clamp stats
    char.stats.health = Math.max(20, Math.min(200, char.stats.health));
    char.stats.sanity = Math.max(20, Math.min(200, char.stats.sanity));
    char.stats.luck = Math.max(1, Math.min(25, char.stats.luck));
  }

  function getViewClasses(char) {
    const classes = [];
    const allDefects = [...(char.physicalDefects || []), ...(char.mentalDefects || [])];
    allDefects.forEach(d => {
      const eff = DEFECT_EFFECTS[d];
      if (eff && eff.addClass) classes.push(eff.addClass);
    });
    return classes;
  }

  function applyOnTurnDrain(char) {
    const allDefects = [...(char.physicalDefects || []), ...(char.mentalDefects || [])];
    let totalDrain = 0;
    allDefects.forEach(d => {
      const eff = DEFECT_EFFECTS[d];
      if (eff && eff.onTurnDrain) totalDrain += eff.onTurnDrain;
    });
    if (totalDrain > 0) {
      char.stats.health = Math.max(0, char.stats.health - totalDrain);
    }
    return totalDrain;
  }

  function describeImpact(char) {
    // Lista de efectos activos para debug/UI
    const allDefects = [...(char.physicalDefects || []), ...(char.mentalDefects || [])];
    const active = [];
    allDefects.forEach(d => {
      const eff = DEFECT_EFFECTS[d];
      if (!eff) return;
      const tags = [];
      if (eff.transformText) tags.push('texto');
      if (eff.statMod) tags.push('stats');
      if (eff.onTurnDrain) tags.push('-' + eff.onTurnDrain + 'hp/turno');
      if (eff.addClass) tags.push('visual');
      if (tags.length > 0) active.push({ defect: d, tags });
    });
    return active;
  }

  return {
    transformText,
    applyAllToStats,
    getViewClasses,
    applyOnTurnDrain,
    describeImpact
  };
})();
