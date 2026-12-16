/**
 * ============================================================================
 * CORE/CLASS-TOOLS.JS — Pilotage Enseignant (Cap, Parcours PAP/ULIS, Fiches DS),
 * Trophées du Capitaine & Mode Régate Express (2 min)
 * ============================================================================
 */
window.TROPHIES_CATALOG = [
  { id: 'first_star',       icon: '⚓', name: 'Premier Accostage',    desc: 'Valider ton tout premier ponton.' },
  { id: 'fast_sailor',      icon: '⚡', name: 'Éclair des Mers',       desc: 'Obtenir 3 Badges Éclair sur le Ponton 1.' },
  { id: 'zero_hint_voyage', icon: '🧭', name: 'Navigateur Autonome',  desc: 'Réussir un Ponton 4 (Voyage) avec 15/15 ★.' },
  { id: 'pirate_hunter',    icon: '🏴‍☠️', name: 'Chasseur de Trésors', desc: 'Résoudre 3 Énigmes du Pirate.' },
  { id: 'geo_master',       icon: '📐', name: 'Maître Géomètre',      desc: 'Valider toutes les îles de géométrie (2, 4, 5, 8, 10).' },
  { id: 'num_master',       icon: '🧮', name: 'Calculateur d’Élite',  desc: 'Valider les îles numériques (1, 3, 6, 7, 9).' },
  { id: 'regate_ace',       icon: '⛵', name: 'As de la Régate',      desc: 'Obtenir au moins 8/10 en Régate Express.' },
  { id: 'remediation_hero', icon: '🎯', name: 'Cap Consolidé',        desc: 'Terminer un Entraînement ciblé sur tes erreurs.' }
];

