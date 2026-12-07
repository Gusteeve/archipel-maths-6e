/**
 * ============================================================================
 * ÎLE 2 — DROITES, SEGMENTS ET MÉDIATRICES
 * Programme 6ème (Cycle 3) — Standard V2 : Pioche stratifiée, Fiche Méthode,
 * Diagnostic d'erreurs et Énigme du Pirate en 2 actes (Carte -> Code).
 * ============================================================================
 */
window.ISLANDS_DATA[2] = {
  voyageTitle: "La Carte au Trésor du Phare d'Euclide",
  pirateTitle: "Les Balises du Phare d'Euclide : Acte I, localise la bouée du trésor sur la carte (3 essais) ; Acte II, calcule le code à 4 chiffres (3 essais).",

  // Fiche méthode intégrée (bouton "📖 Fiche Méthode" pour l'autonomie à la maison)
  methodSheet: `
    <div style="line-height:1.7;">
      <h4 style="color:#0E7490; margin:0 0 8px;">1. Notations géométriques exactes</h4>
      <ul style="margin:0 0 10px; padding-left:20px;">
        <li><strong>Droite passant par A et B :</strong> <span class="math-inline">(AB)</span> — elle est <strong>illimitée</strong> des deux côtés.</li>
        <li><strong>Segment d’extrémités A et B :</strong> <span class="math-inline">[AB]</span> — il est <strong>limité</strong> par A et B.</li>
        <li><strong>Demi-droite d’origine A passant par B :</strong> <span class="math-inline">[AB)</span> — limitée en A (crochet <strong>[</strong>), illimitée du côté de B (parenthèse <strong>)</strong>).</li>
        <li><strong>Longueur du segment [AB] :</strong> <span class="math-inline">AB = 5 cm</span> — <strong>jamais de crochets</strong> autour d’une longueur !</li>
        <li><strong>Appartenance :</strong> <span class="math-inline">M ∈ [AB]</span> (« M appartient à [AB] ») et <span class="math-inline">N ∉ (AB)</span> (« N n’appartient pas à (AB) »).</li>
      </ul>

      <h4 style="color:#0E7490; margin:12px 0 8px;">2. Droites perpendiculaires et droites parallèles</h4>
      <ul style="margin:0 0 10px; padding-left:20px;">
        <li><strong>Perpendiculaires :</strong> <span class="math-inline">(d) ⊥ (d')</span> — elles se coupent en formant un angle droit (codé par un petit carré). <em>Attention : on ne se fie jamais à l’œil nu sans codage !</em></li>
        <li><strong>Parallèles :</strong> <span class="math-inline">(d) // (d')</span> — elles ne se coupent jamais.</li>
        <li><strong>Propriété clé :</strong> Si deux droites sont perpendiculaires à une même troisième droite, alors elles sont <strong>parallèles</strong> entre elles.</li>
      </ul>

      <h4 style="color:#0E7490; margin:12px 0 8px;">3. Milieu et médiatrice d’un segment</h4>
      <p style="margin:0;">La <strong>médiatrice</strong> d’un segment <span class="math-inline">[AB]</span> est la droite <strong>perpendiculaire</strong> à ce segment en son <strong>milieu</strong>.<br>
      <strong>Propriété d’équidistance :</strong> Tout point M de la médiatrice de <span class="math-inline">[AB]</span> est à égale distance de A et de B (<span class="math-inline">MA = MB</span>). Réciproquement, si <span class="math-inline">MA = MB</span>, alors M appartient à la médiatrice de <span class="math-inline">[AB]</span>.</p>
    </div>
  `,

  generators: {
    // ========================================================================
    // PONTON 1 — AUTOMATISMES DIRECTS (Minuteur souple 08:00)
    // ========================================================================

    // 1. Traduction bidirectionnelle (Math <-> Français, y compris demi-droite inversée)
    notationsTraduction() {
      const [A, B] = MathFmt.shuffle(['A', 'B', 'E', 'F', 'K', 'L', 'M', 'N', 'R', 'S', 'T']).slice(0, 2);
      const lenVal = MathFmt.randInt(3, 14);
      const mode = MathFmt.randInt(0, 5);

      if (mode === 0) {
        return {
          id: `I2_P1_M2F_SEG_${A}${B}`,
          skillId: 'I2_NOTATIONS_BASE',
          skillLabel: 'Traduire une notation de segment en français',
          prompt: `Que désigne l’écriture mathématique <span class="math-inline">[${A}${B}]</span> ?`,
          inputType: 'choice',
          choices: MathFmt.shuffle([
            `Le segment d’extrémités ${A} et ${B}`,
            `La droite passant par ${A} et ${B}`,
            `La demi-droite d’origine ${A} passant par ${B}`,
            `La longueur entre ${A} et ${B}`
          ]),
          answer: `Le segment d’extrémités ${A} et ${B}`,
          displayAnswer: `Le segment d’extrémités ${A} et ${B}`,
          hint: 'Les deux crochets [ ] limitent le tracé aux deux extrémités.',
          explanation: `Avec deux crochets, <strong>[${A}${B}]</strong> désigne <strong>le segment d’extrémités ${A} et ${B}</strong>.`
        };
      } else if (mode === 1) {
        return {
          id: `I2_P1_M2F_RAY_${A}${B}`,
          skillId: 'I2_NOTATIONS_BASE',
          skillLabel: 'Traduire une notation de demi-droite (origine vs prolongement)',
          prompt: `Que désigne l’écriture mathématique <span class="math-inline">[${A}${B})</span> ?`,
          inputType: 'choice',
          choices: MathFmt.shuffle([
            `La demi-droite d’origine ${A} passant par ${B}`,
            `La demi-droite d’origine ${B} passant par ${A}`,
            `Le segment d’extrémités ${A} et ${B}`,
            `La droite passant par ${A} et ${B}`
          ]),
          answer: `La demi-droite d’origine ${A} passant par ${B}`,
          displayAnswer: `La demi-droite d’origine ${A} passant par ${B}`,
          hint: 'Le crochet [ indique toujours le point de départ (l’origine) de la demi-droite.',
          explanation: `Le crochet est du côté de ${A} : <strong>[${A}${B})</strong> est <strong>la demi-droite d’origine ${A} passant par ${B}</strong>.`
        };
      } else if (mode === 2) {
        return {
          id: `I2_P1_M2F_LEN_${A}${B}_${lenVal}`,
          skillId: 'I2_NOTATIONS_BASE',
          skillLabel: 'Distinguer l’objet [AB] et sa longueur AB',
          prompt: `Que signifie l’écriture <span class="math-inline">${A}${B} = ${lenVal} cm</span> ?`,
          inputType: 'choice',
          choices: MathFmt.shuffle([
            `La longueur du segment [${A}${B}] vaut ${lenVal} cm`,
            `Le segment [${A}${B}] s’appelle ${lenVal} cm`,
            `La droite (${A}${B}) mesure ${lenVal} cm`,
            `La demi-droite [${A}${B}) mesure ${lenVal} cm`
          ]),
          answer: `La longueur du segment [${A}${B}] vaut ${lenVal} cm`,
          displayAnswer: `La longueur du segment [${A}${B}] vaut ${lenVal} cm`,
          hint: 'Sans crochets ni parenthèses, deux lettres majuscules désignent un nombre : une distance.',
          explanation: `Sans crochets, <strong>${A}${B}</strong> désigne <strong>la longueur du segment [${A}${B}]</strong> (soit ${lenVal} cm).`
        };
      } else if (mode === 3) {
        return {
          id: `I2_P1_F2M_RAY_${A}${B}`,
          skillId: 'I2_NOTATIONS_BASE',
          skillLabel: 'Écrire la notation d’une demi-droite',
          prompt: `Quelle notation mathématique correspond à : <em>« La demi-droite d’origine <strong>${A}</strong> passant par <strong>${B}</strong> »</em> ?`,
          inputType: 'choice',
          choices: MathFmt.shuffle([`[${A}${B})`, `[${B}${A})`, `(${A}${B}]`, `[${A}${B}]`]),
          answer: `[${A}${B})`,
          displayAnswer: `[${A}${B})`,
          hint: `Place un crochet du côté de l'origine ${A}, et une parenthèse du côté de ${B}.`,
          explanation: `L’origine est ${A} (crochet <strong>[</strong>) et elle se prolonge du côté de ${B} (parenthèse <strong>)</strong>) : <strong>[${A}${B})</strong>.`,
          diagnose(raw) {
            if (raw === `[${B}${A})`) {
              return `Attention à l’ordre des lettres ! [${B}${A}) aurait pour origine ${B}, alors que l’énoncé précise que l’origine est <strong>${A}</strong>.`;
            }
            return null;
          }
        };
      } else if (mode === 4) {
        return {
          id: `I2_P1_F2M_LEN_${A}${B}_${lenVal}`,
          skillId: 'I2_NOTATIONS_BASE',
          skillLabel: 'Écrire correctement une égalité de longueur',
          prompt: `Quelle écriture traduit : <em>« La longueur du segment [${A}${B}] est égale à ${lenVal} cm »</em> ?`,
          inputType: 'choice',
          choices: MathFmt.shuffle([
            `${A}${B} = ${lenVal} cm`,
            `[${A}${B}] = ${lenVal} cm`,
            `(${A}${B}) = ${lenVal} cm`,
            `[${A}${B}) = ${lenVal} cm`
          ]),
          answer: `${A}${B} = ${lenVal} cm`,
          displayAnswer: `${A}${B} = ${lenVal} cm`,
          hint: 'Une longueur est un nombre : on n’écrit jamais de crochets autour d’une longueur.',
          explanation: `Règle du cours : on écrit <strong>${A}${B} = ${lenVal} cm</strong> (sans crochets).`,
          diagnose(raw) {
            if (raw === `[${A}${B}] = ${lenVal} cm`) {
              return `Erreur classique : <strong>[${A}${B}]</strong> désigne l’objet géométrique (le dessin du segment), alors que sa longueur s’écrit sans crochets : <strong>${A}${B} = ${lenVal} cm</strong>.`;
            }
            return null;
          }
        };
      } else {
        const [d1, d2] = MathFmt.pick([['(d₁)', '(d₂)'], ['(d₃)', '(d₄)'], ['(g)', '(h)']]);
        const isPerp = MathFmt.randInt(0, 1) === 0;
        const phrase = isPerp
          ? `Les droites ${d1} et ${d2} sont perpendiculaires.`
          : `Les droites ${d1} et ${d2} sont parallèles.`;
        const ans = isPerp ? `${d1} ⊥ ${d2}` : `${d1} // ${d2}`;
        return {
          id: `I2_P1_F2M_REL_${d1}_${d2}_${isPerp}`,
          skillId: 'I2_POSITIONS_DROITES',
          skillLabel: 'Utiliser les symboles ⊥ et //',
          prompt: `Quelle notation mathématique traduit la phrase :<br><em>« ${phrase} »</em>`,
          inputType: 'choice',
          choices: MathFmt.shuffle([`${d1} ⊥ ${d2}`, `${d1} // ${d2}`, `${d1} ∈ ${d2}`, `[${d1}] = [${d2}]`]),
          answer: ans,
          displayAnswer: ans,
          hint: '⊥ signifie « perpendiculaire à » ; // signifie « parallèle à ».',
          explanation: `On écrit : <strong>${ans}</strong>.`
        };
      }
    },

    // 2. Lecture directe de codages élémentaires (angle droit et milieu)
    codagesDirects() {
      const [A, B, D] = GeoLabels.triplet();
      const I = GeoLabels.otherPoint([A, B, D]);
      const d1 = '(d)', d2 = "(d')";
      const fig = SVGTools.geometryFigure({
        width: 440, height: 220,
        lines: [
          { x1: 50, y1: 165, x2: 390, y2: 165, label: d1, labelPos: { x: 375, y: 150 } },
          { x1: 210, y1: 20, x2: 210, y2: 205, label: d2, labelPos: { x: 226, y: 34 }, color: '#0369A1' }
        ],
        segments: [
          { x1: 210, y1: 45, x2: 210, y2: 105, ticks: 2, noEndTicks: true },
          { x1: 210, y1: 105, x2: 210, y2: 165, ticks: 2, noEndTicks: true }
        ],
        rightAngles: [{ vx: 210, vy: 165, ax: 260, ay: 165, bx: 210, by: 115 }],
        points: [
          { x: 100, y: 165, label: A, style: 'tick', dy: 24 },
          { x: 210, y: 165, label: B, style: 'cross', dx: -16, dy: 24 },
          { x: 210, y: 105, label: I, style: 'tick', dx: -16, dy: 5, color: '#DC2626' },
          { x: 210, y: 45,  label: D, style: 'tick', dx: -16, dy: 5 }
        ]
      });

      if (MathFmt.randInt(0, 1) === 0) {
        return {
          id: `I2_P1_COD_PERP_${B}`,
          skillId: 'I2_POSITIONS_DROITES',
          skillLabel: 'Lire un codage d’angle droit',
          prompt: `Observe le codage en ${B}. Quelle affirmation est <strong>certaine</strong> ?`,
          svgHtml: fig,
          inputType: 'choice',
          choices: MathFmt.shuffle([
            `Les droites ${d1} et ${d2} sont perpendiculaires`,
            `Les droites ${d1} et ${d2} sont parallèles`,
            `Les points ${A}, ${B} et ${D} sont alignés`,
            `Le point ${B} est le milieu de [${A}${D}]`
          ]),
          answer: `Les droites ${d1} et ${d2} sont perpendiculaires`,
          displayAnswer: `Les droites ${d1} et ${d2} sont perpendiculaires`,
          hint: 'Le petit carré vert code un angle droit (90°).',
          explanation: `Le petit carré vert indique que ${d1} et ${d2} se coupent en formant un angle droit : elles sont <strong>perpendiculaires</strong>.`
        };
      } else {
        return {
          id: `I2_P1_COD_MID_${I}_${B}${D}`,
          skillId: 'I2_NOTATIONS_BASE',
          skillLabel: 'Lire un codage de milieu d’un segment',
          prompt: `Observe le codage (//) sur le segment [${B}${D}]. Que représente le point <strong>${I}</strong> ?`,
          svgHtml: fig,
          inputType: 'choice',
          choices: MathFmt.shuffle([
            `Le milieu du segment [${B}${D}]`,
            `Le sommet de l’angle droit`,
            `Un point extérieur à la droite ${d2}`,
            `Le milieu du segment [${A}${B}]`
          ]),
          answer: `Le milieu du segment [${B}${D}]`,
          displayAnswer: `Le milieu du segment [${B}${D}]`,
          hint: `Le point ${I} appartient au segment [${B}${D}] et les deux morceaux [${I}${B}] et [${I}${D}] portent le même codage.`,
          explanation: `${I} ∈ [${B}${D}] et ${I}${B} = ${I}${D} : le point ${I} est <strong>le milieu du segment [${B}${D}]</strong>.`
        };
      }
    },

    // 3. Appartenance directe (4 choix justifiés pour éviter le hasard 50/50)
    appartenanceDirecte() {
      const [A, B, C] = GeoLabels.triplet();
      const D = GeoLabels.otherPoint([A, B, C]);
      const lineN = GeoLabels.line();
      const fig = SVGTools.geometryFigure({
        width: 480, height: 155,
        lines: [{ x1: 50, y1: 105, x2: 430, y2: 105, label: lineN, labelPos: { x: 415, y: 88 } }],
        points: [
          { x: 110, y: 105, label: A, style: 'tick', dy: -16 },
          { x: 230, y: 105, label: B, style: 'tick', dy: -16 },
          { x: 360, y: 105, label: C, style: 'tick', dy: -16 },
          { x: 250, y: 40,  label: D, style: 'cross', dy: -12, color: '#DC2626' }
        ]
      });

      if (MathFmt.randInt(0, 1) === 0) {
        const right = `${B} ∈ [${A}${C}] car ${B} est sur le segment entre ${A} et ${C}`;
        return {
          id: `I2_P1_APP_IN_${B}_${A}${C}`,
          skillId: 'I2_APPARTENANCE_ALIGN',
          skillLabel: 'Utiliser et justifier les symboles ∈ et ∉ (cas directs)',
          prompt: `Observe la position du point <strong>${B}</strong> par rapport au segment <strong>[${A}${C}]</strong>. Quelle écriture est exacte ?`,
          svgHtml: fig,
          inputType: 'choice',
          choices: MathFmt.shuffle([
            right,
            `${B} ∉ [${A}${C}] car [${A}${C}] ne passe pas par ${B}`,
            `${D} ∈ [${A}${C}] car il est au-dessus de la droite`,
            `${B} ∈ [${A}${C}] car ${B} est le milieu de [${A}${C}]`
          ]),
          answer: right,
          displayAnswer: `${B} ∈ [${A}${C}]`,
          hint: 'Le symbole ∈ signifie « appartient à » et ∉ signifie « n’appartient pas à ».',
          explanation: `Le point ${B} est situé sur le segment [${A}${C}] : on écrit <strong>${B} ∈ [${A}${C}]</strong>.`
        };
      } else {
        const right = `${D} ∉ (${A}${C}) car ${D} n’est pas aligné avec ${A} et ${C}`;
        return {
          id: `I2_P1_APP_OUT_${D}_${A}${C}`,
          skillId: 'I2_APPARTENANCE_ALIGN',
          skillLabel: 'Utiliser et justifier les symboles ∈ et ∉ (cas directs)',
          prompt: `Observe la position du point <strong>${D}</strong> par rapport à la droite <strong>(${A}${C})</strong>. Quelle écriture est exacte ?`,
          svgHtml: fig,
          inputType: 'choice',
          choices: MathFmt.shuffle([
            right,
            `${D} ∈ (${A}${C}) car une droite est illimitée`,
            `${D} ∈ [${A}${C}] car il est proche de ${B}`,
            `${D} ∉ (${A}${C}) car la droite s’arrête à ${C}`
          ]),
          answer: right,
          displayAnswer: `${D} ∉ (${A}${C})`,
          hint: `Le point ${D} est en dehors de la droite ${lineN}.`,
          explanation: `Le point ${D} n’est pas aligné avec ${A} et ${C} : on écrit <strong>${D} ∉ (${A}${C})</strong>.`
        };
      }
    },

    // 4. Calcul simple avec le milieu d'un segment
    milieuCalculDirect() {
      const [A, I, B] = GeoLabels.triplet();
      const half = MathFmt.randInt(3, 13);
      const full = half * 2;
      const fig = SVGTools.geometryFigure({
        width: 440, height: 120,
        segments: [
          { x1: 70, y1: 65, x2: 220, y2: 65, ticks: 1 },
          { x1: 220, y1: 65, x2: 370, y2: 65, ticks: 1 }
        ],
        points: [
          { x: 70,  y: 65, label: A, style: 'tick', dy: 25 },
          { x: 220, y: 65, label: I, style: 'tick', dy: 25, color: '#DC2626' },
          { x: 370, y: 65, label: B, style: 'tick', dy: 25 }
        ]
      });

      if (MathFmt.randInt(0, 1) === 0) {
        return {
          id: `I2_P1_MID_MUL_${A}${B}_${half}`,
          skillId: 'I2_PRE_ALGEBRE_SEG',
          skillLabel: 'Calculer une longueur grâce au milieu d’un segment',
          prompt: `Sur la figure codée, <span class="math-inline">${A}${I} = ${half} cm</span>. Calcule la longueur <span class="math-inline">${A}${B}</span> (en cm) :`,
          svgHtml: fig,
          inputType: 'number',
          keypad: 'number',
          unitSuffix: 'cm',
          answer: String(full),
          displayAnswer: `${full} cm`,
          hint: `${I} est le milieu de [${A}${B}], donc ${A}${B} = 2 × ${A}${I}.`,
          explanation: `Le codage montre que ${I} est le milieu de [${A}${B}] : <span class="math-inline">${A}${B} = 2 × ${half} = <strong>${full} cm</strong></span>.`
        };
      } else {
        return {
          id: `I2_P1_MID_DIV_${A}${B}_${full}`,
          skillId: 'I2_PRE_ALGEBRE_SEG',
          skillLabel: 'Calculer la moitié d’un segment grâce à son milieu',
          prompt: `Sur la figure codée, <span class="math-inline">${A}${B} = ${full} cm</span>. Calcule la longueur <span class="math-inline">${I}${B}</span> (en cm) :`,
          svgHtml: fig,
          inputType: 'number',
          keypad: 'number',
          unitSuffix: 'cm',
          answer: String(half),
          displayAnswer: `${half} cm`,
          hint: `${I} partage [${A}${B}] en deux segments de même longueur : ${I}${B} = ${A}${B} ÷ 2.`,
          explanation: `<span class="math-inline">${I}${B} = ${full} ÷ 2 = <strong>${half} cm</strong></span>.`
        };
      }
    },

    // ========================================================================
    // PONTON 2 — SUBTILITÉS, CODAGES TROMPEURS & MÉDIATRICE (Chrono libre)
    // ========================================================================

    // 1. Subtilité 1 : Origine bloquante de la demi-droite [BC) vs droite (BC) (4 choix croisés)
    subtiliteDemiDroite() {
      const [A, B, C] = GeoLabels.triplet();
      const lineN = GeoLabels.line();
      const fig = SVGTools.geometryFigure({
        width: 480, height: 140,
        lines: [{ x1: 50, y1: 80, x2: 430, y2: 80, label: lineN, labelPos: { x: 415, y: 63 } }],
        points: [
          { x: 110, y: 80, label: A, style: 'tick', dy: -16 },
          { x: 240, y: 80, label: B, style: 'tick', dy: -16 },
          { x: 370, y: 80, label: C, style: 'tick', dy: -16 }
        ]
      });

      if (MathFmt.randInt(0, 1) === 0) {
        const right = `${A} ∉ [${B}${C}) car la demi-droite démarre en ${B} vers ${C}`;
        const trap = `${A} ∈ [${B}${C}) car les points ${A}, ${B} et ${C} sont alignés`;
        return {
          id: `I2_P2_RAY_OUT_${A}_${B}${C}`,
          skillId: 'I2_APPARTENANCE_ALIGN',
          skillLabel: 'Subtilité : origine bloquante d’une demi-droite [BC)',
          prompt: `Les points ${A}, ${B} et ${C} sont alignés dans cet ordre.<br>Quelle affirmation concernant le point <strong>${A}</strong> et la demi-droite <strong>[${B}${C})</strong> est <strong>vraie</strong> ?`,
          svgHtml: fig,
          inputType: 'choice',
          choices: MathFmt.shuffle([
            right,
            trap,
            `${A} ∈ [${B}${C}) car [${B}${C}) est une droite illimitée`,
            `${A} ∉ (${B}${C}) car ${A} est avant ${B}`
          ]),
          answer: right,
          displayAnswer: `${A} ∉ [${B}${C})`,
          hint: `Le crochet [ bloque la demi-droite [${B}${C}) à son origine ${B} : elle part de ${B} vers ${C} (à droite).`,
          explanation: `La demi-droite <strong>[${B}${C})</strong> démarre en ${B} et se dirige vers ${C}. Le point ${A} est situé de l’autre côté de ${B}, donc <strong>${A} ∉ [${B}${C})</strong>.`,
          diagnose(raw) {
            if (raw === trap) {
              return `Piège classique ! L’alignement suffirait pour la <strong>droite</strong> (${B}${C}), mais le crochet <strong>[</strong> arrête net la demi-droite en <strong>${B}</strong> : elle ne passe pas par ${A}.`;
            }
            return null;
          }
        };
      } else {
        const right = `${A} ∈ (${B}${C}) car une droite est illimitée des deux côtés`;
        const trap = `${A} ∉ (${B}${C}) car ${A} n’est pas entre ${B} et ${C}`;
        return {
          id: `I2_P2_LINE_IN_${A}_${B}${C}`,
          skillId: 'I2_APPARTENANCE_ALIGN',
          skillLabel: 'Subtilité : comparer [BC) et (BC)',
          prompt: `Les points ${A}, ${B} et ${C} sont alignés dans cet ordre.<br>Quelle affirmation concernant le point <strong>${A}</strong> et la droite <strong>(${B}${C})</strong> est <strong>vraie</strong> ?`,
          svgHtml: fig,
          inputType: 'choice',
          choices: MathFmt.shuffle([
            right,
            trap,
            `${A} ∉ (${B}${C}) car la droite s’arrête en ${B}`,
            `${A} ∈ [${B}${C}] car ${A}, ${B} et ${C} sont alignés`
          ]),
          answer: right,
          displayAnswer: `${A} ∈ (${B}${C})`,
          hint: `Les deux parenthèses (${B}${C}) désignent une droite : elle est illimitée des deux côtés !`,
          explanation: `Une droite est <strong>illimitée</strong> des deux côtés. Comme ${A}, ${B} et ${C} sont alignés, <strong>${A} ∈ (${B}${C})</strong>.`,
          diagnose(raw) {
            if (raw === trap) {
              return `Attention à ne pas confondre segment [${B}${C}] et droite (${B}${C}) ! Une droite est illimitée des deux côtés.`;
            }
            return null;
          }
        };
      }
    },

    // 2. Subtilité 2 : Point aligné situé en dehors du trait noir dessiné à l'écran
    subtiliteDroiteIllimitee() {
      const [A, B] = MathFmt.shuffle(['A', 'B', 'M', 'N', 'R', 'S']).slice(0, 2);
      const E = GeoLabels.otherPoint([A, B]);
      const lineN = GeoLabels.line();
      const fig = SVGTools.geometryFigure({
        width: 500, height: 135,
        lines: [{ x1: 120, y1: 75, x2: 440, y2: 75, label: lineN, labelPos: { x: 425, y: 58 } }],
        points: [
          { x: 185, y: 75, label: A, style: 'tick', dy: -16 },
          { x: 345, y: 75, label: B, style: 'tick', dy: -16 },
          { x: 52,  y: 75, label: E, style: 'cross', dy: -14, color: '#0369A1' }
        ]
      });

      const right = `${E} ∈ (${A}${B}) car une droite est illimitée au-delà du trait dessiné`;
      const trap = `${E} ∉ (${A}${B}) car le trait noir s’arrête avant ${E}`;
      return {
        id: `I2_P2_INF_LINE_${E}_${A}${B}`,
        skillId: 'I2_APPARTENANCE_ALIGN',
        skillLabel: 'Subtilité : la droite est illimitée au-delà du trait dessiné',
        prompt: `Le point <strong>${E}</strong> est aligné avec ${A} et ${B}, mais il est placé à gauche du trait noir dessiné.<br>Quelle affirmation est <strong>vraie</strong> ?`,
        svgHtml: fig,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          right,
          trap,
          `${E} ∈ [${A}${B}] car il est aligné avec ${A} et ${B}`,
          `${E} ∈ [${A}${B}) car la demi-droite part vers la gauche`
        ]),
        answer: right,
        displayAnswer: `${E} ∈ (${A}${B})`,
        hint: 'Sur une feuille ou un écran, on ne dessine qu’une portion d’une droite, mais en mathématiques une droite est infinie !',
        explanation: `Une droite est <strong>illimitée</strong>. Même si le trait noir s’arrête avant ${E}, le point ${E} est aligné avec ${A} et ${B} : on a donc <strong>${E} ∈ (${A}${B})</strong>.`,
        diagnose(raw) {
          if (raw === trap) {
            return `Le trait noir dessiné s’arrête avant ${E}, mais en mathématiques <strong>une droite est infinie</strong> des deux côtés ! Comme ${E} est aligné avec ${A} et ${B}, ${E} appartient bien à (${A}${B}).`;
          }
          return null;
        }
      };
    },

    // 3. Subtilité 3 : L'œil nu trompeur contre le codage mathématique
    oeilContreCodage() {
      if (MathFmt.randInt(0, 1) === 0) {
        const fig = SVGTools.geometryFigure({
          width: 420, height: 220,
          lines: [
            { x1: 60, y1: 120, x2: 360, y2: 112, label: '(d₁)', labelPos: { x: 345, y: 98 } },
            { x1: 205, y1: 20, x2: 215, y2: 205, label: '(d₂)', labelPos: { x: 225, y: 34 }, color: '#0369A1' }
          ]
        });
        const right = 'On sait seulement qu’elles sont sécantes (aucun angle droit n’est codé)';
        const trap = 'On peut affirmer que (d₁) ⊥ (d₂) car elles paraissent perpendiculaires';
        return {
          id: 'I2_P2_EYE_NOCODE',
          skillId: 'I2_POSITIONS_DROITES',
          skillLabel: 'Rigueur géométrique : ne jamais se fier à l’œil nu sans codage',
          prompt: `À l’œil nu, ces deux droites semblent former un angle droit, mais <strong>aucun symbole n’est codé</strong>. Que peut-on affirmer avec certitude ?`,
          svgHtml: fig,
          inputType: 'choice',
          choices: MathFmt.shuffle([
            right,
            trap,
            'On peut affirmer que (d₁) // (d₂)',
            'Ces deux droites ne se coupent pas'
          ]),
          answer: right,
          displayAnswer: right,
          hint: 'En géométrie au collège, un dessin sans codage ne prouve jamais un angle droit (ici l’angle vaut 87° !).',
          explanation: `Règle d’or de la géométrie : <strong>on ne se fie jamais à l’œil nu</strong>. Sans le petit carré de l’angle droit, on peut seulement dire que (d₁) et (d₂) sont <strong>sécantes</strong>.`,
          diagnose(raw) {
            if (raw === trap) {
              return 'En mathématiques, l’œil nu peut être trompé (ici l’angle mesure 87° et non 90°). Sans codage ni donnée dans l’énoncé, on ne peut jamais conclure à un angle droit !';
            }
            return null;
          }
        };
      } else {
        const fig = SVGTools.geometryFigure({
          width: 440, height: 230,
          lines: [
            { x1: 96, y1: 48, x2: 404, y2: 192, label: '(g₁)', labelPos: { x: 388, y: 174 } },
            { x1: 290, y1: 34, x2: 210, y2: 206, label: '(g₂)', labelPos: { x: 300, y: 46 }, color: '#0369A1' }
          ],
          rightAngles: [{ vx: 250, vy: 120, ax: 404, ay: 192, bx: 290, by: 34 }]
        });
        const right = '(g₁) ⊥ (g₂) grâce au codage de l’angle droit';
        return {
          id: 'I2_P2_EYE_TILTED',
          skillId: 'I2_POSITIONS_DROITES',
          skillLabel: 'Reconnaître des droites perpendiculaires inclinées grâce au codage',
          prompt: `Les droites (g₁) et (g₂) sont inclinées, mais observe le symbole à leur intersection. Quelle conclusion est <strong>exacte</strong> ?`,
          svgHtml: fig,
          inputType: 'choice',
          choices: MathFmt.shuffle([
            right,
            '(g₁) // (g₂) car elles sont penchées dans le même sens',
            'Elles ne sont pas perpendiculaires car aucune n’est horizontale',
            'On ne peut rien conclure sans équerre'
          ]),
          answer: right,
          displayAnswer: '(g₁) ⊥ (g₂)',
          hint: 'Deux droites perpendiculaires n’ont pas besoin d’être horizontale et verticale : seul compte le codage de l’angle droit.',
          explanation: `Le petit carré vert code un angle droit à l’intersection : on a donc bien <strong>(g₁) ⊥ (g₂)</strong> même si la figure est inclinée.`
        };
      }
    },

    // 4. Modélisation pré-algébrique sur segments superposés (fil rouge algèbre)
    preAlgebreSegments() {
      if (MathFmt.randInt(0, 1) === 0) {
        const [A, B, C] = GeoLabels.triplet();
        const ab = MathFmt.randInt(4, 11);
        const x = MathFmt.randInt(3, 14);
        const ac = ab + x;
        const fig = SVGTools.geometryFigure({
          width: 500, height: 130,
          segments: [
            { x1: 60, y1: 65, x2: 210, y2: 65, label: `${ab} cm`, labelPos: { x: 135, y: 48 } },
            { x1: 210, y1: 65, x2: 430, y2: 65, label: `x = ?`, labelPos: { x: 320, y: 48 }, color: '#0284C7' }
          ],
          points: [
            { x: 60,  y: 65, label: A, style: 'tick', dy: 26 },
            { x: 210, y: 65, label: B, style: 'tick', dy: 26 },
            { x: 430, y: 65, label: C, style: 'tick', dy: 26 }
          ]
        });
        return {
          id: `I2_P2_ALG1_${A}${B}${C}_${ac}_${ab}`,
          skillId: 'I2_PRE_ALGEBRE_SEG',
          skillLabel: 'Modélisation pré-algébrique : AB + x = AC',
          prompt: `Les points ${A}, ${B} et ${C} sont alignés dans cet ordre. On sait que <span class="math-inline">${A}${C} = ${ac} cm</span> et <span class="math-inline">${A}${B} = ${ab} cm</span>.<br>Calcule la longueur inconnue <span class="math-inline">x = ${B}${C}</span> (en cm) :`,
          svgHtml: fig,
          inputType: 'number',
          keypad: 'number',
          unitSuffix: 'cm',
          answer: String(x),
          displayAnswer: `${x} cm`,
          hint: `Traduis par l'égalité : ${ab} + x = ${ac}.`,
          explanation: `Comme ${B} ∈ [${A}${C}], on a <span class="math-inline">${ab} + x = ${ac}</span>, donc <span class="math-inline">x = ${ac} − ${ab} = <strong>${x} cm</strong></span>.`,
          diagnose(raw) {
            if (Number(raw) === ac + ab) {
              return `Attention : ${ac} cm est déjà la longueur <strong>totale</strong> [${A}${C}] ! Il faut soustraire ${ab} cm, et non l'additionner.`;
            }
            return null;
          }
        };
      } else {
        const [A, I, B, C] = GeoLabels.quad();
        const half = MathFmt.randInt(3, 9);
        const bc = MathFmt.randInt(4, 11);
        const ac = 2 * half + bc;
        const fig = SVGTools.geometryFigure({
          width: 520, height: 135,
          segments: [
            { x1: 50,  y1: 70, x2: 185, y2: 70, ticks: 2 },
            { x1: 185, y1: 70, x2: 320, y2: 70, ticks: 2 },
            { x1: 320, y1: 70, x2: 465, y2: 70, label: `${bc} cm`, labelPos: { x: 392, y: 50 }, color: '#0369A1' }
          ],
          points: [
            { x: 50,  y: 70, label: A, style: 'tick', dy: 26 },
            { x: 185, y: 70, label: I, style: 'tick', dy: 26, color: '#DC2626' },
            { x: 320, y: 70, label: B, style: 'tick', dy: 26 },
            { x: 465, y: 70, label: C, style: 'tick', dy: 26 }
          ]
        });
        return {
          id: `I2_P2_ALG2_${A}${I}${B}${C}_${half}_${bc}`,
          skillId: 'I2_PRE_ALGEBRE_SEG',
          skillLabel: 'Raisonnement en deux étapes (soustraction puis milieu)',
          prompt: `Les points ${A}, ${I}, ${B} et ${C} sont alignés dans cet ordre. Observe le codage sur [${A}${B}].<br>Sachant que la longueur totale <span class="math-inline">${A}${C} = ${ac} cm</span> et que <span class="math-inline">${B}${C} = ${bc} cm</span>, calcule la longueur <span class="math-inline">${A}${I}</span> (en cm) :`,
          svgHtml: fig,
          inputType: 'number',
          keypad: 'number',
          unitSuffix: 'cm',
          answer: String(half),
          displayAnswer: `${half} cm`,
          hint: `Étape 1 : calcule d'abord ${A}${B} = ${A}${C} − ${B}${C}. Étape 2 : utilise le fait que ${I} est le milieu de [${A}${B}].`,
          explanation: `1) <span class="math-inline">${A}${B} = ${ac} − ${bc} = ${2 * half} cm</span>.<br>2) Comme ${I} est le milieu de [${A}${B}], <span class="math-inline">${A}${I} = ${2 * half} ÷ 2 = <strong>${half} cm</strong></span>.`,
          diagnose(raw) {
            if (Number(raw) === 2 * half) {
              return `${2 * half} cm est la longueur de tout le segment <strong>[${A}${B}]</strong> ! On te demande <strong>${A}${I}</strong>, qui en est la moitié.`;
            }
            return null;
          }
        };
      }
    },

    // 5. Médiatrice d'un segment : double codage, équidistance et réciproque
    mediatriceDefinitionPropriete() {
      const [A, I, B] = GeoLabels.triplet();
      const M = GeoLabels.otherPoint([A, I, B]);
      const lineN = GeoLabels.line();
      const mode = MathFmt.randInt(0, 2);

      if (mode === 0) {
        const fig = SVGTools.geometryFigure({
          width: 460, height: 220,
          segments: [
            { x1: 80,  y1: 120, x2: 230, y2: 120, ticks: 1 },
            { x1: 230, y1: 120, x2: 380, y2: 120, ticks: 1 }
          ],
          lines: [{ x1: 230, y1: 25, x2: 230, y2: 205, label: lineN, labelPos: { x: 244, y: 40 }, color: '#16A34A' }],
          rightAngles: [{ vx: 230, vy: 120, ax: 280, ay: 120, bx: 230, by: 70 }],
          points: [
            { x: 80,  y: 120, label: A, style: 'tick', dy: 26 },
            { x: 230, y: 120, label: I, style: 'tick', dx: -14, dy: 26 },
            { x: 380, y: 120, label: B, style: 'tick', dy: 26 }
          ]
        });
        const right = `La droite ${lineN} est la médiatrice du segment [${A}${B}]`;
        return {
          id: `I2_P2_MED_DEF_${A}${B}`,
          skillId: 'I2_MEDIATRICE',
          skillLabel: 'Définition de la médiatrice d’un segment',
          prompt: `Observe les deux codages sur la figure. Quelle affirmation est <strong>exacte</strong> ?`,
          svgHtml: fig,
          inputType: 'choice',
          choices: MathFmt.shuffle([
            right,
            `La droite ${lineN} est parallèle au segment [${A}${B}]`,
            `Le segment [${A}${B}] est la médiatrice de ${lineN}`,
            `La droite ${lineN} est seulement perpendiculaire sans passer par le milieu`
          ]),
          answer: right,
          displayAnswer: right,
          hint: 'La médiatrice d’un segment est la droite perpendiculaire à ce segment en son milieu.',
          explanation: `La droite ${lineN} est perpendiculaire à [${A}${B}] (petit carré) et passe par son milieu ${I} (codage /) : c’est donc <strong>la médiatrice du segment [${A}${B}]</strong>.`
        };
      } else if (mode === 1) {
        const dist = MathFmt.randInt(4, 14);
        const fig = SVGTools.geometryFigure({
          width: 460, height: 230,
          segments: [
            { x1: 80,  y1: 165, x2: 230, y2: 165, ticks: 1 },
            { x1: 230, y1: 165, x2: 380, y2: 165, ticks: 1 },
            { x1: 80,  y1: 165, x2: 230, y2: 55,  dashed: true, noEndTicks: true, label: `${dist} cm`, labelPos: { x: 135, y: 100 }, color: '#0369A1' },
            { x1: 380, y1: 165, x2: 230, y2: 55,  dashed: true, noEndTicks: true, label: '?', labelPos: { x: 320, y: 100 }, color: '#DC2626' }
          ],
          lines: [{ x1: 230, y1: 20, x2: 230, y2: 215, label: lineN, labelPos: { x: 245, y: 34 }, color: '#16A34A' }],
          rightAngles: [{ vx: 230, vy: 165, ax: 280, ay: 165, bx: 230, by: 115 }],
          points: [
            { x: 80,  y: 165, label: A, style: 'tick', dy: 26 },
            { x: 380, y: 165, label: B, style: 'tick', dy: 26 },
            { x: 230, y: 55,  label: M, style: 'cross', dx: -16, dy: -6, color: '#DC2626' }
          ]
        });
        return {
          id: `I2_P2_MED_EQU_${A}${B}_${dist}`,
          skillId: 'I2_MEDIATRICE',
          skillLabel: 'Propriété d’équidistance de la médiatrice',
          prompt: `La droite ${lineN} est la médiatrice de [${A}${B}] et <span class="math-inline">${M} ∈ ${lineN}</span>. Sachant que <span class="math-inline">${M}${A} = ${dist} cm</span>, quelle est la distance <span class="math-inline">${M}${B}</span> (en cm) ?`,
          svgHtml: fig,
          inputType: 'number',
          keypad: 'number',
          unitSuffix: 'cm',
          answer: String(dist),
          displayAnswer: `${dist} cm`,
          hint: 'Tout point de la médiatrice d’un segment est à égale distance (équidistant) de ses extrémités.',
          explanation: `Comme ${M} appartient à la médiatrice de [${A}${B}], ${M} est équidistant de ${A} et ${B} : <span class="math-inline">${M}${B} = ${M}${A} = <strong>${dist} cm</strong></span>.`
        };
      } else {
        const d = MathFmt.randInt(5, 15);
        const trap = `Le point ${M} est forcément le milieu du segment [${A}${B}]`;
        const right = `Le point ${M} appartient à la médiatrice du segment [${A}${B}]`;
        return {
          id: `I2_P2_MED_REC_${A}${B}_${d}`,
          skillId: 'I2_MEDIATRICE',
          skillLabel: 'Propriété caractéristique (réciproque) de la médiatrice',
          prompt: `On sait que <span class="math-inline">${M}${A} = ${d} cm</span> et <span class="math-inline">${M}${B} = ${d} cm</span>. Que peut-on en déduire avec certitude pour le point ${M} ?`,
          inputType: 'choice',
          choices: MathFmt.shuffle([
            right,
            trap,
            `Les points ${A}, ${M} et ${B} sont forcément alignés`,
            `La droite (${A}${B}) est la médiatrice de [${M}${A}]`
          ]),
          answer: right,
          displayAnswer: right,
          hint: 'Si un point est équidistant des extrémités d’un segment, il peut être n’importe où sur la médiatrice (pas uniquement au milieu !).',
          explanation: `Puisque <span class="math-inline">${M}${A} = ${M}${B} = ${d} cm</span>, le point ${M} est équidistant de ${A} et ${B} : il appartient donc à <strong>la médiatrice du segment [${A}${B}]</strong>.`,
          diagnose(raw) {
            if (raw === trap) {
              return `Attention ! Pour être le <em>milieu</em> de [${A}${B}], il faudrait en plus que ${M} soit aligné avec ${A} et ${B}. N’importe quel point de la médiatrice (en haut ou en bas) vérifie ${M}${A} = ${M}${B} !`;
            }
            return null;
          }
        };
      }
    },

    // 6. Propriété des deux perpendiculaires à une même droite
    doublePerpendicularite() {
      const [d1, d2, h] = MathFmt.pick([['(d₁)', '(d₂)', '(h)'], ['(m)', '(n)', '(p)'], ['(r)', '(s)', '(Δ)']]);
      const fig = SVGTools.geometryFigure({
        width: 460, height: 220,
        lines: [
          { x1: 60, y1: 65,  x2: 400, y2: 92,  label: d1, labelPos: { x: 382, y: 76 } },
          { x1: 50, y1: 165, x2: 390, y2: 192, label: d2, labelPos: { x: 372, y: 176 } },
          { x1: 185, y1: 20, x2: 155, y2: 210, label: h,  labelPos: { x: 172, y: 28 }, color: '#0369A1' }
        ],
        rightAngles: [
          { vx: 177.2, vy: 74.2, ax: 240, ay: 79.2, bx: 168, by: 135 },
          { vx: 162.5, vy: 173.9, ax: 230, ay: 179.2, bx: 155, by: 210 }
        ]
      });
      const right = `${d1} // ${d2} (elles sont parallèles)`;
      return {
        id: `I2_P2_DBLP_${d1}_${d2}`,
        skillId: 'I2_POSITIONS_DROITES',
        skillLabel: 'Propriété : deux droites perpendiculaires à une même droite sont parallèles',
        prompt: `Observe les codages : on a <span class="math-inline">${d1} ⊥ ${h}</span> et <span class="math-inline">${d2} ⊥ ${h}</span>. Quelle conclusion peut-on en tirer pour <strong>${d1}</strong> et <strong>${d2}</strong> ?`,
        svgHtml: fig,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          right,
          `${d1} ⊥ ${d2} (elles sont perpendiculaires)`,
          `${d1} et ${d2} se coupent sur ${h}`,
          `On ne peut rien conclure`
        ]),
        answer: right,
        displayAnswer: `${d1} // ${d2}`,
        hint: 'Propriété du cours : si deux droites sont perpendiculaires à une même troisième droite, alors elles sont...',
        explanation: `Deux droites perpendiculaires à une même troisième droite ${h} sont <strong>parallèles</strong> entre elles : <strong>${d1} // ${d2}</strong>.`
      };
    }
  },

  // Ponton 1 : pioche stratifiée (6 questions)
  generateStage1() {
    const g = this.generators;
    return [
      g.notationsTraduction.bind(g),
      g.codagesDirects.bind(g),
      g.appartenanceDirecte.bind(g),
      g.milieuCalculDirect.bind(g),
      g.notationsTraduction.bind(g),
      g.milieuCalculDirect.bind(g)
    ];
  },

  // Ponton 2 : pioche stratifiée (8 questions)
  generateStage2() {
    const g = this.generators;
    return [
      g.subtiliteDemiDroite.bind(g),
      g.subtiliteDroiteIllimitee.bind(g),
      g.oeilContreCodage.bind(g),
      g.preAlgebreSegments.bind(g),
      g.mediatriceDefinitionPropriete.bind(g),
      g.doublePerpendicularite.bind(g),
      g.preAlgebreSegments.bind(g),
      g.mediatriceDefinitionPropriete.bind(g)
    ];
  },

  generateSpiralPool(count) {
    const g = this.generators;
    const fns = [
      g.notationsTraduction, g.codagesDirects, g.subtiliteDemiDroite,
      g.subtiliteDroiteIllimitee, g.preAlgebreSegments,
      g.mediatriceDefinitionPropriete, g.doublePerpendicularite
    ];
    return App.buildStratifiedDeck(fns.map(fn => fn.bind(g)), count);
  },

  // ==========================================================================
  // PONTON 4 — LE VOYAGE : LA CARTE AU TRÉSOR DU PHARE D'EUCLIDE (5 paliers)
  // ==========================================================================
  generateStage4() {
    const halfDist = MathFmt.pick([3.4, 4.2, 4.8, 5.6, 6.4]);
    const halfStr = MathFmt.formatDec(halfDist);
    const fullStr = MathFmt.formatDec(+(halfDist * 2).toFixed(1));
    const tDist = MathFmt.pick([6.5, 7.5, 8.4, 9.2]);
    const tStr = MathFmt.formatDec(tDist);

    const voyageMapSvg = SVGTools.geometryFigure({
      width: 540, height: 250,
      lines: [
        { x1: 40, y1: 185, x2: 500, y2: 185, label: '(c)', labelPos: { x: 485, y: 170 } },
        { x1: 270, y1: 20, x2: 270, y2: 235, label: '(m)', labelPos: { x: 285, y: 34 }, color: '#16A34A' }
      ],
      segments: [
        { x1: 110, y1: 185, x2: 270, y2: 185, ticks: 2 },
        { x1: 270, y1: 185, x2: 430, y2: 185, ticks: 2 },
        { x1: 110, y1: 185, x2: 270, y2: 65, dashed: true, noEndTicks: true, label: `${tStr} km`, labelPos: { x: 165, y: 112 }, color: '#0369A1' },
        { x1: 430, y1: 185, x2: 270, y2: 65, dashed: true, noEndTicks: true, color: '#DC2626' }
      ],
      rightAngles: [{ vx: 270, vy: 185, ax: 320, ay: 185, bx: 270, by: 135 }],
      points: [
        { x: 65,  y: 185, label: 'R', style: 'cross', dy: -14, color: '#0369A1' },
        { x: 110, y: 185, label: 'A', style: 'tick', dy: 26 },
        { x: 270, y: 185, label: 'I', style: 'tick', dx: -14, dy: 26 },
        { x: 430, y: 185, label: 'B', style: 'tick', dy: 26 },
        { x: 270, y: 65,  label: 'T', style: 'cross', dx: -16, dy: -6, color: '#DC2626' }
      ]
    });

    return [
      {
        id: 'I2_VOY_1',
        skillId: 'I2_APPARTENANCE_ALIGN',
        skillLabel: 'Palier 1/5 — Lecture du chenal principal',
        storyContext: '🗺️ <strong>Le Voyage — La Carte au Trésor du Phare d’Euclide (Palier 1/5) :</strong> Deux phares A et B bordent le chenal rectiligne (c). Un récif R est aligné avec A et B, à l’ouest de A.',
        prompt: 'Le récif R est-il sur la demi-droite <strong>[AB)</strong> ? Choisis la proposition exacte :',
        svgHtml: voyageMapSvg,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          'R ∉ [AB) car la demi-droite démarre en A vers B',
          'R ∈ [AB) car R, A et B sont alignés',
          'R ∉ (AB) car R est à gauche du phare A',
          'R ∈ [AB] car il est sur le chenal (c)'
        ]),
        answer: 'R ∉ [AB) car la demi-droite démarre en A vers B',
        displayAnswer: 'R ∉ [AB)',
        hint: 'La demi-droite [AB) a pour origine A et part vers B (vers l’est).',
        explanation: 'R est situé avant l’origine A, donc <strong>R ∉ [AB)</strong> (en revanche R ∈ (AB)).'
      },
      {
        id: `I2_VOY_2_${halfStr}`,
        skillId: 'I2_PRE_ALGEBRE_SEG',
        skillLabel: 'Palier 2/5 — Distance entre les deux phares',
        storyContext: `⚓ <strong>La Carte au Trésor du Phare d’Euclide (Palier 2/5) :</strong> La bouée centrale I est placée à <strong>${halfStr} km</strong> du phare A.`,
        prompt: 'Grâce au codage sur [AB], calcule la distance totale <span class="math-inline">AB</span> entre les deux phares (en km) :',
        svgHtml: voyageMapSvg,
        inputType: 'number',
        keypad: 'decimal',
        unitSuffix: 'km',
        answer: fullStr,
        displayAnswer: `${fullStr} km`,
        hint: 'I est le milieu de [AB], donc AB = 2 × AI.',
        explanation: `<span class="math-inline">AB = 2 × ${halfStr} = <strong>${fullStr} km</strong></span>.`
      },
      {
        id: 'I2_VOY_3',
        skillId: 'I2_MEDIATRICE',
        skillLabel: 'Palier 3/5 — Identification de la passe secrète (m)',
        storyContext: '🧭 <strong>La Carte au Trésor du Phare d’Euclide (Palier 3/5) :</strong> La droite (m) coupe perpendiculairement le segment [AB] en son milieu I.',
        prompt: 'Quel nom géométrique porte la droite <strong>(m)</strong> par rapport au segment [AB] ?',
        svgHtml: voyageMapSvg,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          'La médiatrice du segment [AB]',
          'La parallèle au segment [AB]',
          'La demi-droite [IB)',
          'La corde du segment [AB]'
        ]),
        answer: 'La médiatrice du segment [AB]',
        displayAnswer: 'La médiatrice du segment [AB]',
        hint: 'Droite perpendiculaire à un segment en son milieu.',
        explanation: 'La droite (m) est <strong>la médiatrice du segment [AB]</strong>.'
      },
      {
        id: `I2_VOY_4_${tStr}`,
        skillId: 'I2_MEDIATRICE',
        skillLabel: 'Palier 4/5 — Triangulation du coffre immergé T',
        storyContext: `💎 <strong>La Carte au Trésor du Phare d’Euclide (Palier 4/5) :</strong> Le trésor T est situé sur la droite (m), à <span class="math-inline">${tStr} km</span> du phare A.`,
        prompt: 'Quelle est la distance exacte <span class="math-inline">TB</span> entre le trésor T et le phare B (en km) ?',
        svgHtml: voyageMapSvg,
        inputType: 'number',
        keypad: 'decimal',
        unitSuffix: 'km',
        answer: tStr,
        displayAnswer: `${tStr} km`,
        hint: 'Tout point de la médiatrice de [AB] est équidistant de A et B.',
        explanation: `T est sur la médiatrice de [AB], donc <span class="math-inline">TB = TA = <strong>${tStr} km</strong></span>.`
      },
      {
        id: 'I2_VOY_5',
        skillId: 'I2_POSITIONS_DROITES',
        skillLabel: 'Palier 5/5 — Route de sortie parallèle',
        storyContext: '⛵ <strong>La Carte au Trésor du Phare d’Euclide (Palier 5/5) :</strong> Le capitaine trace une route (s) passant par T et perpendiculaire à (m).',
        prompt: 'Sachant que <span class="math-inline">(c) ⊥ (m)</span> et que <span class="math-inline">(s) ⊥ (m)</span>, quelle est la position de <strong>(s)</strong> par rapport à <strong>(c)</strong> ?',
        svgHtml: voyageMapSvg,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          'Les droites (s) et (c) sont parallèles : (s) // (c)',
          'Les droites (s) et (c) sont perpendiculaires : (s) ⊥ (c)',
          'Les droites (s) et (c) se coupent en I',
          'On ne peut pas le savoir sans rapporteur'
        ]),
        answer: 'Les droites (s) et (c) sont parallèles : (s) // (c)',
        displayAnswer: 'Les droites (s) et (c) sont parallèles : (s) // (c)',
        hint: 'Deux droites perpendiculaires à une même droite (m) sont...',
        explanation: 'Elles sont parallèles entre elles : <strong>(s) // (c)</strong>.'
      }
    ];
  },

  // ==========================================================================
  // ÉPREUVE 5 (BONUS) — L'ÉNIGME DU PIRATE EN 2 ACTES (Quadrillage 16 bouées)
  // ==========================================================================
  generateStage5() {
    const [R, S, T, U] = MathFmt.shuffle(['R', 'S', 'T', 'U', 'E', 'F', 'G', 'H']).slice(0, 4);
    const d1 = MathFmt.randInt(5, 9);    // RI = d1 -> RS = 2*d1 (10 à 18)
    const d2 = MathFmt.randInt(3, 8);    // SV = d2 -> RV = 2*d1 + d2 (13 à 26)
    const d3 = MathFmt.randInt(12, 24);  // MR = d3 -> MS = d3 (12 à 24)
    const rs = 2 * d1;
    const rv = rs + d2;
    const code = `${rv}${d3}`; // Code à 4 chiffres : RV suivi de MS

    // Quadrillage 8 colonnes (A..H, index 0..7) x 5 lignes (1..5, index 0..4)
    const x0 = 64, y0 = 48, dx = 68, dy = 58;
    const gx = (c) => x0 + c * dx;
    const gy = (r) => y0 + r * dy;

    // R en B3 (c=1, r=2) et S en F3 (c=5, r=2) -> Médiatrice de [RS] = Colonne D (c=3)
    const isSouth = MathFmt.randInt(0, 1) === 0;
    const tRow = isSouth ? 1 : 3; // T en B2 (c=1, r=1) ou B4 (c=1, r=3)
    const tGridName = isSouth ? 'B2' : 'B4';
    const targetGridName = isSouth ? 'D4' : 'D2';

    // 16 bouées candidates placées sur des nœuds du quadrillage (aucune droite pré-tracée !)
    const rawBuoys = [
      { c: 3, r: 3, grid: 'D4', isTarget: isSouth },
      { c: 3, r: 1, grid: 'D2', isTarget: !isSouth },
      { c: 3, r: 2, grid: 'D3', diag: `La bouée en D3 est bien le milieu de [${R}${S}], mais l'indice 2 précise qu'elle n'est pas alignée avec ${R} et ${S} !` },
      { c: 3, r: 0, grid: 'D1', diag: `La bouée en D1 est bien sur la médiatrice de [${R}${S}], mais elle n'appartient pas à la demi-droite [${T}${U}) !` },
      { c: 3, r: 4, grid: 'D5', diag: `La bouée en D5 est bien sur la médiatrice de [${R}${S}], mais elle n'appartient pas à la demi-droite [${T}${U}) !` },
      { c: 4, r: isSouth ? 4 : 0, grid: isSouth ? 'E5' : 'E1', diag: `Cette bouée est bien sur la demi-droite [${T}${U}), mais elle est plus proche de ${S} que de ${R} (pas sur la médiatrice) !` },
      { c: 0, r: isSouth ? 0 : 4, grid: isSouth ? 'A1' : 'A5', diag: `Piège ! Cette bouée est sur la droite (${T}${U}), mais du mauvais côté de l'origine ${T} : elle n'appartient pas à [${T}${U}).` },
      { c: 2, r: 2, grid: 'C3', diag: `La bouée en C3 est le point ${U} lui-même (donc sur le segment [${T}${U}]), et elle n'est pas équidistante de ${R} et ${S}.` },
      { c: 1, r: isSouth ? 3 : 1, grid: isSouth ? 'B4' : 'B2', diag: `Cette bouée n'est ni sur la médiatrice de [${R}${S}], ni sur la demi-droite [${T}${U}).` },
      { c: 5, r: 1, grid: 'F2', diag: `Cette bouée est juste au-dessus du phare ${S} : elle n'est pas équidistante de ${R} et ${S}.` },
      { c: 5, r: 3, grid: 'F4', diag: `Cette bouée est juste en dessous du phare ${S} : elle n'est pas équidistante de ${R} et ${S}.` },
      { c: 2, r: 1, grid: 'C2', diag: `Cette bouée est plus proche de ${R} que de ${S} (colonne C au lieu de la colonne centrale D).` },
      { c: 2, r: 3, grid: 'C4', diag: `Cette bouée est plus proche de ${R} que de ${S} (colonne C au lieu de la colonne centrale D).` },
      { c: 4, r: 1, grid: 'E2', diag: `Cette bouée est plus proche de ${S} que de ${R} (colonne E au lieu de la colonne centrale D).` },
      { c: 4, r: 3, grid: 'E4', diag: `Cette bouée est plus proche de ${S} que de ${R} (colonne E au lieu de la colonne centrale D).` },
      { c: 6, r: 2, grid: 'G3', diag: `Cette bouée est alignée avec ${R} et ${S} à l'est de ${S}.` }
    ];

    const shuffledBuoys = MathFmt.shuffle(rawBuoys);
    let targetBuoyId = '';
    const buoyDiagMap = {};

    const targets = shuffledBuoys.map((b, idx) => {
      const bName = `B${idx + 1}`;
      if (b.isTarget) targetBuoyId = bName;
      else buoyDiagMap[bName] = b.diag;
      return {
        id: bName,
        label: bName,
        display: `Bouée ${bName} (case ${b.grid})`,
        x: gx(b.c),
        y: gy(b.r)
      };
    });

    const mapSvg = SVGTools.treasureMap({
      width: 600,
      height: 340,
      grid: { cols: 8, rows: 5, x0, y0, dx, dy, colLabels: ['A','B','C','D','E','F','G','H'], rowLabels: ['1','2','3','4','5'] },
      landmarks: [
        { x: gx(1), y: gy(2), label: R, color: '#0E7490' },
        { x: gx(5), y: gy(2), label: S, color: '#0E7490' },
        { x: gx(1), y: gy(tRow), label: T, color: '#7C3AED' },
        { x: gx(2), y: gy(2), label: U, color: '#7C3AED' }
      ],
      targets
    });

    return [
      // ACTE I — LA CARTE (3 coups de pelle parmi 16 bouées sur quadrillage)
      {
        id: `I2_PIR_ACT1_${targetBuoyId}`,
        skillId: 'I2_MEDIATRICE',
        skillLabel: 'Énigme du Pirate · Acte I : Triangulation sur quadrillage (16 bouées)',
        storyContext: '🏴‍☠️ <strong>Les Balises du Phare d’Euclide — Acte I : La Carte (3 coups de pelle) :</strong> Aucune droite n’est tracée ! Reproduis le quadrillage sur ton <strong>ardoise</strong> pour localiser la bouée du coffre.',
        prompt: `Observe les 4 phares placés sur le quadrillage : <strong>${R}</strong> (en B3), <strong>${S}</strong> (en F3), <strong>${T}</strong> (en ${tGridName}) et <strong>${U}</strong> (en C3).<br>
          <strong>Clique sur l'unique bouée</strong> (<span class="math-inline">B1</span> à <span class="math-inline">B16</span>) qui vérifie ces 3 conditions :<br>
          <strong>• Condition 1 :</strong> Elle est <strong>équidistante</strong> de <strong>${R}</strong> et de <strong>${S}</strong>.<br>
          <strong>• Condition 2 :</strong> Elle n’est <strong>pas alignée</strong> avec ${R} et ${S}.<br>
          <strong>• Condition 3 :</strong> Elle appartient à la demi-droite <span class="math-inline">[${T}${U})</span> mais n’appartient pas au segment <span class="math-inline">[${T}${U}]</span>.`,
        svgHtml: mapSvg,
        inputType: 'interactive',
        answer: targetBuoyId,
        displayAnswer: `Bouée ${targetBuoyId} (en ${targetGridName})`,
        diagnoseTarget(clickedId) {
          return buoyDiagMap[clickedId] || null;
        },
        hint: `Sur le quadrillage, ${R} est en B3 et ${S} est en F3 : leur milieu est en D3, donc la médiatrice de [${R}${S}] est toute la colonne verticale D !`,
        progressiveHints: [
          `Les conditions 1 et 2 placent la bouée sur la <strong>colonne D</strong> (médiatrice de [${R}${S}]), en évitant D3. Trace maintenant la demi-droite [${T}${U}) qui part de ${T} (${tGridName}) et passe par ${U} (C3).`,
          `En prolongeant la diagonale de ${T} (${tGridName}) vers ${U} (C3), tu croises la colonne D en <strong>${targetGridName}</strong> (bouée <strong>${targetBuoyId}</strong>). Clique dessus !`
        ],
        explanation: `• Équidistante de ${R} (B3) et ${S} (F3) → la bouée est sur la <strong>médiatrice de [${R}${S}]</strong> (la colonne verticale D).<br>
          • Sur la demi-droite <span class="math-inline">[${T}${U})</span> passant par ${tGridName} puis C3 → elle croise la colonne D en <strong>${targetGridName}</strong>, soit la bouée <strong>${targetBuoyId}</strong> !`
      },
      // ACTE II — LE CODE DU COFFRE (3 essais)
      {
        id: `I2_PIR_ACT2_${code}`,
        skillId: 'I2_PRE_ALGEBRE_SEG',
        skillLabel: 'Énigme du Pirate · Acte II : Calculer les deux distances du cadenas',
        storyContext: `💰 <strong>Les Balises du Phare d’Euclide — Acte II : La Serrure (3 essais) :</strong> Tu as remonté le coffre attaché à la bouée <strong>M (${targetBuoyId} en ${targetGridName})</strong> !`,
        prompt: `Trace la situation sur ton <strong>ardoise</strong> et calcule les deux distances pour composer le <strong>code à 4 chiffres</strong> (en accolant <span class="math-inline">${R}${V}</span> puis <span class="math-inline">M${S}</span>) :<br>
          <strong>• Donnée 1 :</strong> Le point <strong>I</strong> (en D3) est le milieu de <span class="math-inline">[${R}${S}]</span> et <span class="math-inline">${R}I = ${d1} km</span>.<br>
          <strong>• Donnée 2 :</strong> Un récif <strong>${V}</strong> est aligné avec ${R} et ${S} tel que <span class="math-inline">${V} ∈ [${R}${S})</span> et <span class="math-inline">${V} ∉ [${R}${S}]</span>, avec <span class="math-inline">${S}${V} = ${d2} km</span>.<br>
          <strong>• Donnée 3 :</strong> La distance entre la bouée <strong>M</strong> (que tu viens de trouver sur la médiatrice de [${R}${S}]) et le phare ${R} vaut <span class="math-inline">M${R} = ${d3} km</span>.<br>
          <strong>Code :</strong> Accole la valeur de <span class="math-inline">${R}${V}</span> suivie de celle de <span class="math-inline">M${S}</span> :`,
        inputType: 'number',
        keypad: 'number',
        answer: code,
        displayAnswer: `${code} (${R}${V} = ${rv} km et M${S} = ${d3} km)`,
        hint: `1) ${R}${S} = 2 × ${d1} = ${rs} km. 2) Comme ${V} ∈ [${R}${S}) et ${V} ∉ [${R}${S}], ${V} est au-delà de ${S}, donc ${R}${V} = ${rs} + ${d2}. 3) M étant sur la médiatrice de [${R}${S}], M${S} = M${R}.`,
        progressiveHints: [
          `• <span class="math-inline">${R}${S} = 2 × ${d1} = ${rs} km</span>. Comme ${V} est situé après ${S}, <span class="math-inline">${R}${V} = ${rs} + ${d2} = <strong>${rv} km</strong></span>.`,
          `• Comme M appartient à la médiatrice de [${R}${S}], <span class="math-inline">M${S} = M${R} = <strong>${d3} km</strong></span>.<br>Accole <strong>${rv}</strong> et <strong>${d3}</strong> pour ouvrir le coffre !`
        ],
        explanation: `• <span class="math-inline">${R}${S} = 2 × ${d1} = <strong>${rs} km</strong></span>.<br>
          • Comme <span class="math-inline">${V} ∈ [${R}${S})</span> et <span class="math-inline">${V} ∉ [${R}${S}]</span>, ${V} est après ${S} : <span class="math-inline">${R}${V} = ${rs} + ${d2} = <strong>${rv} km</strong></span>.<br>
          • M étant sur la médiatrice de [${R}${S}], <span class="math-inline">M${S} = M${R} = <strong>${d3} km</strong></span>.<br>
          • Le code à 4 chiffres est donc <strong>${code}</strong> !`
      }
    ];
  }
