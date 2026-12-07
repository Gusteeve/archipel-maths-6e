/**
 * ============================================================================
 * ÎLE 1 — NOMBRES ENTIERS ET DÉCIMAUX (1/2)
 * Programme 6ème (Cycle 3) — Standard V2 : Pioche stratifiée, Fiche Méthode,
 * Diagnostic d'erreurs et Énigme du Pirate en 2 actes (Carte -> Code).
 * ============================================================================
 */
window.ISLANDS_DATA[1] = {
  voyageTitle: "L'Expédition des Abysses et le Trésor de Zanzibar",
  pirateTitle: "Le Coffre de Barberousse : Acte I, localise l'île sur la carte (3 essais) ; Acte II, déchiffre le code à 5 chiffres (3 essais).",

  // Fiche méthode intégrée (bouton "📖 Fiche Méthode" pour l'autonomie à la maison)
  methodSheet: `
    <div style="line-height:1.7;">
      <h4 style="color:#0E7490; margin:0 0 8px;">1. Les grands nombres entiers (classes de 3 chiffres)</h4>
      <p style="margin:0 0 10px;">Pour lire et écrire facilement un grand nombre, on regroupe les chiffres par <strong>classes de 3 chiffres</strong> en partant de la droite, séparées par un espace :<br>
      <span class="math-inline">42 007 006 095</span> → <em>42 milliards 7 millions 6 mille 95</em>.</p>

      <h4 style="color:#0E7490; margin:14px 0 8px;">2. Tableau de numération et écritures d'un nombre décimal</h4>
      <p style="margin:0 0 8px;">La <strong>virgule</strong> sépare la <strong>partie entière</strong> (à gauche) de la <strong>partie décimale</strong> (à droite). Dans le nombre <span class="math-inline">52,493</span> :</p>
      <ul style="margin:0 0 10px; padding-left:20px;">
        <li><strong>4</strong> est le chiffre des <strong>dixièmes</strong> (<span class="math-inline">1/10 = 0,1</span>)</li>
        <li><strong>9</strong> est le chiffre des <strong>centièmes</strong> (<span class="math-inline">1/100 = 0,01</span>)</li>
        <li><strong>3</strong> est le chiffre des <strong>millièmes</strong> (<span class="math-inline">1/1000 = 0,001</span>)</li>
        <li>Écriture fractionnaire : <span class="math-inline">52,493 = 52 493 / 1 000</span> &nbsp;|&nbsp; Écriture mixte : <span class="math-inline">52 + 493 / 1 000</span></li>
      </ul>

      <h4 style="color:#0E7490; margin:14px 0 8px;">3. Ne pas confondre « chiffre des... » et « nombre de... »</h4>
      <p style="margin:0;">Dans <span class="math-inline">7 524</span>, le <strong>chiffre</strong> des centaines est <strong>5</strong>, mais le <strong>nombre de centaines</strong> est <strong>75</strong> car <span class="math-inline">7 524 = (75 × 100) + 24</span>.<br>
      De même, dans <span class="math-inline">38,472</span>, le <strong>nombre de centièmes</strong> est <strong>3 847</strong>.</p>
    </div>
  `,

  generators: {
    // ========================================================================
    // PONTON 1 — AUTOMATISMES DIRECTS (Minuteur souple 08:00)
    // ========================================================================

    // 1. Grands nombres entiers sans classe manquante
    grandsNombresDirect() {
      const mrd = MathFmt.randInt(2, 48);
      const mln = MathFmt.randInt(112, 895);
      const mil = MathFmt.randInt(115, 890);
      const uni = MathFmt.randInt(121, 985);
      const val = mrd * 1e9 + mln * 1e6 + mil * 1e3 + uni;
      const formatted = MathFmt.formatInt(val);

      return {
        id: `I1_P1_GN_${val}`,
        skillId: 'I1_GRANDS_NOMBRES',
        skillLabel: 'Écrire un grand nombre entier en séparant les classes',
        prompt: `Écris en chiffres ce grand nombre en séparant les classes par un espace :<br><em>« ${mrd} milliards ${mln} millions ${mil} mille ${uni} »</em>`,
        inputType: 'number',
        keypad: 'number',
        answer: [formatted, String(val)],
        displayAnswer: formatted,
        hint: 'Écris chaque classe de 3 chiffres de gauche à droite en les séparant par un espace.',
        explanation: `• Milliards : <strong>${mrd}</strong> | Millions : <strong>${mln}</strong> | Mille : <strong>${mil}</strong> | Unités : <strong>${uni}</strong>.<br>On écrit : <strong>${formatted}</strong>.`,
        diagnose(raw) {
          if (raw.replace(/\s+/g, '') === String(val) && !raw.includes(' ')) {
            return 'Les chiffres sont exacts, mais pense à séparer chaque classe de 3 chiffres par un espace pour respecter la convention du cours.';
          }
          return null;
        }
      };
    },

    // 2. Lecture d'un rang dans le tableau de numération SVG
    tableauLectureDirect() {
      const digits = MathFmt.shuffle(['2', '3', '4', '5', '6', '7', '8', '9']).slice(0, 6);
      const labels = ['centaines', 'dizaines', 'unités', 'dixièmes', 'centièmes', 'millièmes'];
      const idx = MathFmt.randInt(0, 5);
      const displayVals = digits.slice();
      displayVals[idx] = '?';
      const numStr = `${digits[0]}${digits[1]}${digits[2]},${digits[3]}${digits[4]}${digits[5]}`;

      return {
        id: `I1_P1_TAB_${digits.join('')}_${idx}`,
        skillId: 'I1_RANG_CHIFFRE',
        skillLabel: 'Identifier le rang d’un chiffre dans le tableau de numération',
        prompt: `On place le nombre <span class="math-inline">${numStr}</span> dans le tableau de numération. Quel chiffre se trouve dans la case <strong>?</strong> (rang des <strong>${labels[idx]}</strong>) ?`,
        svgHtml: SVGTools.placeValueTable({ values: displayVals, highlightCol: idx }),
        inputType: 'number',
        keypad: 'number',
        answer: digits[idx],
        displayAnswer: digits[idx],
        hint: 'Repère la virgule rouge : à gauche se trouvent les unités, dizaines, centaines ; à droite les dixièmes, centièmes, millièmes.',
        explanation: `Dans <span class="math-inline">${numStr}</span>, la colonne des <strong>${labels[idx]}</strong> contient le chiffre <strong>${digits[idx]}</strong>.`,
        diagnose(raw) {
          const mirrorIdx = 5 - idx;
          if (raw.trim() === digits[mirrorIdx]) {
            return `Attention : la virgule n’est pas un axe de symétrie ! Tu as pris le chiffre des <strong>${labels[mirrorIdx]}</strong> au lieu des <strong>${labels[idx]}</strong>.`;
          }
          return null;
        }
      };
    },

    // 3. Automatismes sur les unités de numération (BO : 1/10 = 0,1 ; 1/100 = 0,01 ; 1/1000 = 0,001)
    equivalencesDirect() {
      const den = MathFmt.pick([10, 100, 1000]);
      const num = MathFmt.randInt(1, 9);
      const ans = MathFmt.formatDec(num / den);
      const rankName = den === 10 ? 'dixièmes' : den === 100 ? 'centièmes' : 'millièmes';

      return {
        id: `I1_P1_EQ_${num}_${den}`,
        skillId: 'I1_EQUIVALENCES_AUTO',
        skillLabel: 'Restituer les équivalences d’unités de numération',
        prompt: `Donne l'écriture décimale (à virgule) de la fraction : ${MathFmt.fracHtml(num, den)}`,
        inputType: 'number',
        keypad: 'decimal',
        answer: ans,
        displayAnswer: ans,
        hint: `Le dénominateur est ${MathFmt.formatInt(den)} : place ${num} au rang des ${rankName}.`,
        explanation: `${MathFmt.fracHtml(num, den)} = ${num} × ${MathFmt.formatDec(1 / den)} = <strong>${ans}</strong>.`
      };
    },

    // 4. Passage fraction décimale -> écriture à virgule (sans zéro piège)
    fracVersDecDirect() {
      const den = MathFmt.pick([10, 100]);
      let num = MathFmt.randInt(12, 98);
      if (num % 10 === 0) num += 3;
      const ans = MathFmt.formatDec(num / den);

      return {
        id: `I1_P1_F2D_${num}_${den}`,
        skillId: 'I1_FRAC_DECIMALE',
        skillLabel: 'Passer d’une fraction décimale à l’écriture à virgule',
        prompt: `Écris la fraction décimale ${MathFmt.fracHtml(num, den)} sous forme décimale (à virgule) :`,
        inputType: 'number',
        keypad: 'decimal',
        answer: ans,
        displayAnswer: ans,
        hint: `Place le dernier chiffre de ${num} au rang des ${den === 10 ? 'dixièmes' : 'centièmes'}.`,
        explanation: `${MathFmt.fracHtml(num, den)} = <strong>${ans}</strong>.`
      };
    },

    // 5. Passage écriture à virgule -> fraction décimale
    decVersFracDirect() {
      const isHundredths = MathFmt.randInt(0, 1) === 0;
      const ent = MathFmt.randInt(1, 24);
      const d1 = MathFmt.randInt(1, 9);
      const d2 = isHundredths ? MathFmt.randInt(1, 9) : 0;
      const decStr = isHundredths ? `${ent},${d1}${d2}` : `${ent},${d1}`;
      const num = isHundredths ? (ent * 100 + d1 * 10 + d2) : (ent * 10 + d1);
      const den = isHundredths ? 100 : 10;

      return {
        id: `I1_P1_D2F_${num}_${den}`,
        skillId: 'I1_FRAC_DECIMALE',
        skillLabel: 'Passer de l’écriture à virgule à une fraction décimale',
        prompt: `Écris le nombre décimal <span class="math-inline">${decStr}</span> sous la forme d'une unique fraction décimale (ex. <code>23/10</code>) :`,
        inputType: 'fraction',
        keypad: 'fraction',
        answer: `${num}/${den}`,
        displayAnswer: `${num}/${den}`,
        hint: `Compte les chiffres après la virgule : 1 chiffre → /10 ; 2 chiffres → /100.`,
        explanation: `Dans <span class="math-inline">${decStr}</span>, le dernier chiffre est au rang des ${den === 10 ? 'dixièmes' : 'centièmes'} : ${MathFmt.fracHtml(num, den)} (<strong>${num}/${den}</strong>).`
      };
    },

    // 6. Écriture mixte directe (entier + fraction décimale)
    nombreMixteDirect() {
      const ent = MathFmt.randInt(3, 34);
      const den = MathFmt.pick([10, 100]);
      let num = den === 10 ? MathFmt.randInt(1, 9) : MathFmt.randInt(12, 89);
      if (den === 100 && num % 10 === 0) num += 4;
      const ans = MathFmt.formatDec(ent + num / den);

      return {
        id: `I1_P1_MIX_${ent}_${num}_${den}`,
        skillId: 'I1_DECOMPOSITION',
        skillLabel: 'Passer d’une écriture mixte à l’écriture à virgule',
        prompt: `Écris sous forme d'un nombre décimal à virgule :<br><span class="math-inline">${ent} + ${MathFmt.fracHtml(num, den)} = ?</span>`,
        inputType: 'number',
        keypad: 'decimal',
        answer: ans,
        displayAnswer: ans,
        hint: `${ent} est la partie entière et ${MathFmt.fracHtml(num, den)} forme la partie décimale.`,
        explanation: `<span class="math-inline">${ent} + ${MathFmt.formatDec(num / den)} = <strong>${ans}</strong></span>.`
      };
    },

    // ========================================================================
    // PONTON 2 — APPROFONDISSEMENT & PIÈGES DU ZÉRO (Chrono libre)
    // ========================================================================

    // 1. Grands nombres avec classes incomplètes (zéros intercalés obligatoires)
    grandsNombresZeros() {
      const mrd = MathFmt.randInt(4, 65);
      const mln = MathFmt.randInt(2, 9);
      const mil = MathFmt.randInt(3, 9);
      const uni = MathFmt.randInt(12, 95);
      const val = mrd * 1e9 + mln * 1e6 + mil * 1e3 + uni;
      const formatted = MathFmt.formatInt(val);

      return {
        id: `I1_P2_GNZ_${val}`,
        skillId: 'I1_GRANDS_NOMBRES',
        skillLabel: 'Grands nombres avec classes incomplètes (zéros intercalés)',
        prompt: `Écris en chiffres ce grand nombre en séparant les classes par un espace :<br><em>« ${mrd} milliards ${mln} millions ${mil} mille ${uni} »</em>`,
        inputType: 'number',
        keypad: 'number',
        answer: [formatted, String(val)],
        displayAnswer: formatted,
        hint: `Chaque classe contient 3 chiffres : ${mln} millions s'écrit 00${mln}, ${mil} mille s'écrit 00${mil} et ${uni} unités s'écrit 0${uni} !`,
        explanation: `En complétant chaque tranche à 3 chiffres : <strong>${formatted}</strong>.`,
        diagnose(raw) {
          if (raw.replace(/\s+/g, '').length < String(val).length) {
            return 'Il manque des zéros intercalés ! Chaque classe (millions, mille, unités) doit obligatoirement comporter 3 chiffres.';
          }
          return null;
        }
      };
    },

    // 2. Glissement interactif des chiffres dans le tableau de numération (× 10 ou × 0,1)
    glissementTableauInteractif() {
      const d1 = MathFmt.randInt(2, 8);
      const d2 = MathFmt.randInt(1, 9);
      const d3 = MathFmt.randInt(1, 9);
      const baseVal = +(d1 * 10 + d2 + d3 * 0.1).toFixed(1);
      const baseStr = MathFmt.formatDec(baseVal);
      const isMul10 = MathFmt.randInt(0, 1) === 0;
      const opText = isMul10 ? '× 10' : '× 0,1 (soit ÷ 10)';
      const ansStr = isMul10 ? String(d1 * 100 + d2 * 10 + d3) : `${d1},${d2}${d3}`;

      return {
        id: `I1_P2_SLIDE_${baseStr}_${isMul10}`,
        skillId: 'I1_EQUIVALENCES_AUTO',
        skillLabel: 'Glissement des chiffres dans le tableau de numération',
        prompt: `Le nombre <span class="math-inline">${baseStr}</span> est placé dans le tableau. Utilise les boutons <strong>◀</strong> ou <strong>▶</strong> pour faire glisser les chiffres afin de calculer <span class="math-inline">${baseStr} ${opText}</span> :`,
        svgHtml: SVGTools.placeValueTable({
          values: ['', String(d1), String(d2), String(d3), '', ''],
          interactiveShift: true
        }),
        inputType: 'interactive',
        answer: ansStr,
        displayAnswer: ansStr,
        hint: isMul10
          ? 'Multiplier par 10 donne un nombre 10 fois plus grand : chaque chiffre glisse d’une colonne vers la gauche ◀.'
          : 'Multiplier par 0,1 (diviser par 10) donne un nombre 10 fois plus petit : chaque chiffre glisse d’une colonne vers la droite ▶.',
        explanation: `La virgule reste fixe et tous les chiffres se décalent d’un rang vers ${isMul10 ? 'la gauche' : 'la droite'} : on obtient <strong>${ansStr}</strong>.`
      };
    },

    // 3. Justification du "nombre de centaines" par égalité à trous (devoir Ch.1)
    nombreDeJustification() {
      const q = MathFmt.randInt(135, 895);
      const r = MathFmt.randInt(14, 96);
      const n = q * 100 + r;
      const nFmt = MathFmt.formatInt(n);
      const digitCent = String(Math.floor((n % 1000) / 100));

      return {
        id: `I1_P2_NDJ_${n}`,
        skillId: 'I1_NOMBRE_DE',
        skillLabel: 'Justifier le nombre de centaines par une décomposition',
        prompt: `Complète l'égalité qui justifie le <strong>nombre de centaines</strong> contenus dans <span class="math-inline">${nFmt}</span> :<br><span class="math-inline">${nFmt} = (? × 100) + ${r}</span>`,
        inputType: 'number',
        keypad: 'number',
        answer: String(q),
        displayAnswer: String(q),
        hint: `Cherche combien il y a de paquets complets de 100 dans ${nFmt}.`,
        explanation: `<span class="math-inline">${nFmt} = (<strong>${q}</strong> × 100) + ${r}</span> : il y a donc <strong>${q}</strong> centaines.`,
        diagnose(raw) {
          if (raw.trim() === digitCent) {
            return `Attention : <strong>${digitCent}</strong> est seulement le <em>chiffre</em> des centaines ! Les ${Math.floor(n / 1000)} milliers contiennent aussi ${Math.floor(n / 1000) * 10} centaines.`;
          }
          return null;
        }
      };
    },

    // 4. Rembourrage par des zéros : nombre de millièmes dans a,b (ex. 3,4 -> 3 400)
    nombreDeRembourrage() {
      const u = MathFmt.randInt(2, 9);
      const d = MathFmt.randInt(1, 9);
      const numStr = `${u},${d}`;
      const ans = u * 1000 + d * 100;
      const ansFmt = MathFmt.formatInt(ans);

      return {
        id: `I1_P2_NDP_${numStr}`,
        skillId: 'I1_NOMBRE_DE',
        skillLabel: 'Convertir en millièmes en ajoutant des zéros utiles',
        prompt: `Combien y a-t-il de <strong>millièmes</strong> au total dans le nombre <span class="math-inline">${numStr}</span> ?`,
        inputType: 'number',
        keypad: 'number',
        answer: [String(ans), ansFmt],
        displayAnswer: ansFmt,
        hint: `Écris ${numStr} avec trois chiffres après la virgule (${numStr}00) pour lire jusqu'aux millièmes.`,
        explanation: `<span class="math-inline">${numStr} = ${numStr}00 = ${MathFmt.fracHtml(ans, 1000)}</span> : il contient <strong>${ansFmt} millièmes</strong>.`,
        diagnose(raw) {
          if (raw.replace(/\s+/g, '') === `${u}${d}`) {
            return `${u}${d} est le nombre de <em>dixièmes</em> ! Pour trouver le nombre de <em>millièmes</em>, complète jusqu'au 3e rang après la virgule (${numStr}00 → ${ansFmt}).`;
          }
          return null;
        }
      };
    },

    // 5. Recomposition mélangée avec rang manquant (ex. BO : 4 + 1/10 + 7/1000 = 4,107)
    decompositionPiegeZero() {
      const ent = MathFmt.randInt(4, 48);
      const d1 = MathFmt.randInt(1, 9);
      const d3 = MathFmt.randInt(1, 9);
      const terms = MathFmt.shuffle([
        String(ent),
        MathFmt.fracHtml(d1, 10),
        MathFmt.fracHtml(d3, 1000)
      ]);
      const ansStr = `${ent},${d1}0${d3}`;

      return {
        id: `I1_P2_DECZ_${ansStr}`,
        skillId: 'I1_DECOMPOSITION',
        skillLabel: 'Recomposer un décimal avec rang manquant (zéro intercalé)',
        prompt: `Écris sous forme d'un nombre décimal à virgule :<br><span class="math-inline">${terms.join(' + ')} = ?</span>`,
        inputType: 'number',
        keypad: 'decimal',
        answer: ansStr,
        displayAnswer: ansStr,
        hint: 'Il n’y a aucune fraction sur 100 : pense à placer un 0 au rang des centièmes !',
        explanation: `${ent} unités + ${d1} dixièmes + <strong>0 centième</strong> + ${d3} millièmes = <strong>${ansStr}</strong>.`,
        diagnose(raw) {
          if (raw.trim() === `${ent},${d1}${d3}`) {
            return `Tu as collé le ${d1} et le ${d3} ! Comme ${d3} est sur 1 000 (millièmes), il faut intercaler un <strong>0</strong> aux centièmes : <strong>${ansStr}</strong>.`;
          }
          return null;
        }
      };
    },

    // 6. Défi de construction sous contrainte de parité (groupe avancé Ch.1)
    defiContrainteChiffres() {
      const pool = MathFmt.shuffle([0, 2, 3, 4, 6, 7, 8, 9]).slice(0, 6);
      if (pool.filter(x => x % 2 === 1).length === 0) pool[0] = 3;
      const minOdd = Math.min(...pool.filter(x => x % 2 === 1));
      const rest = pool.filter(x => x !== minOdd).sort((a, b) => b - a);
      const ansRaw = [...rest, minOdd].join('');
      const ansFmt = MathFmt.formatInt(Number(ansRaw));
      const listStr = pool.slice().sort((a, b) => a - b).join(' ; ');

      return {
        id: `I1_P2_DEF_${ansRaw}`,
        skillId: 'I1_GRANDS_NOMBRES',
        skillLabel: 'Construire un grand nombre sous contrainte de parité',
        prompt: `En utilisant <strong>une seule fois</strong> chacun des six chiffres : <span class="math-inline">${listStr}</span><br>Quel est le <strong>plus grand nombre entier impair</strong> que l’on peut former ?`,
        inputType: 'number',
        keypad: 'number',
        answer: [ansFmt, ansRaw],
        displayAnswer: ansFmt,
        hint: `Réserve le plus petit chiffre impair (${minOdd}) pour le rang des unités, puis range les 5 autres du plus grand au plus petit.`,
        explanation: `On place le plus petit chiffre impair (<strong>${minOdd}</strong>) aux unités, puis on classe les autres par ordre décroissant : <strong>${ansFmt}</strong>.`
      };
    },

    // 7. Lecture rigoureuse d'un nombre décimal (piège oral/écrit du cours)
    lectureDecimaleRigoureuse() {
      const ent = MathFmt.randInt(3, 19);
      const d1 = MathFmt.randInt(2, 8);
      const d2 = MathFmt.randInt(1, 9);
      const d3 = MathFmt.randInt(1, 9);
      const numStr = `${ent},${d1}${d2}${d3}`;
      const decInt = `${d1}${d2}${d3}`;
      const right = `${ent} unités et ${decInt} millièmes`;

      return {
        id: `I1_P2_LECT_${numStr}`,
        skillId: 'I1_RANG_CHIFFRE',
        skillLabel: 'Lire rigoureusement un nombre décimal selon son dernier rang',
        prompt: `Comment lit-on rigoureusement le nombre décimal <span class="math-inline">${numStr}</span> en mathématiques ?`,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          right,
          `${ent} unités et ${decInt} centièmes`,
          `${ent} unités et ${decInt} dixièmes`,
          `${ent} dizaines et ${decInt} millièmes`
        ]),
        answer: right,
        displayAnswer: right,
        hint: 'Repère le rang du dernier chiffre à droite (3 chiffres après la virgule = millièmes).',
        explanation: `Comme le dernier chiffre (${d3}) est au rang des millièmes, <span class="math-inline">${numStr}</span> se lit : <strong>${right}</strong>.`
      };
    }
  },

  // Ponton 1 : pioche stratifiée sur les 6 compétences directes
  generateStage1() {
    const g = this.generators;
    return [
      g.grandsNombresDirect.bind(g),
      g.tableauLectureDirect.bind(g),
      g.equivalencesDirect.bind(g),
      g.fracVersDecDirect.bind(g),
      g.decVersFracDirect.bind(g),
      g.nombreMixteDirect.bind(g)
    ];
  },

  // Ponton 2 : pioche stratifiée sur les 7 approfondissements
  generateStage2() {
    const g = this.generators;
    return [
      g.grandsNombresZeros.bind(g),
      g.glissementTableauInteractif.bind(g),
      g.nombreDeJustification.bind(g),
      g.nombreDeRembourrage.bind(g),
      g.decompositionPiegeZero.bind(g),
      g.defiContrainteChiffres.bind(g),
      g.lectureDecimaleRigoureuse.bind(g),
      g.decompositionPiegeZero.bind(g)
    ];
  },

  // Réserve pour le Ponton 3 spiralaire des îles suivantes
  generateSpiralPool(count) {
    const g = this.generators;
    const fns = [
      g.grandsNombresDirect, g.tableauLectureDirect, g.equivalencesDirect,
      g.nombreMixteDirect, g.nombreDeJustification, g.nombreDeRembourrage,
      g.decompositionPiegeZero
    ];
    return App.buildStratifiedDeck(fns.map(fn => fn.bind(g)), count);
  },

  // ==========================================================================
  // PONTON 4 — LE VOYAGE : L'EXPÉDITION DES ABYSSES (5 paliers paramétrés)
  // ==========================================================================
  generateStage4() {
    const cent = MathFmt.randInt(2, 4);
    const diz = MathFmt.randInt(3, 8);
    const nbDiz = 300 + cent * 10 + diz;
    const uni = cent * 2;
    const prof = nbDiz * 10 + uni;
    const profFmt = MathFmt.formatInt(prof);

    const latEnt = MathFmt.randInt(24, 58);
    const latD = MathFmt.randInt(4, 9);
    const latCM = MathFmt.randInt(15, 85);
    const latAns = `${latEnt},${latD}${latCM}`;

    const tonEnt = MathFmt.randInt(12, 35);
    const tonC = MathFmt.randInt(2, 9);
    const tonDec = `${tonEnt},0${tonC}`;
    const quintaux = tonEnt * 100 + tonC;
    const quintauxFmt = MathFmt.formatInt(quintaux);

    const mrd = MathFmt.randInt(3, 8);
    const mil = MathFmt.randInt(14, 75);
    const cumulVal = mrd * 1e9 + mil * 1e3 + prof;
    const cumulFmt = MathFmt.formatInt(cumulVal);

    return [
      {
        id: `I1_VOY_1_${prof}`,
        skillId: 'I1_NOMBRE_DE',
        skillLabel: 'Palier 1/5 — Sonde des abysses (déduction à 3 indices)',
        storyContext: '🤿 <strong>Le Voyage — L’Expédition des Abysses (Palier 1/5) :</strong> Le sonar repère une épave à une profondeur entière <strong>P</strong> comprise entre <strong>3 000 m et 4 000 m</strong>.',
        prompt: `Retrouve la profondeur <strong>P</strong> (en mètres) sachant que :<br>• Son <strong>nombre de dizaines</strong> est égal à <span class="math-inline">${nbDiz}</span><br>• Son chiffre des <strong>unités</strong> est le double de son chiffre des <strong>centaines</strong>.`,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: 'm',
        answer: [profFmt, String(prof)],
        displayAnswer: `${profFmt} m`,
        hint: `Un nombre de dizaines égal à ${nbDiz} signifie que P commence par les chiffres ${nbDiz}. Repère le chiffre des centaines (${cent}) pour calculer son double.`,
        explanation: `P commence par <strong>${nbDiz}</strong> (centaines = ${cent}). Le double de ${cent} est <strong>${uni}</strong> → <span class="math-inline">P = <strong>${profFmt} m</strong></span>.`
      },
      {
        id: `I1_VOY_2_${latAns}`,
        skillId: 'I1_DECOMPOSITION',
        skillLabel: 'Palier 2/5 — Coordonnées de la balise',
        storyContext: '🧭 <strong>L’Expédition des Abysses (Palier 2/5) :</strong> Reconstitue la latitude décimale de la balise de remontée.',
        prompt: `Écris sous forme décimale la latitude :<br><span class="math-inline">${latEnt} + ${MathFmt.fracHtml(latD, 10)} + ${MathFmt.fracHtml(latCM, 1000)}</span>`,
        inputType: 'number',
        keypad: 'decimal',
        answer: latAns,
        displayAnswer: latAns,
        hint: `${latCM} millièmes = 0,0${latCM}.`,
        explanation: `<span class="math-inline">${latEnt} + 0,${latD} + 0,0${latCM} = <strong>${latAns}</strong></span>.`
      },
      {
        id: `I1_VOY_3_${tonDec}`,
        skillId: 'I1_FRAC_DECIMALE',
        skillLabel: 'Palier 3/5 — Cargaison d’épices (écriture mixte)',
        storyContext: `⛵ <strong>L’Expédition des Abysses (Palier 3/5) :</strong> Le manifeste indique une cargaison de <span class="math-inline">${tonEnt} + ${MathFmt.fracHtml(tonC, 100)}</span> tonnes de clous de girofle.`,
        prompt: 'Écris cette masse en écriture décimale (en tonnes) :',
        inputType: 'number',
        keypad: 'decimal',
        unitSuffix: 't',
        answer: tonDec,
        displayAnswer: `${tonDec} t`,
        hint: `${tonC} centièmes s'écrit 0,0${tonC} (n'oublie pas le 0 aux dixièmes).`,
        explanation: `<span class="math-inline">${tonEnt} + 0,0${tonC} = <strong>${tonDec} t</strong></span>.`
      },
      {
        id: `I1_VOY_4_${quintaux}`,
        skillId: 'I1_NOMBRE_DE',
        skillLabel: 'Palier 4/5 — Conversion de la cargaison en centièmes de tonne',
        storyContext: `⚖️ <strong>L’Expédition des Abysses (Palier 4/5) :</strong> La cargaison pèse donc <span class="math-inline">${tonDec} tonnes</span>.`,
        prompt: `Sachant qu'un sac pèse <strong>un centième de tonne</strong> (<span class="math-inline">0,01 t</span>), combien de sacs (<strong>nombre de centièmes</strong>) contient cette cargaison ?`,
        inputType: 'number',
        keypad: 'number',
        answer: [String(quintaux), quintauxFmt],
        displayAnswer: quintauxFmt,
        hint: `Lis le nombre entier formé jusqu'au rang des centièmes dans ${tonDec}.`,
        explanation: `<span class="math-inline">${tonDec} = ${MathFmt.fracHtml(quintaux, 100)}</span> : il y a <strong>${quintauxFmt}</strong> sacs.`
      },
      {
        id: `I1_VOY_5_${cumulVal}`,
        skillId: 'I1_GRANDS_NOMBRES',
        skillLabel: 'Palier 5/5 — Distance cumulée du navire',
        storyContext: `📜 <strong>L’Expédition des Abysses (Palier 5/5) :</strong> Additionne les <span class="math-inline">${profFmt} m</span> de plongée aux <span class="math-inline">${mrd} milliards ${mil} mille mètres</span> déjà parcourus.`,
        prompt: 'Écris cette distance totale en chiffres en séparant correctement les classes :',
        inputType: 'number',
        keypad: 'number',
        unitSuffix: 'm',
        answer: [cumulFmt, String(cumulVal)],
        displayAnswer: `${cumulFmt} m`,
        hint: 'Il n’y a aucun million : écris 000 dans la classe des millions !',
        explanation: `${mrd} milliards | 000 millions | 0${mil} mille | ${String(prof).slice(-3)} unités → <strong>${cumulFmt} m</strong>.`
      }
    ];
  },

  // ==========================================================================
  // ÉPREUVE 5 (BONUS) — L'ÉNIGME DU PIRATE EN 2 ACTES (Carte -> Code)
  // Acte I : 3 essais sur carte interactive (14 balises)
  // Acte II : 3 essais sur pavé numérique (code à 5 chiffres)
  // ==========================================================================
  generateStage5() {
    const A = MathFmt.pick([2, 4, 6, 8]); // pair pour que E = A / 2 soit entier
    const B = MathFmt.randInt(1, 8);
    const C = MathFmt.randInt(1, 9);
    let k = MathFmt.randInt(1, 9);
    if (k === C) k = (C % 9) + 1;
    const D = MathFmt.randInt(1, 9);
    const E = A / 2;
    const S = A + B + C + D + E;

    const targetWhole = `${A}${B}`;
    const decVal = `${A}${B},${C}${D}${E}`;
    const code = `${A}${B}${C}${D}${E}`;

    // Génération de 14 balises sur la carte dont exactement une correspond à targetWhole
    const distractors = new Set();
    distractors.add(`${B}${A}`); // inversion dizaines/unités
    distractors.add(`${A}${B + 1}`); // borne supérieure
    distractors.add(`${A}${Math.max(0, B - 1)}`); // borne inférieure
    while (distractors.size < 13) {
      const cand = `${MathFmt.randInt(1, 9)}${MathFmt.randInt(0, 9)}`;
      if (cand !== targetWhole) distractors.add(cand);
    }
    const allMarkers = MathFmt.shuffle([targetWhole, ...Array.from(distractors)]);

    // Coordonnées réparties sur la carte SVG (560 x 290)
    const coords = [
      [65, 55], [175, 45], [295, 52], [415, 48], [500, 68],
      [85, 145], [205, 135], [335, 148], [465, 142],
      [60, 235], [170, 245], [285, 232], [395, 245], [505, 228]
    ];

    let mapSvg = `<svg viewBox="0 0 560 290" width="100%" style="max-width:560px; background:#E0F2FE; border-radius:10px;" xmlns="http://www.w3.org/2000/svg">`;
    mapSvg += `<path d="M 30 95 Q 150 80 280 95 T 530 95" fill="none" stroke="#7DD3FC" stroke-width="2"/>`;
    mapSvg += `<path d="M 30 190 Q 150 175 280 190 T 530 190" fill="none" stroke="#7DD3FC" stroke-width="2"/>`;
    allMarkers.forEach((lbl, idx) => {
      const [cx, cy] = coords[idx];
      mapSvg += `<g>
        <ellipse cx="${cx}" cy="${cy + 4}" rx="22" ry="12" fill="#FDE68A" stroke="#B45309" stroke-width="1.2"/>
        <ellipse cx="${cx}" cy="${cy}" rx="17" ry="9" fill="#4ADE80"/>
        <text x="${cx}" y="${cy + 26}" text-anchor="middle" font-family="Lexend, sans-serif" font-size="13" font-weight="800" fill="#132A3E">Îlot ${lbl}</text>
        <circle class="geo-target-ring" cx="${cx}" cy="${cy}" r="18" fill="rgba(245,158,11,0.12)" stroke="#D97706" stroke-width="1.5" stroke-dasharray="3,2"
          style="cursor:pointer" onclick="SVGTools._selectGeoTarget(this, '${lbl}', 'Îlot ${lbl}')"/>
      </g>`;
    });
    mapSvg += `</svg>`;

    return [
      // ACTE I — LA CARTE (3 essais)
      {
        id: `I1_PIR_ACT1_${targetWhole}`,
        skillId: 'I1_NOMBRE_DE',
        skillLabel: 'Énigme du Pirate · Acte I : Localiser le trésor sur la carte',
        storyContext: '🏴‍☠️ <strong>Le Coffre de Barberousse — Acte I : La Carte (3 essais) :</strong> Le parchemin indique que le coffre est enterré sur l’îlot dont le repère correspond à la <strong>partie entière</strong> du nombre mystère <span class="math-inline">A B,C D E</span>.',
        prompt: `Analyse les deux premiers indices et <strong>clique sur le bon îlot</strong> sur la carte :<br>
          <strong>• Indice 1 :</strong> Le <strong>nombre de dizaines</strong> du nombre mystère est égal à <strong>${A}</strong>.<br>
          <strong>• Indice 2 :</strong> Le nombre mystère vérifie l’encadrement : <span class="math-inline">${A}${B} &lt; A B,C D E &lt; ${A}${B + 1}</span>.`,
        svgHtml: mapSvg,
        inputType: 'interactive',
        answer: targetWhole,
        displayAnswer: `Îlot ${targetWhole}`,
        hint: `Un nombre compris strictement entre ${A}${B} et ${A}${B + 1} commence forcément par ${A}${B}.`,
        progressiveHints: [
          `L'encadrement <span class="math-inline">${A}${B} &lt; A B,C D E &lt; ${A}${B + 1}</span> bloque la partie entière : le chiffre des dizaines est <strong>${A}</strong> et celui des unités est <strong>${B}</strong>.`,
          `Clique directement sur l'<strong>Îlot ${targetWhole}</strong> sur la carte puis appuie sur « Valider ma réponse ».`
        ],
        explanation: `Comme <span class="math-inline">${A}${B} &lt; A B,C D E &lt; ${A}${B + 1}</span>, la partie entière est <strong>${targetWhole}</strong> (soit <strong>A = ${A}</strong> et <strong>B = ${B}</strong>). Le coffre se trouve bien sur l’<strong>Îlot ${targetWhole}</strong> !`
      },
      // ACTE II — LE CODE DU COFFRE (3 essais)
      {
        id: `I1_PIR_ACT2_${code}`,
        skillId: 'I1_DECOMPOSITION',
        skillLabel: 'Énigme du Pirate · Acte II : Déchiffrer le code à 5 chiffres',
        storyContext: `💰 <strong>Le Coffre de Barberousse — Acte II : La Serrure (3 essais) :</strong> Tu as déterré le coffre sur l’<strong>Îlot ${targetWhole}</strong> (tu sais donc déjà que <strong>A = ${A}</strong> et <strong>B = ${B}</strong>) !`,
        prompt: `Résous les 3 derniers indices sur ton ardoise pour trouver les chiffres décimaux <strong>C</strong>, <strong>D</strong>, <strong>E</strong> et saisis le <strong>code complet à 5 chiffres (ABCDE)</strong> :<br>
          <strong>• Indice 3 :</strong> Le chiffre des dixièmes <strong>C</strong> vérifie : ${MathFmt.fracHtml('C', 10)} + ${MathFmt.fracHtml(k, 100)} = <span class="math-inline">0,${C}${k}</span>.<br>
          <strong>• Indice 4 :</strong> Le chiffre des millièmes <strong>E</strong> est égal à la moitié du chiffre des dizaines <strong>A</strong>.<br>
          <strong>• Indice 5 :</strong> La somme des cinq chiffres (<span class="math-inline">A + B + C + D + E</span>) est égale à <strong>${S}</strong>.`,
        inputType: 'number',
        keypad: 'number',
        answer: [code, decVal],
        displayAnswer: `${code} (nombre ${decVal})`,
        hint: `Dans 0,${C}${k}, le premier chiffre après la virgule est C. Calcule ensuite E = ${A} ÷ 2, puis utilise la somme ${S} pour trouver D.`,
        progressiveHints: [
          `• Indice 3 : <span class="math-inline">0,${C}${k} = ${C}/10 + ${k}/100</span> → <strong>C = ${C}</strong>.<br>• Indice 4 : <span class="math-inline">E = ${A} ÷ 2 = <strong>${E}</strong></span>.`,
          `Tu connais déjà <strong>A=${A}</strong>, <strong>B=${B}</strong>, <strong>C=${C}</strong> et <strong>E=${E}</strong>. Calcule <span class="math-inline">D = ${S} − (${A} + ${B} + ${C} + ${E})</span> puis accole les 5 chiffres !`
        ],
        explanation: `• <strong>C = ${C}</strong> (dixièmes de 0,${C}${k})<br>
          • <strong>E = ${A} ÷ 2 = ${E}</strong> (moitié des dizaines)<br>
          • <strong>D = ${S} − (${A} + ${B} + ${C} + ${E}) = ${D}</strong><br>
          Le nombre mystère est <strong>${decVal}</strong> et le code du coffre est <strong>${code}</strong> !`
      }
    ];
  }
};
