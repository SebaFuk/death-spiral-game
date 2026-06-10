/* === RISK PREVIEW + SYNERGIES ===
 * Calcula y muestra preview de outcome esperado.
 * Detecta sinergias defectos/skills. */

const Preview = (() => {

  // Rangos esperados por impact (mismo que consequence engine)
  const IMPACT_RANGES = {
    violencia: { hp: [-40, -15], sanity: [-15, -5], money: [-100, 300], traumaChance: 0.5, deathRisk: 0.2 },
    cobarde: { hp: [-10, 0], sanity: [-25, -10], money: [-300, 50], traumaChance: 0, deathRisk: 0.05 },
    social: { hp: [-8, 0], sanity: [-15, -5], money: [-500, 200], traumaChance: 0, deathRisk: 0 },
    traicion: { hp: [0, 0], sanity: [-30, -15], money: [100, 600], traumaChance: 0.25, deathRisk: 0.02 },
    estupido: { hp: [-50, 10], sanity: [-40, 0], money: [-200, 1500], traumaChance: 0.4, deathRisk: 0.15 }
  };

  function computePreview(char, option) {
    const r = IMPACT_RANGES[option.impact] || IMPACT_RANGES.estupido;
    const luck = char.stats.luck || 10;
    const synergy = SynergyEngine.checkForOption(char, option);

    let hpAvg = (r.hp[0] + r.hp[1]) / 2;
    let sanityAvg = (r.sanity[0] + r.sanity[1]) / 2;
    let moneyAvg = (r.money[0] + r.money[1]) / 2;
    let trauma = r.traumaChance;
    let death = r.deathRisk;

    // Lucky bonus
    if (luck > 15) { hpAvg *= 0.7; trauma *= 0.7; death *= 0.5; }
    if (luck < 5) { hpAvg *= 1.3; trauma *= 1.3; death *= 1.5; }

    // Sinergia bonus
    if (synergy) {
      hpAvg *= 0.6;
      moneyAvg *= 1.4;
      trauma *= 0.5;
    }

    return {
      hp: Math.round(hpAvg),
      sanity: Math.round(sanityAvg),
      money: Math.round(moneyAvg),
      traumaPct: Math.round(trauma * 100),
      deathPct: Math.round(death * 100),
      synergy
    };
  }

  function formatPreview(preview) {
    const parts = [];
    if (preview.hp) parts.push(`❤ ~${preview.hp > 0 ? '+' : ''}${preview.hp}`);
    if (preview.sanity) parts.push(`🧠 ~${preview.sanity > 0 ? '+' : ''}${preview.sanity}`);
    if (preview.money) parts.push(`💰 ~${preview.money > 0 ? '+' : ''}$${Math.abs(preview.money)}`);
    if (preview.traumaPct > 5) parts.push(`🩸 ${preview.traumaPct}% trauma`);
    if (preview.deathPct > 5) parts.push(`☠ ${preview.deathPct}% muerte`);
    return parts.join(' · ');
  }

  function getRiskLevel(preview) {
    if (preview.deathPct >= 15 || preview.hp <= -30) return 'high';
    if (preview.deathPct >= 5 || preview.hp <= -15) return 'medium';
    return 'low';
  }

  return { computePreview, formatPreview, getRiskLevel };
})();

/* === SYNERGY ENGINE ===
 * Detecta combos de defectos + skills que dan bonus. */

const SYNERGIES = [

  {
    id: 'syn_tartamudo_dientes',
    name: '⚡ El Inentendible',
    requires: { defects: ['Tartamudo severo', 'Sin dientes (todos)'] },
    affects: ['cobarde'],
    bonus: '+30% éxito al chamuyar/escapar'
  },
  {
    id: 'syn_psicopata',
    name: '⚡ Psicópata funcional',
    requires: { mental: ['Sociópata funcional (sin empatía)'] },
    affects: ['violencia', 'traicion'],
    bonus: 'Cordura no cae al traicionar/matar'
  },
  {
    id: 'syn_carnicero',
    name: '⚡ Manos asesinas',
    requires: { skills: ['Sabe estrangular pollos con un solo dedo'] },
    affects: ['violencia'],
    bonus: '+40% daño en combate'
  },
  {
    id: 'syn_chamuyo_pro',
    name: '⚡ Chamuyo Premium',
    requires: { skills: ['Convence a abuelas de firmar testamentos', 'Sabe vender humo a contadores'] },
    affects: ['social', 'traicion'],
    bonus: 'Doble guita en negocios'
  },
  {
    id: 'syn_invisible',
    name: '⚡ Pasa desapercibido',
    requires: { defects: ['Enano (1.20m)'], skills: ['Sabe robar a ciegos sin que se enteren'] },
    affects: ['traicion'],
    bonus: '+50% éxito en robos'
  },
  {
    id: 'syn_dios',
    name: '⚡ Iluminado',
    requires: { mental: ['Cree ser Jesucristo redivivo'] },
    affects: ['cobarde', 'estupido'],
    bonus: 'Reduce daño a la mitad (creés que sos invencible)'
  },
  {
    id: 'syn_adicto_dealer',
    name: '⚡ Conoce el mercado',
    requires: { skills: ['Identifica drogas con la lengua (peligrosamente)'] },
    affects: ['social'],
    bonus: 'Mejor precio en transacciones turbias'
  },
  {
    id: 'syn_demente',
    name: '⚡ Demencia conveniente',
    requires: { mental: ['Demencia senil precoz a los 40'] },
    affects: ['cobarde'],
    bonus: 'Olvidás los traumas (no acumulan cordura negativa)'
  },
  {
    id: 'syn_ciego_olfato',
    name: '⚡ Sin ver pero olfateo',
    requires: { defects: ['Ciego del ojo derecho'], skills: ['Excelente para olfatear billeteras en bondi'] },
    affects: ['traicion'],
    bonus: 'Robos a ciegas exitosos'
  },
  {
    id: 'syn_pirómano_pro',
    name: '⚡ Maestro de las llamas',
    requires: { mental: ['Pirómano (incendia colchones por placer)'], skills: ['Empieza incendios accidentales adrede'] },
    affects: ['violencia', 'estupido'],
    bonus: 'Eliminás múltiples enemigos con fuego'
  }
];

const SynergyEngine = (() => {

  function getActiveSynergies(char) {
    return SYNERGIES.filter(s => matchesRequires(char, s.requires));
  }

  function matchesRequires(char, req) {
    if (req.defects) {
      for (const d of req.defects) {
        if (!char.physicalDefects.includes(d)) return false;
      }
    }
    if (req.mental) {
      for (const m of req.mental) {
        if (!char.mentalDefects.includes(m)) return false;
      }
    }
    if (req.skills) {
      for (const sk of req.skills) {
        if (!char.skills.includes(sk)) return false;
      }
    }
    return true;
  }

  function checkForOption(char, option) {
    const active = getActiveSynergies(char);
    return active.find(s => s.affects.includes(option.impact));
  }

  function renderSynergiesPanel(char) {
    const active = getActiveSynergies(char);
    if (active.length === 0) return '';
    return `
      <div class="synergies-box">
        <div class="syn-label">⚡ Sinergias activas:</div>
        <ul>
          ${active.map(s => `<li><b>${s.name}</b><br><span class="syn-bonus">${s.bonus}</span></li>`).join('')}
        </ul>
      </div>
    `;
  }

  return { getActiveSynergies, checkForOption, renderSynergiesPanel };
})();