window.ClassTools = {
  getClassSettings() {
    let settings = {
      weeklyCap: null,
      customOpenIslands: {},
      adaptedStudents: {}
    };
    // 1. Priorité aux réglages synchronisés depuis le profil Prof dans roster
    if (window.App && Array.isArray(App.roster)) {
      const profRow = App.roster.find(r => r.prenom && r.prenom.trim().toLowerCase() === 'prof');
      if (profRow && profRow.dataJson) {
        try {
          const parsed = JSON.parse(profRow.dataJson);
          if (parsed.classSettings) {
            settings = Object.assign(settings, parsed.classSettings);
          }
        } catch (e) {}
      }
    }
    // 2. Fallback / surcharge locale si on est sur le poste du prof
    try {
      const localRaw = localStorage.getItem('archipel_class_settings');
      if (localRaw) {
        const localObj = JSON.parse(localRaw);
        settings = Object.assign(settings, localObj);
      }
    } catch (e) {}
    return settings;
  },

  saveClassSettings(newSettings) {
    try {
      localStorage.setItem('archipel_class_settings', JSON.stringify(newSettings));
    } catch (e) {}
    if (window.App && App.currentUser && App.isProfUser && App.isProfUser()) {
      App.currentUser.classSettings = newSettings;
      App.saveUserLocal();
      App.enqueueSync();
    }
  },

  isStudentAdapted(prenom) {
    if (!prenom) return false;
    const cs = this.getClassSettings();
    return Boolean(cs.adaptedStudents && cs.adaptedStudents[prenom]);
  },

  evaluateTrophies(userObj) {
    if (!userObj) return [];
    const unlocked = new Set(Array.isArray(userObj.trophies) ? userObj.trophies : []);
    const stats = App.computeStatsForProfile(userObj);

    if (stats.totalStars >= 1) unlocked.add('first_star');
    if (stats.fastCount >= 3) unlocked.add('fast_sailor');

    let pirateCount = 0;
    let maxVoyageAutonomy = false;
    for (let i = 1; i <= 19; i++) {
      const stg = userObj.islands?.[i]?.stages || {};
      if ((stg[4]?.bestAutonomy || 0) >= 15) maxVoyageAutonomy = true;
      if (Number(userObj.pirate?.['p' + i] || stg[5]?.doublons || 0) > 0) pirateCount++;
    }
    if (maxVoyageAutonomy) unlocked.add('zero_hint_voyage');
    if (pirateCount >= 3) unlocked.add('pirate_hunter');

    const geoDone = [2, 4, 5, 8, 10].every(id => App.getIslandProgressForUser(userObj, id) === 4);
    const numDone = [1, 3, 6, 7, 9].every(id => App.getIslandProgressForUser(userObj, id) === 4);
    if (geoDone) unlocked.add('geo_master');
    if (numDone) unlocked.add('num_master');

    if ((userObj.regateRecord?.bestScore || 0) >= 8) unlocked.add('regate_ace');
    if ((userObj.remediationCount || 0) >= 1) unlocked.add('remediation_hero');

    const prevCount = (userObj.trophies || []).length;
    userObj.trophies = Array.from(unlocked);
    const newlyUnlocked = [];
    if (userObj.trophies.length > prevCount) {
      window.TROPHIES_CATALOG.forEach(t => {
        if (unlocked.has(t.id) && !(userObj._announcedTrophies || []).includes(t.id)) {
          newlyUnlocked.push(t);
        }
      });
      userObj._announcedTrophies = userObj.trophies.slice();
    }
    return newlyUnlocked;
  },

  // Générateur de Fiche Papier / Évaluation imprimable (avec corrigé page 2)
  generatePrintableWorksheet(islandIds, count = 8, title = "Fiche d'entraînement — L'Archipel des Savoirs") {
    const selectedIds = (islandIds && islandIds.length) ? islandIds : [1, 3, 6];
    const pool = [];
    selectedIds.forEach(id => {
      const mod = window.ISLANDS_DATA[id];
      if (!mod) return;
      const gens = [
        ...(mod.generateStage1 ? mod.generateStage1() : []),
        ...(mod.generateStage2 ? mod.generateStage2() : [])
      ];
      gens.forEach(fn => {
        if (typeof fn === 'function') {
          try {
            const q = fn();
            // On évite les questions purement "cliquer sur SVG interactif" sur papier
            if (q && q.inputType !== 'interactive') {
              q._islandId = id;
              pool.push(q);
            }
          } catch (e) {}
        }
      });
    });

    if (!pool.length) {
      if (window.App) App.showToast('Aucune question imprimable trouvée pour cette sélection.');
      return;
    }

    const picked = MathFmt.shuffle(pool).slice(0, count);
    const exosHtml = picked.map((q, idx) => {
      let choicesHtml = '';
      if ((q.inputType === 'choice' || q.inputType === 'symbol') && Array.isArray(q.choices)) {
        choicesHtml = `<div class="ws-choices">${q.choices.map(c => `<span class="ws-box">☐ ${c.label ?? c}</span>`).join('')}</div>`;
      } else {
        choicesHtml = `<div class="ws-answer-line">Réponse : ........................................................................</div>`;
      }
      return `
        <div class="ws-item">
          <div class="ws-item-head">Exercice ${idx + 1} <span class="ws-tag">Île ${q._islandId} · ${q.skillLabel || ''}</span></div>
          <div class="ws-prompt">${q.prompt}</div>
          ${q.svgHtml ? `<div class="ws-svg">${q.svgHtml}</div>` : ''}
          ${choicesHtml}
        </div>
      `;
    }).join('');

    const corrHtml = picked.map((q, idx) => {
      const ans = q.displayAnswer || (Array.isArray(q.answer) ? q.answer[0] : q.answer);
      return `
        <div class="ws-corr-item">
          <strong>Exercice ${idx + 1} :</strong> <span class="ws-corr-ans">${ans}</span>
          <div class="ws-corr-exp">${q.explanation || ''}</div>
        </div>
      `;
    }).join('');

    const win = window.open('', '_blank');
    if (!win) {
      if (window.App) App.showToast('Autorise les pop-ups pour ouvrir la fiche imprimable.');
      return;
    }

    win.document.write(`<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <title>${title}</title>
  <style>
    body { font-family: 'Segoe UI', Arial, sans-serif; color: #132A3E; margin: 24px; line-height: 1.5; }
    .ws-header { border: 2px solid #0E7490; border-radius: 10px; padding: 12px 16px; margin-bottom: 18px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; }
    .ws-header h1 { margin: 0; font-size: 1.25rem; color: #0E7490; }
    .ws-meta { font-size: 0.92rem; }
    .ws-item { border: 1px solid #CBD5E1; border-radius: 8px; padding: 12px 14px; margin-bottom: 12px; page-break-inside: avoid; }
    .ws-item-head { font-weight: 800; font-size: 0.95rem; margin-bottom: 6px; color: #0E7490; }
    .ws-tag { font-weight: 600; font-size: 0.78rem; color: #64748B; margin-left: 8px; }
    .ws-svg { margin: 8px 0; max-width: 340px; }
    .ws-choices { display: flex; flex-wrap: wrap; gap: 14px; margin-top: 8px; font-weight: 600; }
    .ws-answer-line { margin-top: 12px; font-size: 0.9rem; color: #475569; }
    .ws-corr-page { page-break-before: always; margin-top: 24px; }
    .ws-corr-item { border-bottom: 1px dashed #CBD5E1; padding: 8px 0; }
    .ws-corr-ans { color: #15803D; font-weight: 800; }
    .ws-corr-exp { font-size: 0.88rem; color: #334155; margin-top: 3px; }
    .print-btn { background: #0E7490; color: #FFF; border: none; padding: 10px 18px; border-radius: 8px; font-weight: 700; cursor: pointer; margin-bottom: 16px; }
    @media print { .print-btn { display: none; } body { margin: 12mm; } }
  </style>
</head>
<body>
  <button class="print-btn" onclick="window.print()">🖨️ Imprimer ou Enregistrer en PDF</button>
  <div class="ws-header">
    <div>
      <h1>${title}</h1>
      <div style="font-size:0.86rem; color:#475569;">6ème — Îles : ${selectedIds.join(', ')}</div>
    </div>
    <div class="ws-meta">
      <strong>Nom &amp; Prénom :</strong> ...........................................<br>
      <strong>Classe :</strong> 6e ...... &nbsp;&nbsp; <strong>Date :</strong> ....../....../......
    </div>
  </div>
  ${exosHtml}
  <div class="ws-corr-page">
    <h2 style="color:#0E7490; border-bottom:2px solid #0E7490; padding-bottom:6px;">Corrigé Enseignant — ${title}</h2>
    ${corrHtml}
  </div>
</body>
</html>`);
    win.document.close();
  }
};
