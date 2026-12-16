/**
 * ============================================================================
 * ÎLE 1 — NOMBRES ENTIERS ET DÉCIMAUX (1/2)
 * Programme 6ème (Cycle 3) — Standard V3 : Pioche stratifiée, Fiche Méthode,
 * Coups de pouce progressifs (2 niveaux), Ponton 4 (Choisir / Écrire / Réaliser)
 * et Énigme du Pirate en 2 actes (Carte 16 îlots -> Cadenas 5 chiffres).
 * ============================================================================
 */
window.ISLANDS_DATA[1] = {
  voyageTitle: "L'Expédition des Abysses et le Manifeste de Zanzibar",
  pirateTitle: "Le Coffre de Barberousse : Acte I, localise l'îlot sur la carte (3 coups de pelle) ; Acte II, déchiffre le code à 5 chiffres (3 essais).",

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
    // PONTON 1 — AUTOMATISMES DIRECTS (Minuteur souple 08:00, sans coup de pouce)
    // ========================================================================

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
        explanation: `• Milliards : <strong>${mrd}</strong> | Millions : <strong>${mln}</strong> | Mille : <strong>${mil}</strong> | Unités : <strong>${uni}</strong>.<br>On écrit : <strong>${formatted}</strong>.`,
        diagnose(raw) {
          if (raw.replace(/\s+/g, '') === String(val) && !raw.includes(' ')) {
            return 'Les chiffres sont exacts, mais pense à séparer chaque classe de 3 chiffres par un espace pour respecter la convention du cours.';
          }
          return null;
        }
      };
    },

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

    equivalencesDirect() {
      const den = MathFmt.pick([10, 100, 1000]);
      const num = MathFmt.randInt(1, 9);
      const ans = MathFmt.formatDec(num / den);

      return {
        id: `I1_P1_EQ_${num}_${den}`,
        skillId: 'I1_EQUIVALENCES_AUTO',
        skillLabel: 'Restituer les équivalences d’unités de numération',
        prompt: `Donne l'écriture décimale (à virgule) de la fraction : ${MathFmt.fracHtml(num, den)}`,
        inputType: 'number',
        keypad: 'decimal',
        answer: ans,
        displayAnswer: ans,
        explanation: `${MathFmt.fracHtml(num, den)} = ${num} × ${MathFmt.formatDec(1 / den)} = <strong>${ans}</strong>.`
      };
    },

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
        explanation: `${MathFmt.fracHtml(num, den)} = <strong>${ans}</strong>.`
      };
    },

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
        explanation: `Dans <span class="math-inline">${decStr}</span>, le dernier chiffre est au rang des ${den === 10 ? 'dixièmes' : 'centièmes'} : ${MathFmt.fracHtml(num, den)} (<strong>${num}/${den}</strong>).`
      };
    },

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
        explanation: `<span class="math-inline">${ent} + ${MathFmt.formatDec(num / den)} = <strong>${ans}</strong></span>.`
      };
    },

    // ========================================================================
    // PONTON 2 — APPROFONDISSEMENT & PIÈGES (2 coups de pouce progressifs)
    // ========================================================================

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
        hints: [
          'Chaque classe (millions, mille, unités) doit obligatoirement contenir 3 chiffres : complète les cases vides avec des zéros à gauche.',
          `Écris ${mln} millions sous la forme <strong>00${mln}</strong>, ${mil} mille sous la forme <strong>00${mil}</strong> et ${uni} unités sous la forme <strong>0${uni}</strong>.`
        ],
        explanation: `En complétant chaque tranche à 3 chiffres : <strong>${formatted}</strong>.`,
        diagnose(raw) {
          if (raw.replace(/\s+/g, '').length < String(val).length) {
            return 'Il manque des zéros intercalés ! Chaque classe (millions, mille, unités) doit obligatoirement comporter 3 chiffres.';
          }
          return null;
        }
      };
    },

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
        hints: [
          isMul10
            ? 'Multiplier par 10 donne un nombre 10 fois plus grand : chaque chiffre change de rang.'
            : 'Multiplier par 0,1 (diviser par 10) donne un nombre 10 fois plus petit : chaque chiffre change de rang.',
          isMul10
            ? 'Clique une fois sur <strong>◀ Décaler à gauche (×10)</strong> pour faire glisser tous les chiffres d’une colonne vers la gauche.'
            : 'Clique une fois sur <strong>▶ Décaler à droite (÷10)</strong> pour faire glisser tous les chiffres d’une colonne vers la droite.'
        ],
        explanation: `La virgule reste fixe et tous les chiffres se décalent d’un rang vers ${isMul10 ? 'la gauche' : 'la droite'} : on obtient <strong>${ansStr}</strong>.`
      };
    },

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
        hints: [
          `Soustrais d'abord le reste ${r} : on cherche combien de paquets de 100 forment ${MathFmt.formatInt(q * 100)}.`,
          `Dans le tableau de numération, lis le nombre entier formé depuis la gauche jusqu'à la colonne des centaines de ${nFmt}.`
        ],
        explanation: `<span class="math-inline">${nFmt} = (<strong>${q}</strong> × 100) + ${r}</span> : il y a donc <strong>${q}</strong> centaines.`,
        diagnose(raw) {
          if (raw.trim() === digitCent) {
            return `Attention : <strong>${digitCent}</strong> est seulement le <em>chiffre</em> des centaines ! Les ${Math.floor(n / 1000)} milliers contiennent aussi ${Math.floor(n / 1000) * 10} centaines.`;
          }
          return null;
        }
      };
    },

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
        hints: [
          `Ajoute des zéros utiles à droite de ${numStr} pour afficher les trois rangs après la virgule (dixièmes, centièmes, millièmes).`,
          `Écris <span class="math-inline">${numStr} = ${numStr}00</span>, puis lis le nombre entier de millièmes sans la virgule.`
        ],
        explanation: `<span class="math-inline">${numStr} = ${numStr}00 = ${MathFmt.fracHtml(ans, 1000)}</span> : il contient <strong>${ansFmt} millièmes</strong>.`,
        diagnose(raw) {
          if (raw.replace(/\s+/g, '') === `${u}${d}`) {
            return `${u}${d} est le nombre de <em>dixièmes</em> ! Pour trouver le nombre de <em>millièmes</em>, complète jusqu'au 3e rang après la virgule (${numStr}00 → ${ansFmt}).`;
          }
          return null;
        }
      };
    },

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
        hints: [
          'Classe les termes par rang : partie entière, puis dixièmes (/10), centièmes (/100) et millièmes (/1000).',
          `Il n’y a aucune fraction sur 100 : écris un <strong>0</strong> au rang des centièmes entre ${d1} et ${d3}.`
        ],
        explanation: `${ent} unité${ent > 1 ? 's' : ''} + ${d1} dixième${d1 > 1 ? 's' : ''} + <strong>0 centième</strong> + ${d3} millième${d3 > 1 ? 's' : ''} = <strong>${ansStr}</strong>.`,
        diagnose(raw) {
          if (raw.trim() === `${ent},${d1}${d3}`) {
            return `Tu as collé le ${d1} et le ${d3} ! Comme ${d3} est sur 1 000 (millièmes), il faut intercaler un <strong>0</strong> aux centièmes : <strong>${ansStr}</strong>.`;
          }
          return null;
        }
      };
    },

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
        hints: [
          'Pour qu’un nombre entier soit impair, son dernier chiffre (aux unités) doit être impair (1, 3, 5, 7 ou 9).',
          `Réserve le plus petit chiffre impair (<strong>${minOdd}</strong>) pour le rang des unités, puis range les 5 autres chiffres du plus grand au plus petit.`
        ],
        explanation: `On place le plus petit chiffre impair (<strong>${minOdd}</strong>) aux unités, puis on classe les autres par ordre décroissant : <strong>${ansFmt}</strong>.`
      };
    },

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
        hints: [
          'Compte le nombre de chiffres après la virgule pour connaître le rang du dernier chiffre.',
          'Il y a 3 chiffres après la virgule : le dernier chiffre est au rang des <strong>millièmes</strong>.'
        ],
        explanation: `Comme le dernier chiffre (${d3}) est au rang des millièmes, <span class="math-inline">${numStr}</span> se lit : <strong>${right}</strong>.`
      };
    }
  },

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
  // PONTON 4 — LE VOYAGE : PROBLÈME CHAÎNÉ AVEC MANIFESTE & 3 MODALITÉS
  // (Choisir le calcul / Réaliser le calcul affiché / Écrire le calcul)
  // ==========================================================================
  generateStage4() {
    // Données paramétrées cohérentes sur les 5 paliers
    const cent = MathFmt.randInt(2, 4);
    const diz = MathFmt.randInt(3, 8);
    const nbDiz = 300 + cent * 10 + diz; // ex: 346
    const uni = cent * 2;                // double des centaines -> ex: 8
    const prof = nbDiz * 10 + uni;       // ex: 3468
    const profFmt = MathFmt.formatInt(prof);

    const tonEnt = MathFmt.randInt(12, 24);
    const tonC = MathFmt.randInt(2, 9);
    const quintaux = tonEnt * 100 + tonC; // nb de sacs de 0,01 t -> ex: 1408
    const quintauxFmt = MathFmt.formatInt(quintaux);

    const extraBoxes = MathFmt.randInt(2, 6); // caisses de 100 sacs ajoutées à l'escale
    const crewCount = MathFmt.randInt(22, 34); // donnée parasite 1
    const capDeg = MathFmt.randInt(115, 245);  // donnée parasite 2

    const mrd = MathFmt.randInt(3, 8);
    const mil = MathFmt.randInt(14, 75);
    const cumulVal = mrd * 1e9 + mil * 1e3 + prof;
    const cumulFmt = MathFmt.formatInt(cumulVal);

    const manifestCard = `
      <div style="background:#FFFBEB; border:1.5px solid #D97706; border-radius:10px; padding:10px 12px; margin:8px 0; font-size:0.9rem; color:#132A3E;">
        <strong>📋 Manifeste de bord — Navire <em>L'Astrolabe</em> :</strong><br>
        • Équipage : <strong>${crewCount} marins</strong> &nbsp;|&nbsp; Cap magnétique : <strong>${capDeg}°</strong><br>
        • Sonde de l'épave <strong>P</strong> : comprise entre <strong>3 000 m et 4 000 m</strong> (nombre de dizaines : <strong>${nbDiz}</strong> ; unités = double des centaines)<br>
        • Cargaison d'épices : <strong>${tonEnt} + ${tonC}/100 tonnes</strong> (1 sac pèse <strong>0,01 t</strong>, soit 1 centième de tonne)
      </div>
    `;

    const rightChoiceP2 = `${tonEnt} × 100 + ${tonC}`;

    return [
      // PALIER 1 : Tri de données parasites et déduction numérique
      {
        id: `I1_VOY_1_${prof}`,
        skillId: 'I1_NOMBRE_DE',
        skillLabel: 'Palier 1/5 — Déduire la profondeur P depuis le manifeste',
        storyContext: '🤿 <strong>Le Voyage — L’Expédition des Abysses (Palier 1/5) :</strong> Lis le manifeste de bord et sélectionne uniquement les indices utiles.',
        prompt: `${manifestCard}Quelle est la profondeur exacte <strong>P</strong> (en mètres) de l'épave ?`,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: 'm',
        answer: [profFmt, String(prof)],
        displayAnswer: `${profFmt} m`,
        hints: [
          `Ignore le nombre de marins (${crewCount}) et le cap (${capDeg}°) : utilise uniquement le nombre de dizaines (${nbDiz}) et le chiffre des centaines.`,
          `Un nombre de dizaines égal à ${nbDiz} signifie que P commence par <strong>${nbDiz}</strong> (centaines = ${cent}). Ajoute aux unités le double de ${cent} (${uni}).`
        ],
        explanation: `P commence par <strong>${nbDiz}</strong> (centaines = ${cent}). Le double de ${cent} est <strong>${uni}</strong> → <span class="math-inline">P = <strong>${profFmt} m</strong></span>.`
      },

      // PALIER 2 : Modalité A — CHOISIR LE BON CALCUL
      {
        id: `I1_VOY_2_${quintaux}`,
        skillId: 'I1_NOMBRE_DE',
        skillLabel: 'Palier 2/5 — Choisir le bon calcul (modélisation)',
        storyContext: '📦 <strong>L’Expédition des Abysses (Palier 2/5) :</strong> On veut connaître le <strong>nombre total de sacs</strong> de <span class="math-inline">0,01 t</span> contenus dans la cargaison d’épices (<span class="math-inline">' + tonEnt + ' + ' + tonC + '/100 t</span>).',
        prompt: `${manifestCard}Parmi ces quatre expressions, <strong>choisis le bon calcul</strong> qui donne le nombre total de sacs (en centièmes de tonne) :`,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          rightChoiceP2,
          `${tonEnt} × 10 + ${tonC}`,
          `${tonEnt} × 100 + ${tonC} × ${crewCount}`,
          `(${tonEnt} + ${tonC}) × 100`
        ]),
        answer: rightChoiceP2,
        displayAnswer: rightChoiceP2,
        hints: [
          'Dans 1 tonne, il y a 100 centièmes de tonne (100 sacs). Ne tiens pas compte du nombre de marins.',
          `Convertis les <strong>${tonEnt} tonnes</strong> en centièmes (<span class="math-inline">${tonEnt} × 100</span>), puis ajoute les <strong>${tonC} centièmes</strong> déjà donnés.`
        ],
        explanation: `Chaque tonne contient <strong>100 centièmes</strong> : les ${tonEnt} tonnes donnent <span class="math-inline">${tonEnt} × 100</span> sacs, auxquels on ajoute les ${tonC} sacs de ${tonC}/100 t → <span class="math-inline"><strong>${rightChoiceP2}</strong></span>.`
      },

      // PALIER 3 : Modalité C — RÉALISER LE CALCUL AFFICHÉ
      {
        id: `I1_VOY_3_${quintaux}_CALC`,
        skillId: 'I1_NOMBRE_DE',
        skillLabel: 'Palier 3/5 — Réaliser le calcul affiché',
        storyContext: '⚖️ <strong>L’Expédition des Abysses (Palier 3/5) :</strong> Le calcul validé à l’étape précédente s’affiche ci-dessous.',
        prompt: `Calcule l'expression affichée pour obtenir le nombre de sacs déjà chargés en cale :<br><span class="math-inline">${rightChoiceP2} = ?</span>`,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: 'sacs',
        answer: [String(quintaux), quintauxFmt],
        displayAnswer: `${quintauxFmt} sacs`,
        hints: [
          `Commence par la multiplication <span class="math-inline">${tonEnt} × 100</span> (ajoute deux zéros à droite de ${tonEnt}).`,
          `<span class="math-inline">${tonEnt * 100} + ${tonC} = <strong>${quintauxFmt}</strong></span>.`
        ],
        explanation: `<span class="math-inline">${tonEnt} × 100 + ${tonC} = ${tonEnt * 100} + ${tonC} = <strong>${quintauxFmt} sacs</strong></span>.`
      },

      // PALIER 4 : Modalité B — ÉCRIRE LE CALCUL À FAIRE
      {
        id: `I1_VOY_4_${quintaux}_${extraBoxes}`,
        skillId: 'I1_DECOMPOSITION',
        skillLabel: 'Palier 4/5 — Écrire le calcul à faire (modélisation)',
        storyContext: `⚓ <strong>L’Expédition des Abysses (Palier 4/5) :</strong> La cale contient maintenant <strong>${quintauxFmt} sacs</strong>. À l’escale de Zanzibar, on charge en plus <strong>${extraBoxes} grandes caisses</strong> contenant chacune <strong>100 sacs</strong>.`,
        prompt: `<strong>Écris le calcul à faire</strong> (avec les signes opératoires, sans le calculer) pour trouver le <strong>nouveau nombre total de sacs</strong> à bord :`,
        inputType: 'expression',
        keypad: 'expression',
        mustContain: [String(quintaux), String(extraBoxes), '100'],
        answer: `${quintaux} + ${extraBoxes} × 100`,
        displayAnswer: `${quintauxFmt} + ${extraBoxes} × 100`,
        hints: [
          `Utilise les touches <strong>+</strong> et <strong>×</strong> du pavé : pars des ${quintauxFmt} sacs déjà en cale et ajoute le contenu des ${extraBoxes} caisses.`,
          `Chaque caisse contient 100 sacs (<span class="math-inline">${extraBoxes} × 100</span>). Écris : <span class="math-inline">${quintaux} + ${extraBoxes} × 100</span>.`
        ],
        explanation: `Aux <strong>${quintauxFmt}</strong> sacs en cale, on ajoute <span class="math-inline">${extraBoxes} × 100</span> sacs : le calcul à écrire est <span class="math-inline"><strong>${quintauxFmt} + ${extraBoxes} × 100</strong></span>.`
      },

      // PALIER 5 : Modalité C — RÉALISER LE CALCUL AFFICHÉ (Grands nombres)
      {
        id: `I1_VOY_5_${cumulVal}`,
        skillId: 'I1_GRANDS_NOMBRES',
        skillLabel: 'Palier 5/5 — Réaliser le calcul de distance cumulée',
        storyContext: `📜 <strong>L’Expédition des Abysses (Palier 5/5) :</strong> Pour clore le journal de bord, effectue le calcul de la distance totale parcourue par la flotte (en mètres).`,
        prompt: `Réalise le calcul affiché et écris le résultat en séparant les classes par un espace :<br><span class="math-inline">${mrd} × 1 000 000 000 + ${mil} × 1 000 + ${prof} = ?</span>`,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: 'm',
        answer: [cumulFmt, String(cumulVal)],
        displayAnswer: `${cumulFmt} m`,
        hints: [
          `Repère chaque classe : ${mrd} milliards, aucun million, ${mil} mille et ${prof} unités.`,
          `Comme il n’y a aucun million, écris <strong>000</strong> dans la classe des millions et <strong>0${mil}</strong> dans celle des mille.`
        ],
        explanation: `${mrd} milliards | 000 millions | 0${mil} mille | ${String(prof).slice(-3)} unités → <strong>${cumulFmt} m</strong>.`
      }
    ];
  },

  // ==========================================================================
  // ÉPREUVE 5 (BONUS) — L'ÉNIGME DU PIRATE EN 2 ACTES (16 îlots -> Cadenas)
  // ==========================================================================
  generateStage5() {
    const A = MathFmt.pick([2, 4, 6, 8]);
    let B = MathFmt.randInt(1, 8);
    if (B === A) B = (A % 8) + 1;
    const C = MathFmt.randInt(1, 9);
    let D = MathFmt.randInt(1, 9);
    if (D === C) D = (C % 9) + 1;
    const E = A / 2;
    const decSum = C + D + E;

    const targetDec = `${A}${B},${C}${D}${E}`;
    const hundredthsCount = `${A}${B}${C}${D}`;
    const doubleThousandths = String(E * 2);
    const code = `${hundredthsCount}${doubleThousandths}`;

    const trapMap = {};
    const addTrap = (valStr, diagMsg) => {
      if (valStr !== targetDec && !trapMap[valStr]) trapMap[valStr] = diagMsg;
    };

    const wrongD = (D % 9) + 1;
    const wrongC = (C % 9) + 1;
    const wrongE = (E % 9) + 1;

    addTrap(`${A}${B},${C}${wrongD}${E}`, `Cet îlot a bien ${C} dixième${C > 1 ? 's' : ''} et ${E} millième${E > 1 ? 's' : ''}, mais la somme de ses 3 chiffres décimaux (${C} + ${wrongD} + ${E} = ${C + wrongD + E}) ne vaut pas ${decSum} !`);
    addTrap(`${A}${B},${C}0${E}`, `Ici le chiffre des centièmes vaut 0 : la somme de la partie décimale vaut ${C + E} au lieu de ${decSum}.`);
    addTrap(`${A}${B},0${C}${E}`, `Attention : dans ${A}${B},0${C}${E}, le chiffre ${C} est au rang des centièmes et non des dixièmes !`);
    addTrap(`${A}${B},${E}${D}${C}`, `Tu as inversé le chiffre des dixièmes (${C}) et celui des millièmes (${E}) !`);
    addTrap(`${B}${A},${C}${D}${E}`, `Regarde la partie entière : ici le nombre de dizaines vaut ${B} (nombre ${B}${A}), alors qu'on cherche ${A} dizaines !`);
    addTrap(`${A}${B + 1},${C}${D}${E}`, `Ce nombre dépasse ${A}${B + 1} : il ne respecte pas l'encadrement ${A}${B} < N < ${A}${B + 1}.`);
    addTrap(`${A}${Math.max(0, B - 1)},${C}${D}${E}`, `Ce nombre est plus petit que ${A}${B} : il n'est pas compris entre ${A}${B} et ${A}${B + 1}.`);
    addTrap(`${A}${B},${wrongC}${D}${E}`, `Le chiffre des dixièmes de cet îlot est ${wrongC} au lieu de ${C}.`);
    addTrap(`${A}${B},${C}${D}${wrongE}`, `Le chiffre des millièmes de cet îlot est ${wrongE} au lieu de ${E}.`);
    addTrap(`${A}${B},${C}${E}`, `Il n'y a pas de chiffre des millièmes ici (le dernier chiffre ${E} est au rang des centièmes).`);

    while (Object.keys(trapMap).length < 15) {
      const rB = MathFmt.randInt(1, 9);
      const rC = MathFmt.randInt(1, 9);
      const rD = MathFmt.randInt(0, 9);
      const rE = MathFmt.randInt(1, 9);
      addTrap(`${A}${rB},${rC}${rD}${rE}`, `Vérifie les 3 indices sur ton ardoise : partie entière ${A}${B}, ${C} dixième${C > 1 ? 's' : ''}, ${E} millième${E > 1 ? 's' : ''} et somme décimale égale à ${decSum}.`);
    }

    const allLabels = MathFmt.shuffle([targetDec, ...Object.keys(trapMap).slice(0, 15)]);
    const coords = [
      [78, 56],  [215, 48], [365, 54], [510, 62],
      [68, 134], [202, 126],[345, 136],[492, 130],
      [82, 212], [225, 206],[375, 214],[515, 208],
      [74, 286], [210, 282],[358, 288],[498, 284]
    ];

    const targets = allLabels.map((lbl, idx) => ({
      id: lbl,
      label: lbl,
      display: `Îlot ${lbl}`,
      x: coords[idx][0],
      y: coords[idx][1]
    }));

    const mapSvg = SVGTools.treasureMap({ width: 600, height: 340, targets });

    return [
      {
        id: `I1_PIR_ACT1_${targetDec}`,
        skillId: 'I1_DECOMPOSITION',
        skillLabel: 'Énigme du Pirate · Acte I : Triangulation sur la carte (16 îlots)',
        storyContext: '🏴‍☠️ <strong>Le Coffre de Barberousse — Acte I : La Carte (3 coups de pelle) :</strong> Le trésor est enfoui sur l’un des 16 îlots ci-dessous. Élimine les faux îlots sur ton <strong>ardoise</strong> avant de creuser !',
        prompt: `Trouve le nombre décimal mystère <strong>N</strong> et <strong>clique sur le bon îlot</strong> :<br>
          <strong>• Indice 1 :</strong> Le <strong>nombre de dizaines</strong> de N est <strong>${A}</strong> et <span class="math-inline">${A}${B} &lt; N &lt; ${A}${B + 1}</span>.<br>
          <strong>• Indice 2 :</strong> Sa partie décimale contient exactement ${MathFmt.fracHtml(C, 10)} et ${MathFmt.fracHtml(E, 1000)}.<br>
          <strong>• Indice 3 :</strong> La somme des <strong>trois chiffres de sa partie décimale</strong> est égale à <strong>${decSum}</strong>.`,
        svgHtml: mapSvg,
        inputType: 'interactive',
        answer: targetDec,
        displayAnswer: `Îlot ${targetDec}`,
        diagnoseTarget(clickedId) {
          return trapMap[clickedId] || null;
        },
        hint: `Place les 5 cases [ _ ] [ _ ] , [ _ ] [ _ ] [ _ ] sur ton ardoise : l'indice 1 donne ${A}${B}, l'indice 2 place ${C} aux dixièmes et ${E} aux millièmes.`,
        progressiveHints: [
          `On sait déjà que <span class="math-inline">N = ${A}${B},${C} _ ${E}</span>. Utilise l'indice 3 (somme des 3 chiffres après la virgule = ${decSum}) pour trouver le chiffre manquant des centièmes !`,
          `Le chiffre des centièmes vaut <span class="math-inline">${decSum} − (${C} + ${E}) = <strong>${D}</strong></span>. Clique sur l'îlot <strong>${targetDec}</strong> !`
        ],
        explanation: `• L'indice 1 donne la partie entière <strong>${A}${B}</strong>.<br>
          • L'indice 2 donne <strong>${C} dixième${C > 1 ? 's' : ''}</strong> et <strong>${E} millième${E > 1 ? 's' : ''}</strong>.<br>
          • L'indice 3 donne le chiffre des centièmes : <span class="math-inline">${decSum} − (${C} + ${E}) = <strong>${D}</strong></span>.<br>
          Le trésor est bien sur l'îlot <strong>${targetDec}</strong> !`
      },
      {
        id: `I1_PIR_ACT2_${code}`,
        skillId: 'I1_NOMBRE_DE',
        skillLabel: 'Énigme du Pirate · Acte II : Déverrouiller le cadenas à 5 chiffres',
        storyContext: `💰 <strong>Le Coffre de Barberousse — Acte II : La Serrure (3 essais) :</strong> Tu as déterré le coffre sur l'îlot <strong>${targetDec}</strong> !`,
        prompt: `Utilise le nombre <strong>${targetDec}</strong> découvert à l'Acte I pour composer le <strong>code à 5 chiffres</strong> du cadenas en accolant :<br>
          <strong>1.</strong> Le <strong>nombre entier de centièmes</strong> contenus au total dans <span class="math-inline">${targetDec}</span> ;<br>
          <strong>2.</strong> Suivi du <strong>double</strong> de son chiffre des millièmes.`,
        inputType: 'number',
        keypad: 'number',
        answer: code,
        displayAnswer: `${code} (${hundredthsCount} centièmes et double de ${E} = ${doubleThousandths})`,
        hint: `Pour trouver le nombre de centièmes dans ${targetDec}, lis le nombre entier formé jusqu'au 2e chiffre après la virgule.`,
        progressiveHints: [
          `Dans <span class="math-inline">${targetDec}</span>, il y a <strong>${hundredthsCount} centièmes</strong> au total (les 4 premiers chiffres sans la virgule).`,
          `Le chiffre des millièmes est <strong>${E}</strong>, et son double vaut <span class="math-inline">2 × ${E} = <strong>${doubleThousandths}</strong></span>. Accole <strong>${hundredthsCount}</strong> et <strong>${doubleThousandths}</strong> !`
        ],
        explanation: `• Nombre total de centièmes dans <span class="math-inline">${targetDec}</span> : <strong>${hundredthsCount}</strong>.<br>
          • Double du chiffre des millièmes (<span class="math-inline">${E} × 2</span>) : <strong>${doubleThousandths}</strong>.<br>
          • En accolant les deux résultats, le code du coffre est <strong>${code}</strong> !`
      }
    ];
  }
};
