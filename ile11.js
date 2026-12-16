/**
 * ============================================================================
 * ÎLE 11 — PROPORTIONNALITÉ ET ÉCHELLES
 * Programme 6ème (Cycle 3, 2025-2026) — Cours Yvan Monka (Maths & Tiques) &
 * Cahier Sésamath 6e. Standard V3 : Pioche stratifiée, Fiche Méthode,
 * Coups de pouce progressifs (2 niveaux), Ponton 4 (Choisir / Écrire / Réaliser)
 * et Énigme du Pirate en 2 actes (Atoll -> Cadenas 4 chiffres).
 * ============================================================================
 */
window.ISLANDS_DATA[11] = {
  voyageTitle: "L'Avitaillement du Galion et la Carte à l'Échelle",
  pirateTitle: "L'Échelle du Cartographe : Acte I, localise le récif à la bonne distance réelle sur la carte (3 coups de pelle) ; Acte II, décode le cadenas à 4 chiffres (3 essais).",

  methodSheet: `
    <div style="line-height:1.7;">
      <h4 style="color:#0E7490; margin:0 0 8px;">1. Reconnaître une situation de proportionnalité</h4>
      <p style="margin:0 0 10px;">Deux grandeurs sont <strong>proportionnelles</strong> lorsque l'on obtient les valeurs de l'une en multipliant (ou en divisant) toujours par le <strong>même nombre non nul</strong>, appelé <strong>coefficient de proportionnalité</strong>.<br>
      <em>Exemple :</em> Si 1 kg d'oranges coûte 2,50 €, alors 4 kg coûtent <span class="math-inline">4 × 2,50 = 10 €</span> (proportionnel). En revanche, l'âge et la taille d'une personne ne sont <strong>pas</strong> proportionnels.</p>

      <h4 style="color:#0E7490; margin:14px 0 8px;">2. Trois méthodes pour calculer une quatrième proportionnelle</h4>
      <ul style="margin:0 0 10px; padding-left:20px;">
        <li><strong>Passage par l'unité (retour à 1) :</strong> si 4 cordages coûtent 28 €, alors 1 cordage coûte <span class="math-inline">28 ÷ 4 = 7 €</span>, donc 7 cordages coûtent <span class="math-inline">7 × 7 = 49 €</span>.</li>
        <li><strong>Linéarité multiplicative :</strong> si 3 caisses pèsent 15 kg, alors 6 caisses (le double) pèsent <span class="math-inline">15 × 2 = 30 kg</span>.</li>
        <li><strong>Linéarité additive :</strong> pour 5 caisses, on peut additionner la masse de 2 caisses et de 3 caisses.</li>
      </ul>

      <h4 style="color:#0E7490; margin:14px 0 8px;">3. Échelle d'un plan ou d'une carte</h4>
      <p style="margin:0;">Une échelle de type <span class="math-inline">1 / 50 000</span> signifie que <strong>1 cm sur la carte</strong> représente <strong>50 000 cm en réalité</strong> (soit <span class="math-inline">500 m</span> ou <span class="math-inline">0,5 km</span>).<br>
      • Distance réelle = Distance sur le plan × dénominateur de l'échelle (puis conversion en m ou km).<br>
      • Distance sur le plan = Distance réelle (convertie en cm) ÷ dénominateur de l'échelle.</p>
    </div>
  `,

  _buildPropTableSvg(h1, h2, cols) {
    const colW = 104, firstW = 160, h = 92;
    const w = firstW + cols.length * colW + 16;
    let svg = `<svg viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${w}px;" xmlns="http://www.w3.org/2000/svg">`;
    svg += `<rect x="8" y="8" width="${firstW}" height="38" fill="#0E7490" stroke="#132A3E" stroke-width="1.5"/>`;
    svg += `<text x="${8 + firstW / 2}" y="32" text-anchor="middle" font-family="Lexend, sans-serif" font-size="13" font-weight="800" fill="#FFFFFF">${h1}</text>`;
    svg += `<rect x="8" y="46" width="${firstW}" height="38" fill="#0369A1" stroke="#132A3E" stroke-width="1.5"/>`;
    svg += `<text x="${8 + firstW / 2}" y="70" text-anchor="middle" font-family="Lexend, sans-serif" font-size="13" font-weight="800" fill="#FFFFFF">${h2}</text>`;
    cols.forEach((c, idx) => {
      const x = 8 + firstW + idx * colW;
      svg += `<rect x="${x}" y="8" width="${colW}" height="38" fill="#FFFDF8" stroke="#132A3E" stroke-width="1.5"/>`;
      svg += `<text x="${x + colW / 2}" y="32" text-anchor="middle" font-family="Lexend, sans-serif" font-size="15" font-weight="800" fill="${c[0] === '?' ? '#DC2626' : '#132A3E'}">${c[0]}</text>`;
      svg += `<rect x="${x}" y="46" width="${colW}" height="38" fill="${c[1] === '?' ? '#FEF3C7' : '#FFFFFF'}" stroke="#132A3E" stroke-width="1.5"/>`;
      svg += `<text x="${x + colW / 2}" y="70" text-anchor="middle" font-family="Lexend, sans-serif" font-size="15" font-weight="800" fill="${c[1] === '?' ? '#DC2626' : '#132A3E'}">${c[1]}</text>`;
    });
    svg += `</svg>`;
    return svg;
  },

  _gen: {
    reconnaissanceSituation() {
      const bank = [
        { txt: "Le prix à payer pour des kilogrammes de mangues vendus à 3,20 € le kg.", isProp: true, why: "On multiplie toujours la masse par le même prix unitaire (3,20 €)." },
        { txt: "L'âge d'un jeune marin (en années) et sa taille (en cm).", isProp: false, why: "On ne grandit pas deux fois plus quand on a deux fois l'âge : ce n'est pas proportionnel." },
        { txt: "La distance parcourue par un navire qui avance à vitesse constante et la durée du trajet.", isProp: true, why: "À vitesse constante, en 2 fois plus de temps on parcourt 2 fois plus de distance." },
        { txt: "Un forfait de port à 15 € fixes plus 4 € par nuit d'amarrage.", isProp: false, why: "À cause des 15 € fixes, 2 nuits (23 €) ne coûtent pas le double d'1 nuit (19 €)." },
        { txt: "La masse de farine et le nombre de pains identiques préparés selon la même recette.", isProp: true, why: "Chaque pain demande exactement la même masse de farine." },
        { txt: "La longueur du côté d'un carré et son aire.", isProp: false, why: "Si le côté double (×2), l'aire est multipliée par 4 (et non par 2)." }
      ];
      const item = MathFmt.pick(bank);
      return {
        id: `I11_REC_${item.txt.slice(0, 14)}`,
        skillId: 'I11_P1_RECON',
        skillLabel: 'Reconnaître une situation de proportionnalité',
        inputType: 'choice',
        prompt: `Cette situation est-elle une <strong>situation de proportionnalité</strong> ?<br>« ${item.txt} »`,
        choices: [
          { label: 'Oui, c’est proportionnel', value: 'OUI' },
          { label: 'Non, ce n’est pas proportionnel', value: 'NON' }
        ],
        answer: item.isProp ? 'OUI' : 'NON',
        hints: [
          'Demande-toi : si la première grandeur double (×2), la seconde double-t-elle obligatoirement ?',
          'Vérifie aussi s’il y a un coût fixe de départ ou une croissance qui change avec le temps.'
        ],
        explanation: item.why
      };
    },

    coefficientSimple() {
      const coeff = MathFmt.pick([3, 4, 5, 6, 7, 8, 9, 12]);
      const x1 = MathFmt.pick([2, 3, 4, 5]);
      const y1 = x1 * coeff;
      return {
        id: `I11_COEFF_${coeff}_${x1}`,
        skillId: 'I11_P1_COEFF',
        skillLabel: 'Trouver le coefficient de proportionnalité',
        inputType: 'number',
        prompt: `Dans ce tableau de proportionnalité, par quel nombre multiplie-t-on la 1re ligne pour obtenir la 2e ligne ?`,
        svgHtml: window.ISLANDS_DATA[11]._buildPropTableSvg('Caisses', 'Masse (kg)', [[x1, y1], [x1 + 2, (x1 + 2) * coeff]]),
        answer: String(coeff),
        hints: [
          `Divise un nombre de la 2e ligne par le nombre situé juste au-dessus.`,
          `Calcule ${y1} ÷ ${x1}.`
        ],
        explanation: `On divise la 2e ligne par la 1re : <span class="math-inline">${y1} ÷ ${x1} = <strong>${coeff}</strong></span>.`
      };
    },

    lineariteDoubleTriple() {
      const k = MathFmt.pick([2, 3, 4, 5]);
      const baseQty = MathFmt.pick([3, 4, 5, 6]);
      const unitP = MathFmt.pick([2, 3, 4, 5]);
      const basePrice = baseQty * unitP;
      const targetQty = baseQty * k;
      const ans = basePrice * k;
      return {
        id: `I11_LIN_${baseQty}_${k}_${unitP}`,
        skillId: 'I11_P1_LIN',
        skillLabel: 'Utiliser la linéarité multiplicative',
        inputType: 'number',
        unitSuffix: '€',
        prompt: `<span class="math-inline">${baseQty}</span> lanternes de pont coûtent <span class="math-inline">${basePrice} €</span>. Combien coûtent <span class="math-inline">${targetQty}</span> lanternes identiques ?`,
        answer: String(ans),
        hints: [
          `Compare ${targetQty} et ${baseQty} : par combien multiplie-t-on le nombre de lanternes ?`,
          `${targetQty} = ${baseQty} × ${k}, donc on multiplie aussi le prix ${basePrice} € par ${k}.`
        ],
        explanation: `<span class="math-inline">${targetQty}</span> est <span class="math-inline">${k}</span> fois plus grand que <span class="math-inline">${baseQty}</span>, donc le prix est <span class="math-inline">${basePrice} × ${k} = <strong>${ans} €</strong></span>.`
      };
    },

    retourUniteSimple() {
      const q1 = MathFmt.pick([3, 4, 5, 6]);
      const unit = MathFmt.pick([3, 4, 5, 6, 7, 8]);
      const q2 = MathFmt.pick([7, 8, 9, 11].filter(v => v !== q1));
      const p1 = q1 * unit;
      const ans = q2 * unit;
      return {
        id: `I11_UNI_${q1}_${unit}_${q2}`,
        skillId: 'I11_P1_UNITE',
        skillLabel: 'Passage par l’unité',
        inputType: 'number',
        unitSuffix: '€',
        prompt: `<span class="math-inline">${q1}</span> mètres de cordage coûtent <span class="math-inline">${p1} €</span>. Combien coûtent <span class="math-inline">${q2}</span> mètres de ce même cordage ?`,
        answer: String(ans),
        hints: [
          `Commence par chercher le prix d'1 mètre de cordage : ${p1} ÷ ${q1}.`,
          `1 mètre coûte ${unit} €. Multiplie ensuite par ${q2}.`
        ],
        explanation: `Prix d'1 m : <span class="math-inline">${p1} ÷ ${q1} = ${unit} €</span>. Pour ${q2} m : <span class="math-inline">${unit} × ${q2} = <strong>${ans} €</strong></span>.`
      };
    },

    tableauCompleter() {
      const c = MathFmt.pick([4, 6, 8, 12, 15]);
      const a = MathFmt.pick([2, 3, 5]);
      const b = a + MathFmt.pick([2, 3, 4]);
      const ans = b * c;
      return {
        id: `I11_TAB_${a}_${b}_${c}`,
        skillId: 'I11_P1_TAB',
        skillLabel: 'Compléter un tableau de proportionnalité',
        inputType: 'number',
        prompt: `Complète la case <strong>?</strong> de ce tableau de proportionnalité :`,
        svgHtml: window.ISLANDS_DATA[11]._buildPropTableSvg('Rames', 'Longueur (m)', [[a, a * c], [b, '?']]),
        answer: String(ans),
        hints: [
          `Trouve le coefficient de proportionnalité grâce à la 1re colonne : ${a * c} ÷ ${a}.`,
          `Multiplie ensuite ${b} par ${c}.`
        ],
        explanation: `Le coefficient est <span class="math-inline">${a * c} ÷ ${a} = ${c}</span>. Donc <span class="math-inline">? = ${b} × ${c} = <strong>${ans}</strong></span>.`
      };
    },

    echelleLecture() {
      const items = [
        { scale: '1 / 10 000', cm: 1, m: 100 },
        { scale: '1 / 25 000', cm: 1, m: 250 },
        { scale: '1 / 50 000', cm: 1, m: 500 },
        { scale: '1 / 20 000', cm: 1, m: 200 },
        { scale: '1 / 100 000', cm: 1, m: 1000 }
      ];
      const it = MathFmt.pick(items);
      const distCm = MathFmt.pick([2, 3, 4, 5]);
      const ansM = distCm * it.m;
      return {
        id: `I11_ECH1_${it.m}_${distCm}`,
        skillId: 'I11_P1_ECH',
        skillLabel: 'Lire et utiliser une échelle simple',
        inputType: 'number',
        unitSuffix: 'm',
        prompt: `Sur une carte à l'échelle <span class="math-inline">${it.scale}</span> (<span class="math-inline">1 cm</span> représente <span class="math-inline">${it.m} m</span>), deux phares sont distants de <span class="math-inline">${distCm} cm</span>. Quelle est la distance réelle en mètres ?`,
        answer: String(ansM),
        hints: [
          `1 cm sur la carte correspond à ${it.m} m en réalité.`,
          `Multiplie ${it.m} par ${distCm}.`
        ],
        explanation: `<span class="math-inline">${distCm} × ${it.m} = <strong>${ansM} m</strong></span>.`
      };
    },

    // --- PONTON 2 ---
    retourUniteDecimal() {
      const q1 = MathFmt.pick([4, 5, 8]);
      const unitCents = MathFmt.pick([150, 225, 250, 350, 125]);
      const unit = unitCents / 100;
      const p1 = +(q1 * unit).toFixed(2);
      const q2 = MathFmt.pick([3, 6, 7, 9]);
      const ans = +(q2 * unit).toFixed(2);
      return {
        id: `I11_P2_DEC_${q1}_${unitCents}_${q2}`,
        skillId: 'I11_P2_UNITE_DEC',
        skillLabel: 'Retour à l’unité avec des décimaux',
        inputType: 'number',
        unitSuffix: '€',
        prompt: `<span class="math-inline">${q1}</span> flacons d'encre marine coûtent <span class="math-inline">${MathFmt.formatDec(p1)} €</span>. Combien coûtent <span class="math-inline">${q2}</span> flacons ?`,
        answer: MathFmt.formatDec(ans),
        hints: [
          `Calcule d'abord le prix d'un seul flacon : ${MathFmt.formatDec(p1)} ÷ ${q1}.`,
          `Un flacon coûte ${MathFmt.formatDec(unit)} €. Multiplie ce prix par ${q2}.`
        ],
        diagnose(userRaw) {
          const v = parseFloat(String(userRaw).replace(',', '.'));
          if (Math.abs(v - unit) < 0.01) return `Tu as trouvé le prix d'1 flacon (${MathFmt.formatDec(unit)} €) ! N'oublie pas de multiplier par ${q2}.`;
          return null;
        },
        explanation: `1 flacon coûte <span class="math-inline">${MathFmt.formatDec(p1)} ÷ ${q1} = ${MathFmt.formatDec(unit)} €</span>, donc ${q2} flacons coûtent <span class="math-inline">${MathFmt.formatDec(unit)} × ${q2} = <strong>${MathFmt.formatDec(ans)} €</strong></span>.`
      };
    },

    lineariteAdditive() {
      const a = 3, b = 4;
      const unit = MathFmt.pick([2.4, 3.2, 4.5, 1.8]);
      const va = +(a * unit).toFixed(1);
      const vb = +(b * unit).toFixed(1);
      const ans = +(va + vb).toFixed(1);
      return {
        id: `I11_P2_ADD_${Math.round(unit * 10)}`,
        skillId: 'I11_P2_LIN_ADD',
        skillLabel: 'Utiliser la linéarité additive dans un tableau',
        inputType: 'number',
        unitSuffix: 'kg',
        prompt: `Dans ce tableau de proportionnalité, utilise l'addition de deux colonnes pour trouver la masse de <strong>7 sacs</strong> :`,
        svgHtml: window.ISLANDS_DATA[11]._buildPropTableSvg('Nombre de sacs', 'Masse (kg)', [[a, MathFmt.formatDec(va)], [b, MathFmt.formatDec(vb)], [a + b, '?']]),
        answer: MathFmt.formatDec(ans),
        hints: [
          `Remarque que 7 sacs = 3 sacs + 4 sacs !`,
          `Additionne la masse de 3 sacs (${MathFmt.formatDec(va)} kg) et celle de 4 sacs (${MathFmt.formatDec(vb)} kg).`
        ],
        explanation: `Comme <span class="math-inline">3 + 4 = 7</span>, on additionne les masses : <span class="math-inline">${MathFmt.formatDec(va)} + ${MathFmt.formatDec(vb)} = <strong>${MathFmt.formatDec(ans)} kg</strong></span>.`
      };
    },

    verifierTableauProp() {
      const isProp = MathFmt.pick([true, false]);
      const k = MathFmt.pick([3, 4, 5, 6]);
      const a = 2, b = 5, c = 8;
      const y1 = a * k, y2 = b * k, y3 = isProp ? c * k : c * k + MathFmt.pick([2, 3, -2]);
      return {
        id: `I11_P2_VERIF_${isProp}_${k}_${y3}`,
        skillId: 'I11_P2_VERIF_TAB',
        skillLabel: 'Vérifier si un tableau est de proportionnalité',
        inputType: 'choice',
        prompt: `Ce tableau est-il un <strong>tableau de proportionnalité</strong> ?`,
        svgHtml: window.ISLANDS_DATA[11]._buildPropTableSvg('Grandeur A', 'Grandeur B', [[a, y1], [b, y2], [c, y3]]),
        choices: [
          { label: 'Oui, c’est un tableau de proportionnalité', value: 'OUI' },
          { label: 'Non, ce n’est pas un tableau de proportionnalité', value: 'NON' }
        ],
        answer: isProp ? 'OUI' : 'NON',
        hints: [
          `Calcule le quotient (2e ligne ÷ 1re ligne) pour chacune des trois colonnes.`,
          `Compare ${y1} ÷ ${a}, ${y2} ÷ ${b} et ${y3} ÷ ${c}. Sont-ils tous égaux ?`
        ],
        explanation: isProp
          ? `Oui : <span class="math-inline">${y1}÷${a} = ${k}</span>, <span class="math-inline">${y2}÷${b} = ${k}</span> et <span class="math-inline">${y3}÷${c} = ${k}</span>. Le coefficient est constant.`
          : `Non : <span class="math-inline">${y1}÷${a} = ${k}</span> et <span class="math-inline">${y2}÷${b} = ${k}</span>, mais <span class="math-inline">${c} × ${k} = ${c * k} ≠ ${y3}</span>.`
      };
    },

    echellePlanVersReelKm() {
      const denom = MathFmt.pick([25000, 50000, 100000, 200000]);
      const cm = MathFmt.pick([4, 6, 8, 10]);
      const km = +((cm * denom) / 100000).toFixed(2);
      return {
        id: `I11_P2_ECH_KM_${denom}_${cm}`,
        skillId: 'I11_P2_ECH_REEL',
        skillLabel: 'Calculer une distance réelle en km avec une échelle',
        inputType: 'number',
        unitSuffix: 'km',
        prompt: `Une carte marine est à l'échelle <span class="math-inline">1 / ${denom.toLocaleString('fr-FR')}</span>. Un chenal mesure <span class="math-inline">${cm} cm</span> sur cette carte. Quelle est sa longueur réelle en <strong>kilomètres</strong> ?`,
        answer: MathFmt.formatDec(km),
        hints: [
          `1 cm représente ${denom.toLocaleString('fr-FR')} cm, soit ${(denom / 100000).toString().replace('.', ',')} km.`,
          `Multiplie ${cm} par ${denom.toLocaleString('fr-FR')} cm, puis divise par 100 000 pour convertir en km.`
        ],
        diagnose(userRaw) {
          const v = parseFloat(String(userRaw).replace(',', '.'));
          if (Math.abs(v - km * 1000) < 1) return `Attention à l'unité : tu as donné la réponse en mètres (${km * 1000} m) au lieu de kilomètres !`;
          return null;
        },
        explanation: `<span class="math-inline">${cm} × ${denom.toLocaleString('fr-FR')} = ${(cm * denom).toLocaleString('fr-FR')} cm = <strong>${MathFmt.formatDec(km)} km</strong></span>.`
      };
    },

    echelleReelVersPlan() {
      const scaleM = MathFmt.pick([50, 100, 200, 500]); // 1 cm -> scaleM metres
      const ansCm = MathFmt.pick([3, 4, 5, 6, 8, 9]);
      const realM = ansCm * scaleM;
      const denom = scaleM * 100;
      return {
        id: `I11_P2_ECH_PLAN_${scaleM}_${ansCm}`,
        skillId: 'I11_P2_ECH_PLAN',
        skillLabel: 'Calculer une longueur sur un plan à partir du réel',
        inputType: 'number',
        unitSuffix: 'cm',
        prompt: `Sur un plan du port à l'échelle <span class="math-inline">1 / ${denom.toLocaleString('fr-FR')}</span>, une jetée mesure en réalité <span class="math-inline">${realM} m</span>. Quelle est sa longueur sur le plan en <strong>centimètres</strong> ?`,
        answer: String(ansCm),
        hints: [
          `Convertis l'échelle en mètres : ${denom.toLocaleString('fr-FR')} cm = ${scaleM} m, donc 1 cm représente ${scaleM} m.`,
          `Divise la longueur réelle (${realM} m) par ${scaleM} m.`
        ],
        explanation: `<span class="math-inline">1 cm</span> représente <span class="math-inline">${scaleM} m</span>. Donc <span class="math-inline">${realM} ÷ ${scaleM} = <strong>${ansCm} cm</strong></span> sur le plan.`
      };
    },

    vitesseConstante() {
      const dist1 = MathFmt.pick([18, 24, 30, 36]); // km en 1 h 30 ou 2 h
      const h1 = 2;
      const h2 = MathFmt.pick([3, 5, 7]);
      const ans = (dist1 / h1) * h2;
      return {
        id: `I11_P2_VIT_${dist1}_${h2}`,
        skillId: 'I11_P2_VIT',
        skillLabel: 'Résoudre un problème de vitesse constante',
        inputType: 'number',
        unitSuffix: 'km',
        prompt: `Un voilier navigue à vitesse constante : il parcourt <span class="math-inline">${dist1} km</span> en <span class="math-inline">${h1} heures</span>. Quelle distance parcourt-il en <span class="math-inline">${h2} heures</span> ?`,
        answer: String(ans),
        hints: [
          `Cherche d'abord la distance parcourue en 1 heure : ${dist1} ÷ ${h1}.`,
          `En 1 heure il parcourt ${dist1 / h1} km. Multiplie par ${h2}.`
        ],
        explanation: `En 1 h : <span class="math-inline">${dist1} ÷ ${h1} = ${dist1 / h1} km</span>. En ${h2} h : <span class="math-inline">${dist1 / h1} × ${h2} = <strong>${ans} km</strong></span>.`
      };
    }
  },

  generateStage1() {
    const g = this._gen;
    return [g.reconnaissanceSituation, g.coefficientSimple, g.lineariteDoubleTriple, g.retourUniteSimple, g.tableauCompleter, g.echelleLecture];
  },

  generateStage2() {
    const g = this._gen;
    return [g.retourUniteDecimal, g.lineariteAdditive, g.verifierTableauProp, g.echellePlanVersReelKm, g.echelleReelVersPlan, g.vitesseConstante];
  },

  generateSpiralPool(n = 6) {
    const g = this._gen;
    return App.buildStratifiedDeck([g.coefficientSimple, g.retourUniteSimple, g.echelleLecture, g.retourUniteDecimal, g.echellePlanVersReelKm, g.vitesseConstante], n);
  },

  generateStage4() {
    const ctx = "Mission Avitaillement : Le capitaine prépare les vivres pour 14 marins et mesure la route sur sa carte à l'échelle 1 / 50 000.";
    return [
      {
        id: 'I11_V_1',
        skillId: 'I11_V_CHOISIR',
        skillLabel: 'Choisir la méthode de proportionnalité',
        storyContext: ctx,
        inputType: 'choice',
        prompt: `<strong>Palier 1 — Choisir :</strong> Pour 4 marins, il faut <span class="math-inline">6 kg</span> de biscuits. Quelle démarche permet de trouver directement la masse pour <strong>14 marins</strong> ?`,
        choices: [
          { label: 'Ajouter 10 kg car 14 − 4 = 10', value: 'ADD' },
          { label: 'Calculer la masse pour 1 marin (6 ÷ 4 = 1,5 kg) puis multiplier par 14', value: 'UNITE' },
          { label: 'Multiplier 6 kg par 4 puis diviser par 14', value: 'INV' },
          { label: 'Multiplier 14 par 4', value: 'MUL' }
        ],
        answer: 'UNITE',
        hints: [
          'En proportionnalité, on n’ajoute jamais la même quantité aux deux grandeurs.',
          'Le passage par l’unité (masse pour 1 marin) fonctionne toujours.'
        ],
        explanation: `On passe par l'unité : <span class="math-inline">6 ÷ 4 = 1,5 kg</span> par marin, puis on multiplie par 14.`
      },
      {
        id: 'I11_V_2',
        skillId: 'I11_V_REAL1',
        skillLabel: 'Calculer la masse de biscuits (retour à l’unité)',
        storyContext: ctx,
        inputType: 'number',
        unitSuffix: 'kg',
        prompt: `<strong>Palier 2 — Réaliser :</strong> Calcule la masse totale de biscuits nécessaire pour les <strong>14 marins</strong> (sachant qu'il faut <span class="math-inline">6 kg</span> pour 4 marins).`,
        answer: '21',
        hints: [
          'Pour 1 marin : 6 ÷ 4 = 1,5 kg.',
          'Calcule 1,5 × 14 (c’est 14 + la moitié de 14).'
        ],
        explanation: `<span class="math-inline">1,5 × 14 = 14 + 7 = <strong>21 kg</strong></span>.`
      },
      {
        id: 'I11_V_3',
        skillId: 'I11_V_ECRIRE',
        skillLabel: 'Écrire l’expression du calcul d’eau douce',
        storyContext: ctx,
        inputType: 'expression',
        prompt: `<strong>Palier 3 — Écrire :</strong> On embarque <span class="math-inline">21 kg</span> de biscuits à <span class="math-inline">4 €</span> le kg, plus <span class="math-inline">35 L</span> d'eau à <span class="math-inline">2 €</span> le litre. Écris <strong>l'expression numérique</strong> du coût total (sans le signe =).`,
        answer: '21*4+35*2',
        hints: [
          'Coût des biscuits : 21 × 4 ; coût de l’eau : 35 × 2.',
          'Additionne les deux produits : 21 × 4 + 35 × 2.'
        ],
        explanation: `L'expression est <span class="math-inline"><strong>21 × 4 + 35 × 2</strong></span> (ce qui donne <span class="math-inline">84 + 70 = 154 €</span>).`
      },
      {
        id: 'I11_V_4',
        skillId: 'I11_V_ECH_KM',
        skillLabel: 'Convertir une distance sur carte à l’échelle 1 / 50 000',
        storyContext: ctx,
        inputType: 'number',
        unitSuffix: 'km',
        prompt: `<strong>Palier 4 — Réaliser :</strong> Sur la carte au <span class="math-inline">1 / 50 000</span> (<span class="math-inline">1 cm = 0,5 km</span>), la traversée mesure <span class="math-inline">18 cm</span>. Quelle est la distance réelle en <strong>kilomètres</strong> ?`,
        answer: '9',
        hints: [
          '1 cm sur la carte représente 50 000 cm = 500 m = 0,5 km.',
          'Multiplie 18 par 0,5 (la moitié de 18).'
        ],
        explanation: `<span class="math-inline">18 × 0,5 = <strong>9 km</strong></span>.`
      },
      {
        id: 'I11_V_5',
        skillId: 'I11_V_TEMPS',
        skillLabel: 'Conclure avec une vitesse constante',
        storyContext: ctx,
        inputType: 'number',
        unitSuffix: 'min',
        prompt: `<strong>Palier 5 — Conclure :</strong> Le galion avance à vitesse constante et parcourt <span class="math-inline">3 km</span> en <span class="math-inline">20 minutes</span>. Combien de <strong>minutes</strong> lui faut-il pour parcourir les <span class="math-inline">9 km</span> ?`,
        answer: '60',
        hints: [
          'Compare 9 km et 3 km : 9 km, c’est 3 fois 3 km.',
          'Multiplie 20 minutes par 3.'
        ],
        explanation: `<span class="math-inline">9 = 3 × 3</span>, donc la durée est <span class="math-inline">20 × 3 = <strong>60 minutes</strong></span> (1 heure).`
      }
    ];
  },

  generateStage5() {
    // Acte I : Carte au trésor avec échelle 1 / 25 000 (1 carreau = 2 cm sur la carte = 500 m réels)
    // Phare P en (B, 3) => col 1, row 2. Le coffre est à 1 500 m (3 carreaux) plein Est de P => (E, 3), MAIS 5 bouées réalistes autour
    const x0 = 76, y0 = 64, dx = 66, dy = 52;
    const pt = (c, r) => ({ x: x0 + c * dx, y: y0 + r * dy });
    const P = pt(1, 2); // B3
    const targets = [
      { id: 'D3', label: 'D3', ...pt(3, 2) },
      { id: 'E3', label: 'E3', ...pt(4, 2) }, // 3 carreaux = 6 cm = 1500 m (bonne réponse)
      { id: 'F3', label: 'F3', ...pt(5, 2) },
      { id: 'E2', label: 'E2', ...pt(4, 1) },
      { id: 'B1', label: 'B1', ...pt(1, 0) },
      { id: 'G3', label: 'G3', ...pt(6, 2) }
    ];
    const act1 = {
      id: 'I11_PIRATE_ACT1',
      skillId: 'I11_PIRATE_MAP',
      skillLabel: 'Énigme du Pirate — Échelle & Carte',
      storyContext: "🏴‍☠️ Acte I : Le parchemin indique une échelle de 1 / 25 000. Attention, 1 carreau du quadrillage mesure 2 cm sur la carte !",
      inputType: 'interactive',
      prompt: `Sur cette carte au <span class="math-inline">1 / 25 000</span> (<strong>1 cm = 250 m</strong>), chaque <strong>carreau</strong> mesure <strong>2 cm</strong>.<br>Le coffre repose exactement à <strong>1,5 km plein Est</strong> (vers la droite) du Phare <strong>P</strong>. Clique sur la bonne balise !`,
      svgHtml: SVGTools.treasureMap({
        theme: 3,
        grid: { cols: 8, rows: 5, x0, y0, dx, dy, colLabels: ['A','B','C','D','E','F','G','H'], rowLabels: ['1','2','3','4','5'] },
        landmarks: [{ x: P.x, y: P.y, label: 'Phare P', color: '#DC2626' }],
        targets
      }),
      answer: 'E3',
      explanation: `1 carreau = 2 cm = <span class="math-inline">2 × 250 = 500 m</span>. Pour <span class="math-inline">1,5 km = 1 500 m</span>, il faut <span class="math-inline">1 500 ÷ 500 = <strong>3 carreaux</strong></span> à l'Est de B3 → balise <strong>E3</strong> !`
    };

    const k = MathFmt.pick([3, 4, 5, 6]);
    const c1 = k; // coeff
    const c2 = MathFmt.pick([6, 7, 8]); // 3 objets = 3*c2 -> 1 objet = c2
    const c3 = MathFmt.pick([2, 3, 4]); // échelle 1/100 000 : c3 cm -> c3 km
    const c4 = MathFmt.pick([5, 8, 9]); // 2 sacs = 2*c4 -> 1 sac = c4
    const code = `${c1}${c2}${c3}${c4}`;
    const act2 = {
      id: `I11_PIRATE_ACT2_${code}`,
      skillId: 'I11_PIRATE_CODE',
      skillLabel: 'Énigme du Pirate — Cadenas Proportionnalité',
      storyContext: "🔐 Acte II : Le coffre de l'Atoll est scellé par un cadenas à 4 chiffres !",
      inputType: 'number',
      padlock: true,
      prompt: `Compose le code à <strong>4 chiffres</strong> :
        <ul style="margin:8px 0 0; padding-left:20px; line-height:1.7;">
          <li><strong>Chiffre 1 :</strong> Le coefficient de proportionnalité qui fait passer de <span class="math-inline">7</span> à <span class="math-inline">${7 * c1}</span>.</li>
          <li><strong>Chiffre 2 :</strong> Le prix d'1 boussole si 3 boussoles coûtent <span class="math-inline">${3 * c2} €</span>.</li>
          <li><strong>Chiffre 3 :</strong> La distance réelle (en <strong>km</strong>) représentée par <span class="math-inline">${c3} cm</span> sur une carte au <span class="math-inline">1 / 100 000</span>.</li>
          <li><strong>Chiffre 4 :</strong> La masse d'1 lingot si 4 lingots pèsent <span class="math-inline">${4 * c4} kg</span>.</li>
        </ul>`,
      answer: code,
      explanation: `1er : ${7 * c1}÷7 = <strong>${c1}</strong> · 2e : ${3 * c2}÷3 = <strong>${c2}</strong> · 3e : ${c3} cm à 1/100 000 = <strong>${c3}</strong> km · 4e : ${4 * c4}÷4 = <strong>${c4}</strong> → Code : <strong>${code}</strong>.`
    };
    return [act1, act2];
  }
};
