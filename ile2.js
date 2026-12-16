/**
 * ============================================================================
 * ÎLE 2 — DROITES, SEGMENTS ET MÉDIATRICES
 * Programme 6ème (Cycle 3) — Standard V3 : Pioche stratifiée, Fiche Méthode,
 * Coups de pouce progressifs (2 niveaux), Ponton 4 (Choisir / Écrire / Réaliser)
 * et Énigme du Pirate en 2 actes (Carte Crique des Falaises -> Cadenas 4 chiffres).
 * ============================================================================
 */
window.ISLANDS_DATA[2] = {
  voyageTitle: "Le Phare d'Euclide et la Carte des Récifs",
  pirateTitle: "Les Quatre Balises : Acte I, localise le point M sur la carte (3 coups de pelle) ; Acte II, déchiffre le code à 4 chiffres (3 essais).",

  methodSheet: `
    <div style="line-height:1.7;">
      <h4 style="color:#0E7490; margin:0 0 8px;">1. Notations géométriques fondamentales</h4>
      <ul style="margin:0 0 10px; padding-left:20px;">
        <li><span class="math-inline">(AB)</span> : la <strong>droite</strong> passant par A et B (illimitée des deux côtés).</li>
        <li><span class="math-inline">[AB]</span> : le <strong>segment</strong> d’extrémités A et B (limité par A et B).</li>
        <li><span class="math-inline">[AB)</span> : la <strong>demi-droite</strong> d’origine A passant par B (bloquée en A, illimitée côté B).</li>
        <li><span class="math-inline">AB = 5 cm</span> : la <strong>longueur</strong> du segment [AB] (sans crochets ni parenthèses).</li>
        <li><span class="math-inline">M ∈ [AB]</span> : le point M appartient à [AB] &nbsp;|&nbsp; <span class="math-inline">N ∉ [AB]</span> : N n’appartient pas à [AB].</li>
      </ul>

      <h4 style="color:#0E7490; margin:14px 0 8px;">2. Rigueur géométrique et positions de droites</h4>
      <p style="margin:0 0 8px;">En géométrie, <strong>on ne se fie jamais à l’œil nu</strong> : on utilise uniquement les <strong>codages</strong> (angle droit, traits d’égalité) ou les données de l’énoncé.<br>
      <strong>Propriété :</strong> Si deux droites sont <strong>perpendiculaires à une même troisième droite</strong>, alors elles sont <strong>parallèles</strong> entre elles (<span class="math-inline">(d₁) // (d₂)</span>).</p>

      <h4 style="color:#0E7490; margin:14px 0 8px;">3. La médiatrice d’un segment</h4>
      <p style="margin:0;">La <strong>médiatrice</strong> d’un segment [AB] est la droite <strong>perpendiculaire</strong> à ce segment en son <strong>milieu</strong>.<br>
      <strong>Propriété d’équidistance :</strong> Tout point M situé sur la médiatrice de [AB] est à égale distance des extrémités : <span class="math-inline">MA = MB</span> (et réciproquement, si <span class="math-inline">MA = MB</span>, alors M appartient à la médiatrice de [AB]).</p>
    </div>
  `,

  generators: {
    // ========================================================================
    // PONTON 1 — AUTOMATISMES DIRECTS (Minuteur souple 08:00, sans coup de pouce)
    // ========================================================================

    notationVersTexteDirect() {
      const [A, B] = GeoLabels.triplet();
      const len = MathFmt.randInt(4, 12);
      const bank = [
        {
          sym: `[${A}${B}]`,
          ans: `Le segment d'extrémités ${A} et ${B}`,
          distractors: [
            `La droite passant par ${A} et ${B}`,
            `La demi-droite d'origine ${A} passant par ${B}`,
            `La longueur du segment ${A}${B}`
          ],
          expl: `Les deux crochets <span class="math-inline">[${A}${B}]</span> désignent un <strong>segment</strong> limité par ses deux extrémités ${A} et ${B}.`
        },
        {
          sym: `(${A}${B})`,
          ans: `La droite passant par ${A} et ${B}`,
          distractors: [
            `Le segment d'extrémités ${A} et ${B}`,
            `La demi-droite d'origine ${A} passant par ${B}`,
            `La demi-droite d'origine ${B} passant par ${A}`
          ],
          expl: `Les deux parenthèses <span class="math-inline">(${A}${B})</span> désignent la <strong>droite</strong> illimitée passant par ${A} et ${B}.`
        },
        {
          sym: `[${B}${A})`,
          ans: `La demi-droite d'origine ${B} passant par ${A}`,
          distractors: [
            `La demi-droite d'origine ${A} passant par ${B}`,
            `Le segment d'extrémités ${B} et ${A}`,
            `La droite passant par ${B} et ${A}`
          ],
          expl: `Le crochet est du côté de <strong>${B}</strong> (origine) et la parenthèse du côté de <strong>${A}</strong> : c’est la demi-droite d’origine ${B} passant par ${A}.`
        },
        {
          sym: `${A}${B} = ${len} cm`,
          ans: `La longueur du segment [${A}${B}] vaut ${len} cm`,
          distractors: [
            `Le segment [${A}${B}] est parallèle à ${len} cm`,
            `La droite (${A}${B}) mesure ${len} cm`,
            `Le milieu de [${A}${B}] est à ${len} cm`
          ],
          expl: `Sans crochet ni parenthèse, <span class="math-inline">${A}${B}</span> désigne un nombre : la <strong>longueur</strong> du segment [${A}${B}].`
        }
      ];
      const item = MathFmt.pick(bank);

      return {
        id: `I2_P1_N2T_${item.sym}`,
        skillId: 'I2_NOTATIONS',
        skillLabel: 'Lire et traduire les notations géométriques',
        prompt: `Que désigne l’écriture mathématique <span class="math-inline">${item.sym}</span> ?`,
        inputType: 'choice',
        choices: MathFmt.shuffle([item.ans, ...item.distractors]),
        answer: item.ans,
        displayAnswer: item.ans,
        explanation: item.expl
      };
    },

    texteVersNotationDirect() {
      const [A, B] = GeoLabels.triplet();
      const bank = [
        {
          desc: `la <strong>demi-droite d'origine ${A}</strong> passant par <strong>${B}</strong>`,
          ans: `[${A}${B})`,
          distractors: [`(${A}${B}]`, `[${A}${B}]`, `(${A}${B})`]
        },
        {
          desc: `la <strong>demi-droite d'origine ${B}</strong> passant par <strong>${A}</strong>`,
          ans: `[${B}${A})`,
          distractors: [`[${A}${B})`, `(${B}${A}]`, `[${B}${A}]`]
        },
        {
          desc: `le <strong>segment</strong> d'extrémités <strong>${A}</strong> et <strong>${B}</strong>`,
          ans: `[${A}${B}]`,
          distractors: [`(${A}${B})`, `[${A}${B})`, `${A}${B}`]
        },
        {
          desc: `la <strong>droite</strong> passant par les points <strong>${A}</strong> et <strong>${B}</strong>`,
          ans: `(${A}${B})`,
          distractors: [`[${A}${B}]`, `[${A}${B})`, `${A}${B}`]
        }
      ];
      const item = MathFmt.pick(bank);

      return {
        id: `I2_P1_T2N_${item.ans}`,
        skillId: 'I2_NOTATIONS',
        skillLabel: 'Écrire la notation géométrique adaptée',
        prompt: `Quelle est la notation mathématique correcte pour désigner ${item.desc} ?`,
        inputType: 'choice',
        choices: MathFmt.shuffle([item.ans, ...item.distractors]),
        answer: item.ans,
        displayAnswer: item.ans,
        explanation: `On écrit <span class="math-inline"><strong>${item.ans}</strong></span> (crochet = extrémité ou origine bloquée ; parenthèse = côté illimité).`
      };
    },

    symbolesRelationsDirect() {
      const [d1, d2] = MathFmt.shuffle(['(d)', '(Δ)', '(g)', '(h)']).slice(0, 2);
      const isPerp = MathFmt.randInt(0, 1) === 0;
      const ans = isPerp ? `${d1} ⊥ ${d2}` : `${d1} // ${d2}`;
      const prompt = isPerp
        ? `Comment note-t-on en mathématiques : <em>« La droite ${d1} est <strong>perpendiculaire</strong> à la droite ${d2} »</em> ?`
        : `Comment note-t-on en mathématiques : <em>« La droite ${d1} est <strong>parallèle</strong> à la droite ${d2} »</em> ?`;

      return {
        id: `I2_P1_SYM_${d1}_${d2}_${isPerp}`,
        skillId: 'I2_POSITIONS_DROITES',
        skillLabel: 'Utiliser les symboles ⊥ et //',
        prompt,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          `${d1} ⊥ ${d2}`,
          `${d1} // ${d2}`,
          `${d1} ∈ ${d2}`,
          `${d1} = ${d2}`
        ]),
        answer: ans,
        displayAnswer: ans,
        explanation: `Le symbole <strong>⊥</strong> signifie « est perpendiculaire à » et le symbole <strong>//</strong> signifie « est parallèle à » : <span class="math-inline"><strong>${ans}</strong></span>.`
      };
    },

    lectureCodageDirect() {
      const [A, I, B] = GeoLabels.triplet();
      const isMidpoint = MathFmt.randInt(0, 1) === 0;

      if (isMidpoint) {
        const svg = SVGTools.geometryFigure({
          width: 480, height: 150,
          segments: [
            { x1: 70, y1: 80, x2: 240, y2: 80, ticks: 2, noEndTicks: false },
            { x1: 240, y1: 80, x2: 410, y2: 80, ticks: 2, noEndTicks: false }
          ],
          points: [
            { x: 70, y: 80, label: A, dy: -14 },
            { x: 240, y: 80, label: I, dy: -14, color: '#0E7490' },
            { x: 410, y: 80, label: B, dy: -14 }
          ]
        });
        const ans = `Le point ${I} est le milieu du segment [${A}${B}]`;
        return {
          id: `I2_P1_COD_MID_${A}${I}${B}`,
          skillId: 'I2_MILIEU_LONGUEURS',
          skillLabel: 'Interpréter un codage d’égalité de longueurs',
          prompt: `Observe les codages sur la figure ci-dessous. Que peux-tu affirmer avec certitude ?`,
          svgHtml: svg,
          inputType: 'choice',
          choices: MathFmt.shuffle([
            ans,
            `Le point ${A} est le milieu du segment [${I}${B}]`,
            `Les droites (${A}${I}) et (${I}${B}) sont perpendiculaires`,
            `La longueur ${A}${B} vaut 2 cm`
          ]),
          answer: ans,
          displayAnswer: ans,
          explanation: `Les points ${A}, ${I}, ${B} sont alignés et les doubles traits rouges indiquent que <span class="math-inline">${A}${I} = ${I}${B}</span> : <strong>${I} est le milieu de [${A}${B}]</strong>.`
        };
      } else {
        const [d1, d2] = ['(d₁)', '(d₂)'];
        const svg = SVGTools.geometryFigure({
          width: 440, height: 220,
          lines: [
            { x1: 60, y1: 120, x2: 380, y2: 120, label: d1, labelPos: { x: 365, y: 108 } },
            { x1: 220, y1: 25, x2: 220, y2: 200, label: d2, labelPos: { x: 232, y: 40 }, color: '#0E7490' }
          ],
          rightAngles: [{ vx: 220, vy: 120, ax: 300, ay: 120, bx: 220, by: 50 }]
        });
        const ans = `${d1} ⊥ ${d2}`;
        return {
          id: `I2_P1_COD_PERP_${A}${B}`,
          skillId: 'I2_POSITIONS_DROITES',
          skillLabel: 'Interpréter un codage d’angle droit',
          prompt: `D'après le codage de la figure ci-dessous, quelle écriture est exacte ?`,
          svgHtml: svg,
          inputType: 'choice',
          choices: MathFmt.shuffle([
            `${d1} ⊥ ${d2}`,
            `${d1} // ${d2}`,
            `${d1} ∈ ${d2}`,
            `${d1} = ${d2}`
          ]),
          answer: ans,
          displayAnswer: ans,
          explanation: `Le petit carré vert code un <strong>angle droit</strong> : les droites ${d1} et ${d2} sont perpendiculaires (<span class="math-inline"><strong>${ans}</strong></span>).`
        };
      }
    },

    appartenanceDirect() {
      const [A, M, B] = GeoLabels.triplet();
      const Z = GeoLabels.otherPoint([A, M, B]);
      const askInside = MathFmt.randInt(0, 1) === 0;
      const targetPt = askInside ? M : Z;
      const ans = askInside ? `${M} ∈ [${A}${B}]` : `${Z} ∉ [${A}${B}]`;

      const svg = SVGTools.geometryFigure({
        width: 480, height: 180,
        segments: [{ x1: 80, y1: 105, x2: 400, y2: 105 }],
        points: [
          { x: 80, y: 105, label: A, dy: -14 },
          { x: 230, y: 105, label: M, dy: -14, color: '#0E7490' },
          { x: 400, y: 105, label: B, dy: -14 },
          { x: 290, y: 45, label: Z, dy: -12, color: '#DC2626' }
        ]
      });

      return {
        id: `I2_P1_APP_${A}${M}${B}_${targetPt}`,
        skillId: 'I2_APPARTENANCE',
        skillLabel: 'Utiliser les symboles ∈ et ∉',
        prompt: `Observe la figure et complète avec le bon symbole pour le point <strong>${targetPt}</strong> et le segment <span class="math-inline">[${A}${B}]</span> :`,
        svgHtml: svg,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          `${targetPt} ∈ [${A}${B}]`,
          `${targetPt} ∉ [${A}${B}]`,
          `${targetPt} // [${A}${B}]`,
          `${targetPt} ⊥ [${A}${B}]`
        ]),
        answer: ans,
        displayAnswer: ans,
        explanation: askInside
          ? `Le point <strong>${M}</strong> est situé sur le segment [${A}${B}], donc <span class="math-inline"><strong>${ans}</strong></span>.`
          : `Le point <strong>${Z}</strong> n’est pas situé sur le segment [${A}${B}], donc <span class="math-inline"><strong>${ans}</strong></span>.`
      };
    },

    calculMilieuDirect() {
      const [A, I, B] = GeoLabels.triplet();
      const findTotal = MathFmt.randInt(0, 1) === 0;
      if (findTotal) {
        const half = MathFmt.randInt(4, 15);
        const total = half * 2;
        return {
          id: `I2_P1_MIL_TOT_${A}${I}${B}_${half}`,
          skillId: 'I2_MILIEU_LONGUEURS',
          skillLabel: 'Calculer la longueur d’un segment connaissant son milieu',
          prompt: `Le point <strong>${I}</strong> est le <strong>milieu</strong> du segment <span class="math-inline">[${A}${B}]</span>.<br>Sachant que <span class="math-inline">${A}${I} = ${half} cm</span>, quelle est la longueur <span class="math-inline">${A}${B}</span> (en cm) ?`,
          inputType: 'number',
          keypad: 'number',
          unitSuffix: 'cm',
          answer: String(total),
          displayAnswer: `${total} cm`,
          explanation: `Comme ${I} est le milieu de [${A}${B}], <span class="math-inline">${A}${B} = 2 × ${A}${I} = 2 × ${half} = <strong>${total} cm</strong></span>.`
        };
      } else {
        const half = MathFmt.randInt(4, 14);
        const total = half * 2;
        return {
          id: `I2_P1_MIL_HALF_${A}${I}${B}_${total}`,
          skillId: 'I2_MILIEU_LONGUEURS',
          skillLabel: 'Calculer la moitié d’un segment grâce à son milieu',
          prompt: `Le point <strong>${I}</strong> est le <strong>milieu</strong> du segment <span class="math-inline">[${A}${B}]</span>.<br>Sachant que <span class="math-inline">${A}${B} = ${total} cm</span>, quelle est la longueur <span class="math-inline">${I}${B}</span> (en cm) ?`,
          inputType: 'number',
          keypad: 'number',
          unitSuffix: 'cm',
          answer: String(half),
          displayAnswer: `${half} cm`,
          explanation: `Comme ${I} est le milieu de [${A}${B}], <span class="math-inline">${I}${B} = ${A}${B} ÷ 2 = ${total} ÷ 2 = <strong>${half} cm</strong></span>.`
        };
      }
    },

    // ========================================================================
    // PONTON 2 — APPROFONDISSEMENT & 4 SUBTILITÉS (2 coups de pouce progressifs)
    // ========================================================================

    demiDroiteBloquee() {
      const [A, B, C] = GeoLabels.triplet();
      const svg = SVGTools.geometryFigure({
        width: 500, height: 150,
        lines: [{ x1: 45, y1: 85, x2: 455, y2: 85, color: '#64748B', dashed: true }],
        rays: [{ x1: 190, y1: 85, x2: 455, y2: 85, color: '#0284C7' }],
        points: [
          { x: 95, y: 85, label: A, dy: -14, color: '#DC2626' },
          { x: 190, y: 85, label: B, dy: -14 },
          { x: 340, y: 85, label: C, dy: -14 }
        ]
      });
      const ans = `${A} ∉ [${B}${C})`;

      return {
        id: `I2_P2_DD_${A}${B}${C}`,
        skillId: 'I2_APPARTENANCE',
        skillLabel: 'Distinguer demi-droite [BC) et droite (BC)',
        prompt: `Les points <strong>${A}, ${B}, ${C}</strong> sont alignés dans cet ordre. Complète correctement l’appartenance du point <strong>${A}</strong> à la demi-droite <span class="math-inline">[${B}${C})</span> :`,
        svgHtml: svg,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          `${A} ∉ [${B}${C})`,
          `${A} ∈ [${B}${C})`,
          `${A} ∉ (${B}${C})`,
          `${B} ∉ [${B}${C})`
        ]),
        answer: ans,
        displayAnswer: ans,
        hints: [
          `Observe le crochet dans <span class="math-inline">[${B}${C})</span> : la demi-droite démarre au point <strong>${B}</strong> et part du côté de <strong>${C}</strong>.`,
          `Le point <strong>${A}</strong> est situé avant l’origine ${B} (du côté bloqué) : il appartient à la droite (${B}${C}), mais pas à la demi-droite [${B}${C}).`
        ],
        explanation: `La demi-droite <span class="math-inline">[${B}${C})</span> a pour origine <strong>${B}</strong> et se prolonge uniquement vers <strong>${C}</strong>. Le point <strong>${A}</strong> est avant l'origine ${B}, donc <span class="math-inline"><strong>${ans}</strong></span>.`
      };
    },

    droiteIllimitee() {
      const [A, B, C] = GeoLabels.triplet();
      const svg = SVGTools.geometryFigure({
        width: 500, height: 150,
        segments: [{ x1: 110, y1: 85, x2: 310, y2: 85, noEndTicks: true, width: 3 }],
        points: [
          { x: 140, y: 85, label: A, dy: -14 },
          { x: 280, y: 85, label: B, dy: -14 },
          { x: 425, y: 85, label: C, dy: -14, color: '#0E7490' }
        ]
      });
      const ans = `${C} ∈ (${A}${B})`;

      return {
        id: `I2_P2_DRILL_${A}${B}${C}`,
        skillId: 'I2_APPARTENANCE',
        skillLabel: 'Comprendre le caractère illimité d’une droite (AB)',
        prompt: `Les points <strong>${A}, ${B}, ${C}</strong> sont alignés, mais le trait noir dessiné s'arrête avant ${C}. Quelle affirmation est vraie ?`,
        svgHtml: svg,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          `${C} ∈ (${A}${B})`,
          `${C} ∉ (${A}${B})`,
          `${C} ∈ [${A}${B}]`,
          `${C} ∈ [${B}${A})`
        ]),
        answer: ans,
        displayAnswer: ans,
        hints: [
          `Les parenthèses dans <span class="math-inline">(${A}${B})</span> indiquent une <strong>droite</strong>, et non un segment.`,
          'Une droite est infinie des deux côtés : même si le dessinateur a arrêté son trait, la droite continue jusqu’à C.'
        ],
        explanation: `Une droite est <strong>illimitée</strong> : même si le trait s'arrête sur la feuille, tous les points alignés avec ${A} et ${B} appartiennent à la droite (${A}${B}). Donc <span class="math-inline"><strong>${ans}</strong></span>.`
      };
    },

    oeilNuTrompeur() {
      const svg = SVGTools.geometryFigure({
        width: 500, height: 220,
        lines: [
          // Paire 1 : 86° sans codage (piège visuel)
          { x1: 40, y1: 130, x2: 220, y2: 130, label: '(d₁)', labelPos: { x: 205, y: 118 } },
          { x1: 125, y1: 30, x2: 136, y2: 200, label: '(d₂)', labelPos: { x: 144, y: 45 } },
          // Paire 2 : inclinée mais codée perpendiculaire
          { x1: 270, y1: 170, x2: 450, y2: 80, label: '(d₃)', labelPos: { x: 435, y: 72 }, color: '#0E7490' },
          { x1: 315, y1: 45, x2: 405, y2: 205, label: '(d₄)', labelPos: { x: 300, y: 42 }, color: '#0E7490' }
        ],
        rightAngles: [{ vx: 360, vy: 125, ax: 450, ay: 80, bx: 315, by: 45 }]
      });
      const ans = 'Uniquement (d₃) ⊥ (d₄), car seul cet angle droit est codé';

      return {
        id: 'I2_P2_OEILNU',
        skillId: 'I2_POSITIONS_DROITES',
        skillLabel: 'Distinguer perception visuelle et codage géométrique',
        prompt: `Observe attentivement les deux couples de droites ci-dessous. Que peut-on affirmer avec certitude ?`,
        svgHtml: svg,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          ans,
          '(d₁) ⊥ (d₂) et (d₃) ⊥ (d₄)',
          'Uniquement (d₁) ⊥ (d₂), car elles sont horizontale et verticale',
          'Aucune droite n’est perpendiculaire'
        ]),
        answer: ans,
        displayAnswer: ans,
        hints: [
          'En géométrie, l’œil nu peut être trompé par un angle de 86° ou 87°.',
          'Cherche le petit carré vert d’angle droit : lui seul garantit que deux droites sont perpendiculaires.'
        ],
        explanation: `Les droites (d₁) et (d₂) forment un angle de 86° sans codage : elles ne sont pas perpendiculaires ! Seul le couple <strong>(d₃) et (d₄)</strong> possède un codage d'angle droit.`
      };
    },

    preAlgebreSegments() {
      const [A, B, C] = GeoLabels.triplet();
      const ab = MathFmt.randInt(4, 11);
      const bc = MathFmt.randInt(5, 13);
      const ac = ab + bc;

      const svg = SVGTools.geometryFigure({
        width: 480, height: 150,
        segments: [
          { x1: 70, y1: 85, x2: 220, y2: 85, label: `${ab} cm`, labelPos: { x: 145, y: 112 } },
          { x1: 220, y1: 85, x2: 410, y2: 85, label: `?`, labelPos: { x: 315, y: 112 }, color: '#DC2626' }
        ],
        points: [
          { x: 70, y: 85, label: A, dy: -14 },
          { x: 220, y: 85, label: B, dy: -14 },
          { x: 410, y: 85, label: C, dy: -14 }
        ]
      });

      return {
        id: `I2_P2_PREALG_${A}${B}${C}_${ab}_${ac}`,
        skillId: 'I2_MILIEU_LONGUEURS',
        skillLabel: 'Calculer une longueur manquante sur des segments alignés',
        prompt: `Les points <strong>${A}, ${B}, ${C}</strong> sont alignés dans cet ordre.<br>Sachant que la longueur totale <span class="math-inline">${A}${C} = ${ac} cm</span> et que <span class="math-inline">${A}${B} = ${ab} cm</span>, calcule <span class="math-inline">${B}${C}</span> (en cm) :`,
        svgHtml: svg,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: 'cm',
        answer: String(bc),
        displayAnswer: `${bc} cm`,
        hints: [
          `Comme ${B} appartient au segment [${A}${C}], la longueur totale est la somme des deux morceaux : <span class="math-inline">${A}${B} + ${B}${C} = ${A}${C}</span>.`,
          `Pour trouver le morceau manquant ${B}${C}, effectue la soustraction <span class="math-inline">${ac} − ${ab}</span>.`
        ],
        explanation: `<span class="math-inline">${B}${C} = ${A}${C} − ${A}${B} = ${ac} − ${ab} = <strong>${bc} cm</strong></span>.`,
        diagnose(raw) {
          if (raw.trim() === String(ac + ab)) {
            return `Attention : ${ac} cm est déjà la longueur TOTALE [${A}${C}] ! Il faut soustraire ${ab} cm à ${ac} cm (et non les additionner).`;
          }
          return null;
        }
      };
    },

    doublePerpendicularite() {
      const svg = SVGTools.geometryFigure({
        width: 480, height: 220,
        lines: [
          { x1: 50, y1: 115, x2: 430, y2: 115, label: '(Δ)', labelPos: { x: 415, y: 102 } },
          { x1: 150, y1: 25, x2: 150, y2: 200, label: '(d₁)', labelPos: { x: 162, y: 40 }, color: '#0E7490' },
          { x1: 330, y1: 25, x2: 330, y2: 200, label: '(d₂)', labelPos: { x: 342, y: 40 }, color: '#0E7490' }
        ],
        rightAngles: [
          { vx: 150, vy: 115, ax: 220, ay: 115, bx: 150, by: 50 },
          { vx: 330, vy: 115, ax: 400, ay: 115, bx: 330, by: 50 }
        ]
      });
      const ans = '(d₁) // (d₂)';

      return {
        id: 'I2_P2_DBLPERP',
        skillId: 'I2_POSITIONS_DROITES',
        skillLabel: 'Appliquer la propriété des deux perpendiculaires à une même droite',
        prompt: `Sur la figure ci-dessous, on sait que <span class="math-inline">(d₁) ⊥ (Δ)</span> et <span class="math-inline">(d₂) ⊥ (Δ)</span>. Que peut-on en déduire pour les droites <strong>(d₁)</strong> et <strong>(d₂)</strong> ?`,
        svgHtml: svg,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          '(d₁) // (d₂)',
          '(d₁) ⊥ (d₂)',
          '(d₁) et (d₂) se coupent en un point',
          'On ne peut rien conclure'
        ]),
        answer: ans,
        displayAnswer: ans,
        hints: [
          'Observe l’inclinaison des deux droites bleues (d₁) et (d₂) par rapport à la droite noire (Δ).',
          'Propriété du cours : si deux droites sont perpendiculaires à une même troisième droite, alors elles sont parallèles entre elles.'
        ],
        explanation: `D'après la propriété du cours, deux droites perpendiculaires à une même droite (Δ) sont parallèles entre elles : <span class="math-inline"><strong>(d₁) // (d₂)</strong></span>.`
      };
    },

    mediatriceEquidistance() {
      const [A, B, M] = GeoLabels.triplet();
      const I = GeoLabels.otherPoint([A, B, M]);
      const ma = MathFmt.pick([5.5, 6.5, 7.5, 8.5, 9.5]);
      const ai = MathFmt.pick([3, 4, 5, 6]);
      const maStr = MathFmt.formatDec(ma);
      const ab = ai * 2;
      const perim = Math.round(2 * ma + ab);

      const svg = SVGTools.geometryFigure({
        width: 460, height: 225,
        segments: [
          { x1: 110, y1: 170, x2: 230, y2: 170, ticks: 1, label: `${ai} cm`, labelPos: { x: 170, y: 196 } },
          { x1: 230, y1: 170, x2: 350, y2: 170, ticks: 1 },
          { x1: 110, y1: 170, x2: 230, y2: 48, dashed: true, color: '#0284C7', label: `${maStr} cm`, labelPos: { x: 140, y: 100 }, noEndTicks: true },
          { x1: 230, y1: 48, x2: 350, y2: 170, dashed: true, color: '#0284C7', noEndTicks: true }
        ],
        lines: [{ x1: 230, y1: 18, x2: 230, y2: 212, label: '(m)', labelPos: { x: 244, y: 32 }, color: '#D97706' }],
        rightAngles: [{ vx: 230, vy: 170, ax: 300, ay: 170, bx: 230, by: 95 }],
        points: [
          { x: 110, y: 170, label: A, dx: -12, dy: 20 },
          { x: 230, y: 170, label: I, dx: -12, dy: 20, color: '#0E7490' },
          { x: 350, y: 170, label: B, dx: 12, dy: 20 },
          { x: 230, y: 48, label: M, dx: -16, dy: 4, color: '#DC2626' }
        ]
      });

      return {
        id: `I2_P2_MEDEQ_${A}${B}${M}_${maStr}_${ai}`,
        skillId: 'I2_MEDIATRICE',
        skillLabel: 'Combiner médiatrice et milieu pour calculer un périmètre',
        prompt: `La droite <strong>(m)</strong> est la <strong>médiatrice</strong> du segment <span class="math-inline">[${A}${B}]</span> (elle coupe <span class="math-inline">[${A}${B}]</span> en <strong>${I}</strong>), et le point <strong>${M}</strong> appartient à (m).<br>Sachant que <span class="math-inline">${M}${A} = ${maStr} cm</span> et <span class="math-inline">${A}${I} = ${ai} cm</span>, calcule le <strong>périmètre du triangle ${M}${A}${B}</strong> (en cm) :`,
        svgHtml: svg,
        inputType: 'number',
        keypad: 'decimal',
        unitSuffix: 'cm',
        answer: String(perim),
        displayAnswer: `${perim} cm`,
        hints: [
          `Étape 1 : Comme ${M} appartient à la médiatrice de [${A}${B}], <span class="math-inline">${M}${B} = ${M}${A} = ${maStr} cm</span>. Et comme ${I} est le milieu de [${A}${B}], <span class="math-inline">${A}${B} = 2 × ${ai} = ${ab} cm</span>.`,
          `Étape 2 : Additionne les trois côtés : <span class="math-inline">${maStr} + ${maStr} + ${ab} = ${2 * ma} + ${ab}</span>.`
        ],
        explanation: `• ${M} ∈ (m) ⇒ <span class="math-inline">${M}${B} = ${M}${A} = ${maStr} cm</span>.<br>• ${I} milieu de [${A}${B}] ⇒ <span class="math-inline">${A}${B} = 2 × ${ai} = ${ab} cm</span>.<br>• Périmètre : <span class="math-inline">${maStr} + ${maStr} + ${ab} = <strong>${perim} cm</strong></span>.`,
        diagnose(raw) {
          const v = Number(String(raw).replace(',', '.'));
          if (Math.abs(v - (2 * ma + ai)) < 0.01) {
            return `Tu as oublié de doubler ${A}${I} ! La base complète [${A}${B}] mesure 2 × ${ai} = ${ab} cm.`;
          }
          if (Math.abs(v - (ma + ab)) < 0.01) {
            return `Un triangle a 3 côtés ! N'oublie pas d'ajouter aussi le côté ${M}${B} = ${maStr} cm.`;
          }
          return null;
        }
      };
    },

    mediatriceReciproquePiege() {
      const [A, B, M] = GeoLabels.triplet();
      const d = MathFmt.randInt(5, 9);
      const ans = `Le point ${M} appartient à la médiatrice du segment [${A}${B}]`;
      const trapMid = `Le point ${M} est obligatoirement le milieu du segment [${A}${B}]`;

      return {
        id: `I2_P2_MEDREC_${A}${B}${M}_${d}`,
        skillId: 'I2_MEDIATRICE',
        skillLabel: 'Utiliser la propriété réciproque de la médiatrice (sans confondre avec milieu)',
        prompt: `On sait que les points <strong>${A}, ${B}, ${M}</strong> ne sont pas alignés et que <span class="math-inline">${M}${A} = ${d} cm</span> et <span class="math-inline">${M}${B} = ${d} cm</span>.<br>Que peut-on affirmer avec certitude ?`,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          ans,
          trapMid,
          `Le segment [${A}${B}] mesure ${d} cm`,
          `Les droites (${M}${A}) et (${M}${B}) sont parallèles`
        ]),
        answer: ans,
        displayAnswer: ans,
        hints: [
          `Compare les distances de ${M} aux deux extrémités ${A} et ${B} : on a <span class="math-inline">${M}${A} = ${M}${B}</span>.`,
          `Attention : pour être le <em>milieu</em> de [${A}${B}], il faudrait que ${M} soit aligné avec ${A} et ${B}. Comme ${M} est équidistant de ${A} et ${B}, il appartient à la médiatrice !`
        ],
        explanation: `Comme <span class="math-inline">${M}${A} = ${M}${B}</span>, le point ${M} est équidistant de ${A} et ${B} : <strong>il appartient à la médiatrice de [${A}${B}]</strong> (et n'est pas le milieu puisque les points ne sont pas alignés).`,
        diagnose(raw) {
          if (raw === trapMid) {
            return `Piège classique ! Un point vérifiant MA = MB n’est le milieu de [AB] que s’il est aligné avec A et B. En général, il appartient à la <strong>médiatrice</strong> de [AB].`;
          }
          return null;
        }
      };
    },

    segmentEn2Etapes() {
      const [A, I, B, C] = GeoLabels.quad();
      const ab = MathFmt.pick([10, 12, 14, 16, 18]);
      const half = ab / 2;
      const ic = MathFmt.randInt(2, half - 2);
      const cb = half - ic;

      return {
        id: `I2_P2_2STEP_${A}${I}${B}${C}_${ab}_${ic}`,
        skillId: 'I2_MILIEU_LONGUEURS',
        skillLabel: 'Résoudre un problème de longueurs en deux étapes',
        prompt: `Le point <strong>${I}</strong> est le milieu du segment <span class="math-inline">[${A}${B}]</span> de longueur <span class="math-inline">${ab} cm</span>.<br>Le point <strong>${C}</strong> appartient au segment <span class="math-inline">[${I}${B}]</span> et vérifie <span class="math-inline">${I}${C} = ${ic} cm</span>.<br>Calcule la longueur <span class="math-inline">${C}${B}</span> (en cm) :`,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: 'cm',
        answer: String(cb),
        displayAnswer: `${cb} cm`,
        hints: [
          `Étape 1 : Utilise le milieu ${I} de [${A}${B}] pour trouver d'abord la longueur <span class="math-inline">${I}${B} = ${ab} ÷ 2</span>.`,
          `Étape 2 : Comme ${C} est sur [${I}${B}], soustrais ${I}${C} à ${I}${B} : <span class="math-inline">${C}${B} = ${half} − ${ic}</span>.`
        ],
        explanation: `1) ${I} est le milieu de [${A}${B}], donc <span class="math-inline">${I}${B} = ${ab} ÷ 2 = ${half} cm</span>.<br>2) Comme ${C} ∈ [${I}${B}], <span class="math-inline">${C}${B} = ${I}${B} − ${I}${C} = ${half} − ${ic} = <strong>${cb} cm</strong></span>.`
      };
    }
  },

  generateStage1() {
    const g = this.generators;
    return [
      g.notationVersTexteDirect.bind(g),
      g.texteVersNotationDirect.bind(g),
      g.symbolesRelationsDirect.bind(g),
      g.lectureCodageDirect.bind(g),
      g.appartenanceDirect.bind(g),
      g.calculMilieuDirect.bind(g)
    ];
  },

  generateStage2() {
    const g = this.generators;
    return [
      g.demiDroiteBloquee.bind(g),
      g.droiteIllimitee.bind(g),
      g.oeilNuTrompeur.bind(g),
      g.preAlgebreSegments.bind(g),
      g.doublePerpendicularite.bind(g),
      g.mediatriceEquidistance.bind(g),
      g.mediatriceReciproquePiege.bind(g),
      g.segmentEn2Etapes.bind(g)
    ];
  },

  generateSpiralPool(count) {
    const g = this.generators;
    const fns = [
      g.notationVersTexteDirect, g.texteVersNotationDirect, g.calculMilieuDirect,
      g.demiDroiteBloquee, g.preAlgebreSegments, g.doublePerpendicularite,
      g.mediatriceEquidistance
    ];
    return App.buildStratifiedDeck(fns.map(fn => fn.bind(g)), count);
  },

  // ==========================================================================
  // PONTON 4 — LE VOYAGE : PROBLÈME CHAÎNÉ SUR CARTE NAUTIQUE UNIQUE
  // (Choisir le calcul / Réaliser le calcul affiché / Écrire le calcul)
  // ==========================================================================
  generateStage4() {
    const halfAB = MathFmt.randInt(14, 24); // km (AI = IB)
    const distIP = MathFmt.randInt(4, halfAB - 4); // km (P sur [IB])
    const distPB = halfAB - distIP;
    const distMA = MathFmt.randInt(22, 38); // km (M sur médiatrice)
    const patrolTotal = 2 * distMA + halfAB;

    // Données parasites du relevé nautique
    const lighthouseHeight = MathFmt.randInt(34, 48);
    let maxDraft = MathFmt.randInt(4, 7);
    if (maxDraft === distIP) maxDraft = distIP === 7 ? 4 : distIP + 1;

    const chartSvg = SVGTools.geometryFigure({
      width: 520, height: 245,
      segments: [
        { x1: 80, y1: 185, x2: 260, y2: 185, ticks: 1, label: `${halfAB} km`, labelPos: { x: 170, y: 212 } },
        { x1: 260, y1: 185, x2: 440, y2: 185, ticks: 1 },
        { x1: 80, y1: 185, x2: 260, y2: 55, dashed: true, color: '#0284C7', label: `${distMA} km`, labelPos: { x: 145, y: 108 }, noEndTicks: true },
        { x1: 260, y1: 55, x2: 440, y2: 185, dashed: true, color: '#0284C7', noEndTicks: true }
      ],
      lines: [
        { x1: 260, y1: 20, x2: 260, y2: 225, label: '(m)', labelPos: { x: 274, y: 34 }, color: '#D97706' }
      ],
      rightAngles: [
        { vx: 260, vy: 185, ax: 340, ay: 185, bx: 260, by: 110 }
      ],
      points: [
        { x: 80, y: 185, label: 'A', dy: 24 },
        { x: 260, y: 185, label: 'I', dx: -14, dy: 24, color: '#0E7490' },
        { x: 335, y: 185, label: 'P', dy: -12, color: '#DC2626' },
        { x: 440, y: 185, label: 'B', dy: 24 },
        { x: 260, y: 55, label: 'M', dx: -16, dy: 4, color: '#0284C7' }
      ]
    });

    const logbookNote = `
      <div style="background:#FFFBEB; border:1.5px solid #D97706; border-radius:10px; padding:10px 12px; margin:8px 0; font-size:0.9rem; color:#132A3E;">
        <strong>🧭 Relevé nautique — Baie d'Euclide :</strong><br>
        • Phare Nord <strong>A</strong> (hauteur : <strong>${lighthouseHeight} m</strong>) et Phare Sud <strong>B</strong> (tirant d'eau max : <strong>${maxDraft} m</strong>).<br>
        • Bouée centrale <strong>I</strong> (milieu codé de <span class="math-inline">[AB]</span> avec <span class="math-inline">AI = ${halfAB} km</span>) ; Passe <strong>P</strong> sur <span class="math-inline">[IB]</span> à <span class="math-inline">IP = ${distIP} km</span>.<br>
        • Poste d'observation <strong>M</strong> sur la droite <span class="math-inline">(m)</span> à <span class="math-inline">MA = ${distMA} km</span>.
      </div>
    `;

    const rightChoiceP2 = `${halfAB} − ${distIP}`;

    return [
      // PALIER 1 : Identification de la médiatrice sur le croquis nautique
      {
        id: `I2_VOY_1_${halfAB}`,
        skillId: 'I2_MEDIATRICE',
        skillLabel: 'Palier 1/5 — Identifier la médiatrice sur le relevé nautique',
        storyContext: '🗼 <strong>Le Voyage — Le Phare d’Euclide (Palier 1/5) :</strong> Analyse les codages de la carte marine avant d’appareiller.',
        prompt: `${logbookNote}D'après les codages de la carte (angle droit en I et <span class="math-inline">AI = IB</span>), que représente la droite <strong>(m)</strong> pour le segment <span class="math-inline">[AB]</span> ?`,
        svgHtml: chartSvg,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          'La médiatrice du segment [AB]',
          'Une droite parallèle au segment [AB]',
          'La demi-droite d’origine M passant par B',
          'Une corde du cercle de centre A'
        ]),
        answer: 'La médiatrice du segment [AB]',
        displayAnswer: 'La médiatrice du segment [AB]',
        hints: [
          'Repère les deux codages sur le segment [AB] au niveau du point I : le petit carré vert et les traits rouges.',
          'La droite (m) est perpendiculaire au segment [AB] en son milieu I : c’est la définition même de la médiatrice.'
        ],
        explanation: `La droite <strong>(m)</strong> est perpendiculaire à [AB] en son milieu I : c'est donc la <strong>médiatrice du segment [AB]</strong>.`
      },

      // PALIER 2 : Modalité A — CHOISIR LE BON CALCUL
      {
        id: `I2_VOY_2_${halfAB}_${distIP}`,
        skillId: 'I2_MILIEU_LONGUEURS',
        skillLabel: 'Palier 2/5 — Choisir le bon calcul de distance côtière',
        storyContext: `⚓ <strong>Le Phare d’Euclide (Palier 2/5) :</strong> On veut connaître la distance <strong>PB</strong> (en km) séparant la passe <strong>P</strong> du phare Sud <strong>B</strong>.`,
        prompt: `${logbookNote}Parmi ces quatre expressions, <strong>choisis le bon calcul</strong> qui donne la longueur <strong>PB</strong> (sans utiliser les données parasites) :`,
        svgHtml: chartSvg,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          rightChoiceP2,
          `${halfAB} + ${distIP}`,
          `2 × ${halfAB} − ${distIP}`,
          `${halfAB} − ${maxDraft}`
        ]),
        answer: rightChoiceP2,
        displayAnswer: rightChoiceP2,
        hints: [
          `Ignore la hauteur du phare (${lighthouseHeight} m) et le tirant d'eau (${maxDraft} m). Utilise le fait que I est le milieu de [AB], donc <span class="math-inline">IB = AI = ${halfAB} km</span>.`,
          `Le point P est sur le segment [IB] à ${distIP} km de I : soustrais IP à IB (<span class="math-inline">${halfAB} − ${distIP}</span>).`
        ],
        explanation: `Comme I est le milieu de [AB], <span class="math-inline">IB = AI = ${halfAB} km</span>. Comme P ∈ [IB], on a <span class="math-inline">PB = IB − IP = <strong>${rightChoiceP2}</strong></span>.`
      },

      // PALIER 3 : Modalité C — RÉALISER LE CALCUL AFFICHÉ
      {
        id: `I2_VOY_3_${distPB}`,
        skillId: 'I2_MILIEU_LONGUEURS',
        skillLabel: 'Palier 3/5 — Réaliser le calcul affiché',
        storyContext: '🧭 <strong>Le Phare d’Euclide (Palier 3/5) :</strong> Le calcul retenu à l’étape précédente s’affiche ci-dessous.',
        prompt: `Réalise le calcul affiché pour obtenir la distance <strong>PB</strong> (en km) :<br><span class="math-inline">${rightChoiceP2} = ?</span>`,
        svgHtml: chartSvg,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: 'km',
        answer: String(distPB),
        displayAnswer: `${distPB} km`,
        hints: [
          `Effectue la soustraction <span class="math-inline">${halfAB} − ${distIP}</span> sur ton ardoise.`,
          `<span class="math-inline">${halfAB} − ${distIP} = <strong>${distPB}</strong></span>.`
        ],
        explanation: `<span class="math-inline">PB = ${halfAB} − ${distIP} = <strong>${distPB} km</strong></span>.`
      },

      // PALIER 4 : Modalité B — ÉCRIRE LE CALCUL À FAIRE
      {
        id: `I2_VOY_4_${distMA}_${halfAB}`,
        skillId: 'I2_MEDIATRICE',
        skillLabel: 'Palier 4/5 — Écrire le calcul du trajet de patrouille',
        storyContext: `⛵ <strong>Le Phare d’Euclide (Palier 4/5) :</strong> La vedette part du phare <strong>A</strong>, rejoint le poste <strong>M</strong> sur la médiatrice (m), continue vers le phare <strong>B</strong>, puis revient le long de la côte jusqu'à la bouée centrale <strong>I</strong> (trajet <span class="math-inline">AM + MB + BI</span>).`,
        prompt: `${logbookNote}<strong>Écris le calcul à faire</strong> (avec les signes opératoires, sans le calculer) pour obtenir la longueur totale du trajet <span class="math-inline">AM + MB + BI</span> :`,
        svgHtml: chartSvg,
        inputType: 'expression',
        keypad: 'expression',
        mustContain: [String(distMA), String(halfAB)],
        answer: `${distMA} + ${distMA} + ${halfAB}`,
        displayAnswer: `2 × ${distMA} + ${halfAB} (ou ${distMA} + ${distMA} + ${halfAB})`,
        hints: [
          `Comme M appartient à la médiatrice (m) de [AB], on a <span class="math-inline">MB = MA = ${distMA} km</span>. Et comme I est le milieu de [AB], <span class="math-inline">BI = AI = ${halfAB} km</span>.`,
          `Additionne les trois longueurs <span class="math-inline">AM + MB + BI</span> : écris <span class="math-inline">${distMA} + ${distMA} + ${halfAB}</span> ou <span class="math-inline">2 × ${distMA} + ${halfAB}</span>.`
        ],
        explanation: `Grâce à la médiatrice (<span class="math-inline">MB = MA = ${distMA} km</span>) et au milieu (<span class="math-inline">BI = AI = ${halfAB} km</span>), le trajet s'écrit <span class="math-inline"><strong>2 × ${distMA} + ${halfAB}</strong></span>.`
      },

      // PALIER 5 : Modalité C — RÉALISER LE CALCUL AFFICHÉ
      {
        id: `I2_VOY_5_${patrolTotal}`,
        skillId: 'I2_MEDIATRICE',
        skillLabel: 'Palier 5/5 — Réaliser le calcul final de la patrouille',
        storyContext: '📜 <strong>Le Phare d’Euclide (Palier 5/5) :</strong> Effectue le calcul final pour valider le plan de navigation.',
        prompt: `Réalise le calcul affiché pour obtenir la longueur totale de la patrouille (en km) :<br><span class="math-inline">2 × ${distMA} + ${halfAB} = ?</span>`,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: 'km',
        answer: String(patrolTotal),
        displayAnswer: `${patrolTotal} km`,
        hints: [
          `Calcule d'abord <span class="math-inline">2 × ${distMA} = ${2 * distMA}</span>, puis ajoute <span class="math-inline">${halfAB}</span>.`,
          `<span class="math-inline">${2 * distMA} + ${halfAB} = <strong>${patrolTotal}</strong></span>.`
        ],
        explanation: `<span class="math-inline">2 × ${distMA} + ${halfAB} = ${2 * distMA} + ${halfAB} = <strong>${patrolTotal} km</strong></span>.`
      }
    ];
  },

  // ==========================================================================
  // ÉPREUVE 5 (BONUS) — L'ÉNIGME DU PIRATE EN 2 ACTES (Carte -> Cadenas 4 chiffres)
  // ==========================================================================
  generateStage5() {
    const halfAB = MathFmt.randInt(11, 22); // AI = IB (2 chiffres)
    const distAB = halfAB * 2;              // AB (2 chiffres, <= 44)
    const distMA = halfAB + MathFmt.randInt(6, 15); // MA = MB (2 chiffres)
    const code = `${distAB}${distMA}`;

    // Carte de la Crique des Falaises (theme 2) — Segment [AB] incliné (vecteur (288, -120), longueur 312 px)
    // A(146, 242), B(434, 122), milieu exact I(290, 182), aucune médiatrice pré-tracée !
    // Médiatrice exacte : passe par I(290, 182) de vecteur normal (-5, -12) -> B3(250, 86) au Nord et B10(325, 266) au Sud
    const buoys = [
      { id: 'B1',  label: 'B1',  x: 290, y: 86,  diag: 'Piège visuel ! Cette bouée est à la verticale au-dessus du milieu I, mais comme [AB] est incliné, elle n’est pas sur la perpendiculaire (elle est plus proche de B que de A) !' },
      { id: 'B2',  label: 'B2',  x: 210, y: 102, diag: 'Cette bouée est trop à l’Ouest : mesure avec le compas, elle est plus proche de A que de B.' },
      { id: 'B3',  label: 'B3',  x: 250, y: 86,  diag: null }, // BONNE RÉPONSE (MA = MB = 187,5 px, au Nord de [AB])
      { id: 'B4',  label: 'B4',  x: 335, y: 76,  diag: 'Cette bouée est trop à l’Est : elle est nettement plus proche de B que de A.' },
      { id: 'B5',  label: 'B5',  x: 106, y: 146, diag: 'Piège ! Cette bouée est sur la perpendiculaire passant par A, et non par le milieu I.' },
      { id: 'B6',  label: 'B6',  x: 404, y: 50,  diag: 'Piège ! Cette bouée est proche de la perpendiculaire passant par B, et non par le milieu I.' },
      { id: 'B7',  label: 'B7',  x: 218, y: 212, diag: 'Cette bouée est sur [AI] : elle est bien plus proche de A que de B.' },
      { id: 'B8',  label: 'B8',  x: 290, y: 182, diag: 'C’est le milieu I de [AB] : il vérifie bien IA = IB, mais l’indice précise que M est situé STRICTEMENT au Nord du segment [AB] !' },
      { id: 'B9',  label: 'B9',  x: 362, y: 152, diag: 'Cette bouée est sur [IB] : elle est bien plus proche de B que de A.' },
      { id: 'B10', label: 'B10', x: 325, y: 266, diag: 'Cette bouée est bien sur la médiatrice de [AB] (MA = MB), mais au SUD de [AB] alors que l’indice indique au NORD !' },
      { id: 'B11', label: 'B11', x: 265, y: 275, diag: 'Cette bouée est au Sud de [AB] et plus proche de A que de B.' },
      { id: 'B12', label: 'B12', x: 425, y: 235, diag: 'Cette bouée est au Sud de [AB] et bien plus proche de B que de A.' }
    ];

    const mapSvg = SVGTools.treasureMap({
      theme: 2,
      width: 600,
      height: 340,
      segments: [
        { x1: 146, y1: 242, x2: 434, y2: 122, color: '#132A3E' }
      ],
      landmarks: [
        { x: 146, y: 242, label: 'A', color: '#0E7490' },
        { x: 434, y: 122, label: 'B', color: '#0E7490' }
      ],
      targets: buoys.map(b => ({
        id: b.id,
        label: b.label,
        display: `Bouée ${b.label}`,
        x: b.x,
        y: b.y
      }))
    });

    const diagMap = {};
    buoys.forEach(b => { if (b.diag) diagMap[b.id] = b.diag; });

    return [
      // ACTE I : Localiser la bouée M sur la carte (3 coups de pelle)
      {
        id: `I2_PIR_ACT1_${code}`,
        skillId: 'I2_MEDIATRICE',
        skillLabel: 'Énigme du Pirate · Acte I : Localiser un point équidistant sur la carte',
        storyContext: '🏴‍☠️ <strong>Les Quatre Balises — Acte I : La Carte (3 coups de pelle) :</strong> Ouvre <strong>🔍 Agrandir &amp; Tracer</strong> (règle, équerre ou compas) pour construire la médiatrice de <span class="math-inline">[AB]</span> ou comparer les distances <span class="math-inline">MA</span> et <span class="math-inline">MB</span> !',
        prompt: `Le coffre est amarré à la bouée <strong>M</strong> qui vérifie les deux conditions suivantes :<br>
          <strong>• Indice 1 :</strong> Le point <strong>M</strong> est à égale distance des deux rochers <strong>A</strong> et <strong>B</strong> (<span class="math-inline">MA = MB</span>).<br>
          <strong>• Indice 2 :</strong> Le point <strong>M</strong> est situé strictement au <strong>Nord</strong> (au-dessus) du segment <span class="math-inline">[AB]</span>.<br>
          Clique sur la bonne bouée :`,
        svgHtml: mapSvg,
        inputType: 'interactive',
        answer: 'B3',
        displayAnswer: 'Bouée B3',
        diagnoseTarget(clickedId) {
          return diagMap[clickedId] || null;
        },
        hint: 'Un point équidistant de A et B (MA = MB) appartient à la médiatrice de [AB] : elle passe par le milieu de [AB] et est PERPENDICULAIRE à [AB] (attention, [AB] est incliné !).',
        progressiveHints: [
          'Dans 🔍 Agrandir & Tracer, repère le milieu de [AB] (bouée B8) puis pose l’équerre le long de [AB] en B8 — ou vérifie au compas quelle bouée au Nord vérifie MA = MB.',
          'La perpendiculaire à [AB] passant par son milieu B8 passe exactement par la <strong>bouée B3</strong> au Nord de [AB] (et non B1 qui est à la verticale) !'
        ],
        explanation: `Comme <span class="math-inline">MA = MB</span>, le point M appartient à la <strong>médiatrice</strong> du segment incliné [AB] (perpendiculaire à [AB] en son milieu). Au Nord de [AB], l’unique bouée équidistante est la <strong>bouée B3</strong> !`
      },

      // ACTE II : Déverrouiller le cadenas à 4 chiffres (3 essais)
      {
        id: `I2_PIR_ACT2_${code}`,
        skillId: 'I2_MEDIATRICE',
        skillLabel: 'Énigme du Pirate · Acte II : Déverrouiller le cadenas à 4 chiffres',
        storyContext: `💰 <strong>Les Quatre Balises — Acte II : Le Cadenas (3 essais) :</strong> Tu as repêché le coffre à la bouée <strong>M (B3)</strong> située sur la médiatrice de <span class="math-inline">[AB]</span> !`,
        prompt: `Sur le parchemin, on lit que le milieu <strong>I</strong> de <span class="math-inline">[AB]</span> est à <span class="math-inline">AI = ${halfAB} km</span> de A, et que la bouée <strong>M</strong> est à <span class="math-inline">MA = ${distMA} km</span> de A.<br>
          Compose le <strong>code à 4 chiffres</strong> du cadenas en accolant :<br>
          <strong>1.</strong> La distance complète <span class="math-inline">AB</span> (en km) ;<br>
          <strong>2.</strong> Suivie de la distance <span class="math-inline">MB</span> (en km).`,
        inputType: 'number',
        keypad: 'number',
        answer: code,
        displayAnswer: `${code} (AB = ${distAB} km et MB = ${distMA} km)`,
        hint: `I est le milieu de [AB], donc AB = 2 × AI. De plus, M est sur la médiatrice de [AB], donc MB = MA.`,
        progressiveHints: [
          `Calcule d'abord <span class="math-inline">AB = 2 × ${halfAB} = <strong>${distAB} km</strong></span>.`,
          `Comme M appartient à la médiatrice de [AB], <span class="math-inline">MB = MA = <strong>${distMA} km</strong></span>. Accole <strong>${distAB}</strong> et <strong>${distMA}</strong> !`
        ],
        explanation: `• I est le milieu de [AB], donc <span class="math-inline">AB = 2 × ${halfAB} = <strong>${distAB} km</strong></span>.<br>
          • M appartient à la médiatrice de [AB], donc <span class="math-inline">MB = MA = <strong>${distMA} km</strong></span>.<br>
          En accolant les deux nombres, le code du cadenas est <strong>${code}</strong> !`
      }
    ];
  }
};
