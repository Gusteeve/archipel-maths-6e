/**
 * ============================================================================
 * ÎLE 5 — LES ANGLES ET LA BISSECTRICE
 * Programme 6ème (Cycle 3) — Standard V3 : Pioche stratifiée, Fiche Méthode,
 * Coups de pouce progressifs (2 niveaux), Ponton 4 (Choisir / Écrire / Réaliser)
 * et Énigme du Pirate en 2 actes (Carte Lagon Corallien -> Cadenas 4 chiffres).
 * ============================================================================
 */
window.ISLANDS_DATA[5] = {
  voyageTitle: "Le Cap du Sextant d'Or et la Rosace de Navigation",
  pirateTitle: "Les Caps du Sextant : Acte I, localise la bouée sur la bissectrice (3 coups de pelle) ; Acte II, déchiffre le code à 4 chiffres (3 essais).",

  methodSheet: `
    <div style="line-height:1.7;">
      <h4 style="color:#0E7490; margin:0 0 8px;">1. Nommer un angle et ses côtés</h4>
      <p style="margin:0 0 10px;">Un angle est formé par <strong>deux demi-droites de même origine</strong> (le sommet).<br>
      Dans la notation <span class="math-inline">AOB</span> (avec un chapeau), la lettre du milieu <strong>O</strong> est toujours le <strong>sommet</strong>, et les côtés sont les demi-droites <span class="math-inline">[OA)</span> et <span class="math-inline">[OB)</span>.</p>

      <h4 style="color:#0E7490; margin:14px 0 8px;">2. Nature d’un angle selon sa mesure</h4>
      <ul style="margin:0 0 10px; padding-left:20px;">
        <li><strong>Angle nul :</strong> <span class="math-inline">0°</span></li>
        <li><strong>Angle aigu :</strong> compris entre <span class="math-inline">0°</span> et <span class="math-inline">90°</span></li>
        <li><strong>Angle droit :</strong> <span class="math-inline">90°</span> (côtés perpendiculaires)</li>
        <li><strong>Angle obtus :</strong> compris entre <span class="math-inline">90°</span> et <span class="math-inline">180°</span></li>
        <li><strong>Angle plat :</strong> <span class="math-inline">180°</span> (les côtés forment une droite)</li>
      </ul>

      <h4 style="color:#0E7490; margin:14px 0 8px;">3. Bissectrice, angles complémentaires et supplémentaires</h4>
      <ul style="margin:0; padding-left:20px;">
        <li><strong>Bissectrice :</strong> la demi-droite qui partage un angle en <strong>deux angles adjacents de même mesure</strong> (chacun vaut la moitié de l’angle total).</li>
        <li><strong>Angles complémentaires :</strong> la somme de leurs mesures vaut <span class="math-inline">90°</span> (angle droit).</li>
        <li><strong>Angles supplémentaires :</strong> la somme de leurs mesures vaut <span class="math-inline">180°</span> (angle plat).</li>
      </ul>
    </div>
  `,

  // Générateur interne de figure d'angles à ouverture exacte (aiguë ou obtuse)
  _buildAngleSvg(opts) {
    const w = opts.width || 480, h = opts.height || 245;
    const vx = opts.vx || 240, vy = opts.vy || 195;
    const len = opts.rayLen || 145;
    let svg = `<svg viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${w}px;" xmlns="http://www.w3.org/2000/svg">`;

    // Arcs d'angles
    (opts.arcs || []).forEach(a => {
      const r = a.r || 42;
      const col = a.color || '#0284C7';
      const sRad = (a.startDeg * Math.PI) / 180;
      const eRad = (a.endDeg * Math.PI) / 180;
      const x1 = +(vx + r * Math.cos(sRad)).toFixed(1);
      const y1 = +(vy - r * Math.sin(sRad)).toFixed(1);
      const x2 = +(vx + r * Math.cos(eRad)).toFixed(1);
      const y2 = +(vy - r * Math.sin(eRad)).toFixed(1);
      const span = a.endDeg - a.startDeg;

      if (Math.abs(span - 90) < 0.1 && !a.forceArc) {
        const sq = 16;
        const p1x = +(vx + sq * Math.cos(sRad)).toFixed(1);
        const p1y = +(vy - sq * Math.sin(sRad)).toFixed(1);
        const p3x = +(vx + sq * Math.cos(eRad)).toFixed(1);
        const p3y = +(vy - sq * Math.sin(eRad)).toFixed(1);
        const p2x = +(p1x + sq * Math.cos(eRad)).toFixed(1);
        const p2y = +(p1y - sq * Math.sin(eRad)).toFixed(1);
        svg += `<polygon points="${vx},${vy} ${p1x},${p1y} ${p2x},${p2y} ${p3x},${p3y}" fill="rgba(22,163,74,0.18)" stroke="#16A34A" stroke-width="2"/>`;
      } else {
        const largeArc = span > 180 ? 1 : 0;
        svg += `<path d="M ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 0 ${x2} ${y2}" fill="none" stroke="${col}" stroke-width="2.3"/>`;
      }

      if (a.ticks) {
        const midRad = (((a.startDeg + a.endDeg) / 2) * Math.PI) / 180;
        const tx1 = +(vx + (r - 5) * Math.cos(midRad)).toFixed(1);
        const ty1 = +(vy - (r - 5) * Math.sin(midRad)).toFixed(1);
        const tx2 = +(vx + (r + 5) * Math.cos(midRad)).toFixed(1);
        const ty2 = +(vy - (r + 5) * Math.sin(midRad)).toFixed(1);
        svg += `<line x1="${tx1}" y1="${ty1}" x2="${tx2}" y2="${ty2}" stroke="${col}" stroke-width="2.2"/>`;
      }

      if (a.label) {
        const midRad = (((a.startDeg + a.endDeg) / 2) * Math.PI) / 180;
        const lr = a.labelR || (r + 22);
        const lx = +(vx + lr * Math.cos(midRad)).toFixed(1);
        const ly = +(vy - lr * Math.sin(midRad) + 4).toFixed(1);
        svg += `<text x="${lx}" y="${ly}" text-anchor="middle" font-family="Lexend, sans-serif" font-size="13.5" font-weight="800" fill="${col}">${a.label}</text>`;
      }
    });

    // Demi-droites
    (opts.rays || []).forEach(ray => {
      const rLen = ray.len || len;
      const rad = (ray.deg * Math.PI) / 180;
      const px = +(vx + rLen * Math.cos(rad)).toFixed(1);
      const py = +(vy - rLen * Math.sin(rad)).toFixed(1);
      const col = ray.color || '#132A3E';
      const dash = ray.dashed ? 'stroke-dasharray="6,4"' : '';
      svg += `<line x1="${vx}" y1="${vy}" x2="${px}" y2="${py}" stroke="${col}" stroke-width="2.6" stroke-linecap="round" ${dash}/>`;

      // Marque du point sur la demi-droite (à 78% de la longueur)
      const ptDist = rLen * 0.78;
      const mx = +(vx + ptDist * Math.cos(rad)).toFixed(1);
      const my = +(vy - ptDist * Math.sin(rad)).toFixed(1);
      const perp = rad + Math.PI / 2;
      svg += `<line x1="${(mx - Math.cos(perp)*5).toFixed(1)}" y1="${(my + Math.sin(perp)*5).toFixed(1)}" x2="${(mx + Math.cos(perp)*5).toFixed(1)}" y2="${(my - Math.sin(perp)*5).toFixed(1)}" stroke="${col}" stroke-width="2.2"/>`;

      if (ray.label) {
        const lx = +(vx + (ptDist + 16) * Math.cos(rad + 0.11)).toFixed(1);
        const ly = +(vy - (ptDist + 16) * Math.sin(rad + 0.11) + 5).toFixed(1);
        svg += `<text x="${lx}" y="${ly}" text-anchor="middle" font-family="Lexend, sans-serif" font-size="15" font-weight="800" fill="${col}">${ray.label}</text>`;
      }
    });

    // Sommet
    svg += `<circle cx="${vx}" cy="${vy}" r="4.5" fill="#132A3E"/>`;
    if (opts.vertexLabel) {
      svg += `<text x="${vx}" y="${vy + 22}" text-anchor="middle" font-family="Lexend, sans-serif" font-size="15.5" font-weight="800" fill="#132A3E">${opts.vertexLabel}</text>`;
    }

    svg += `</svg>`;
    return svg;
  },

  generators: {
    // ========================================================================
    // PONTON 1 — AUTOMATISMES DIRECTS (Minuteur souple 08:00, sans coup de pouce)
    // ========================================================================

    nommerAngleDirect() {
      const [A, O, B] = GeoLabels.triplet();
      const svg = window.ISLANDS_DATA[5]._buildAngleSvg({
        vx: 160, vy: 185,
        vertexLabel: O,
        rays: [
          { deg: 10, label: B },
          { deg: 62, label: A, color: '#0E7490' }
        ],
        arcs: [{ startDeg: 10, endDeg: 62, r: 44, color: '#0284C7' }]
      });
      const ans = `Sommet ${O}, côtés [${O}${A}) et [${O}${B})`;

      return {
        id: `I5_P1_NOM_${A}${O}${B}`,
        skillId: 'I5_VOCABULAIRE_ANGLES',
        skillLabel: 'Identifier le sommet et les côtés d’un angle nommé',
        prompt: `Observe l'angle tracé ci-dessous. Quel est son <strong>sommet</strong> et quels sont ses <strong>deux côtés</strong> ?`,
        svgHtml: svg,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          ans,
          `Sommet ${A}, côtés [${A}${O}) et [${A}${B})`,
          `Sommet ${O}, côtés [${A}${B}] et [${O}${A}]`,
          `Sommet ${B}, côtés (${B}${O}) et (${B}${A})`
        ]),
        answer: ans,
        displayAnswer: ans,
        explanation: `Les deux demi-droites ont pour origine commune le point <strong>${O}</strong> (sommet) : ses côtés sont donc les demi-droites <span class="math-inline">[${O}${A})</span> et <span class="math-inline">[${O}${B})</span>.`
      };
    },

    natureAngleMesureDirect() {
      const bank = [
        { deg: 0,   ans: 'Angle nul',   expl: 'Un angle de 0° a ses deux côtés superposés : c’est un <strong>angle nul</strong>.' },
        { deg: 38,  ans: 'Angle aigu',  expl: '0° < 38° < 90° : c’est un <strong>angle aigu</strong>.' },
        { deg: 74,  ans: 'Angle aigu',  expl: '0° < 74° < 90° : c’est un <strong>angle aigu</strong>.' },
        { deg: 90,  ans: 'Angle droit', expl: 'Un angle de 90° est un <strong>angle droit</strong>.' },
        { deg: 118, ans: 'Angle obtus', expl: '90° < 118° < 180° : c’est un <strong>angle obtus</strong>.' },
        { deg: 152, ans: 'Angle obtus', expl: '90° < 152° < 180° : c’est un <strong>angle obtus</strong>.' },
        { deg: 180, ans: 'Angle plat',  expl: 'Un angle de 180° a ses côtés alignés dans le prolongement l’un de l’autre : c’est un <strong>angle plat</strong>.' }
      ];
      const item = MathFmt.pick(bank);
      const allNatures = ['Angle nul', 'Angle aigu', 'Angle droit', 'Angle obtus', 'Angle plat'];
      const distractors = MathFmt.shuffle(allNatures.filter(n => n !== item.ans)).slice(0, 3);

      return {
        id: `I5_P1_NAT_${item.deg}`,
        skillId: 'I5_NATURE_ANGLES',
        skillLabel: 'Déterminer la nature d’un angle à partir de sa mesure',
        prompt: `Quelle est la <strong>nature</strong> d’un angle qui mesure <span class="math-inline">${item.deg}°</span> ?`,
        inputType: 'choice',
        choices: MathFmt.shuffle([item.ans, ...distractors]),
        answer: item.ans,
        displayAnswer: item.ans,
        explanation: item.expl
      };
    },

    lectureRapporteurDirect() {
      const deg = MathFmt.pick([35, 45, 55, 65, 75, 105, 115, 125, 135, 145]);
      return {
        id: `I5_P1_RAPP_${deg}`,
        skillId: 'I5_RAPPORTEUR',
        skillLabel: 'Lire la mesure d’un angle sur un rapporteur',
        prompt: `Lis la mesure (en degrés) de l'angle représenté sur le rapporteur ci-dessous :`,
        svgHtml: SVGTools.protractor({ angle: deg, rotation: 0 }),
        inputType: 'number',
        keypad: 'number',
        unitSuffix: '°',
        answer: [String(deg), `${deg}°`],
        displayAnswer: `${deg}°`,
        explanation: `Le côté noir est aligné sur la graduation <span class="math-inline">0°</span> et le côté rouge indique exactement <span class="math-inline"><strong>${deg}°</strong></span>.`
      };
    },

    bissectriceMoitieDirect() {
      const [A, O, B] = GeoLabels.triplet();
      const Z = GeoLabels.otherPoint([A, O, B]);
      const half = MathFmt.randInt(18, 42);
      const total = half * 2;

      return {
        id: `I5_P1_BISS_${A}${O}${B}_${total}`,
        skillId: 'I5_BISSECTRICE',
        skillLabel: 'Calculer la moitié d’un angle partagé par sa bissectrice',
        prompt: `Un angle mesure <span class="math-inline">${total}°</span>. La demi-droite <span class="math-inline">[${O}${Z})</span> est la <strong>bissectrice</strong> de cet angle.<br>Quelle est la mesure (en degrés) de chacun des deux angles formés ?`,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: '°',
        answer: [String(half), `${half}°`],
        displayAnswer: `${half}°`,
        explanation: `La bissectrice partage un angle en deux angles de même mesure : <span class="math-inline">${total}° ÷ 2 = <strong>${half}°</strong></span>.`
      };
    },

    supplementaireDirect() {
      const a = MathFmt.randInt(35, 135);
      const supp = 180 - a;
      return {
        id: `I5_P1_SUPP_${a}`,
        skillId: 'I5_ANGLES_CALCULS',
        skillLabel: 'Calculer la mesure d’un angle supplémentaire (angle plat 180°)',
        prompt: `Deux angles sont <strong>supplémentaires</strong> (ils forment ensemble un angle plat de <span class="math-inline">180°</span>).<br>L’un des deux mesure <span class="math-inline">${a}°</span>. Quelle est la mesure (en degrés) de l’autre angle ?`,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: '°',
        answer: [String(supp), `${supp}°`],
        displayAnswer: `${supp}°`,
        explanation: `Deux angles supplémentaires ont une somme égale à <span class="math-inline">180°</span> : <span class="math-inline">180° − ${a}° = <strong>${supp}°</strong></span>.`
      };
    },

    complementaireDirect() {
      const a = MathFmt.randInt(18, 72);
      const comp = 90 - a;
      return {
        id: `I5_P1_COMP_${a}`,
        skillId: 'I5_ANGLES_CALCULS',
        skillLabel: 'Calculer la mesure d’un angle complémentaire (angle droit 90°)',
        prompt: `Deux angles sont <strong>complémentaires</strong> (ils forment ensemble un angle droit de <span class="math-inline">90°</span>).<br>L’un des deux mesure <span class="math-inline">${a}°</span>. Quelle est la mesure (en degrés) de l’autre angle ?`,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: '°',
        answer: [String(comp), `${comp}°`],
        displayAnswer: `${comp}°`,
        explanation: `Deux angles complémentaires ont une somme égale à <span class="math-inline">90°</span> : <span class="math-inline">90° − ${a}° = <strong>${comp}°</strong></span>.`
      };
    },

    // ========================================================================
    // PONTON 2 — APPROFONDISSEMENT & PIÈGES (2 coups de pouce progressifs)
    // ========================================================================

    piegeLongueurCotes() {
      const deg = MathFmt.pick([45, 50, 55]);
      const svg = `
        <div style="display:flex; flex-wrap:wrap; gap:16px; justify-content:center; width:100%;">
          ${window.ISLANDS_DATA[5]._buildAngleSvg({
            width: 220, height: 170, vx: 45, vy: 135, rayLen: 75, vertexLabel: 'O',
            rays: [{ deg: 0, label: 'B' }, { deg: deg, label: 'A', color: '#0E7490' }],
            arcs: [{ startDeg: 0, endDeg: deg, r: 32, label: `${deg}°` }]
          })}
          ${window.ISLANDS_DATA[5]._buildAngleSvg({
            width: 240, height: 170, vx: 45, vy: 135, rayLen: 155, vertexLabel: 'I',
            rays: [{ deg: 0, label: 'N' }, { deg: deg, label: 'M', color: '#D97706' }],
            arcs: [{ startDeg: 0, endDeg: deg, r: 32, color: '#D97706', label: '?' }]
          })}
        </div>
      `;
      const ans = `${deg}°`;

      return {
        id: `I5_P2_LONG_${deg}`,
        skillId: 'I5_NATURE_ANGLES',
        skillLabel: 'Comprendre que l’ouverture d’un angle ne dépend pas de la longueur des traits',
        prompt: `Les deux angles ci-dessous ont exactement le <strong>même écartement</strong>, mais les demi-droites de sommet <strong>I</strong> sont tracées deux fois plus longues.<br>Quelle est la mesure du second angle ?`,
        svgHtml: svg,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          ans,
          `${deg * 2}°`,
          `${Math.round(deg / 2)}°`,
          `180°`
        ]),
        answer: ans,
        displayAnswer: `${deg}°`,
        hints: [
          'Les côtés d’un angle sont des demi-droites illimitées : la longueur du trait dessiné sur la feuille n’a aucune influence sur l’angle.',
          `Un angle mesure uniquement l’<strong>écartement</strong> entre ses deux côtés : ils ont donc exactement la même mesure (${deg}°).`
        ],
        explanation: `La mesure d’un angle dépend uniquement de l’<strong>écartement</strong> entre ses côtés, jamais de la longueur dessinée : les deux angles mesurent <strong>${deg}°</strong>.`
      };
    },

    bissectriceAngleTotal() {
      const half = MathFmt.pick([24, 28, 32, 36, 42, 46]);
      const total = half * 2;
      const supp = 180 - total;

      const svg = window.ISLANDS_DATA[5]._buildAngleSvg({
        vx: 240, vy: 200, vertexLabel: 'O',
        rays: [
          { deg: 0, label: 'E' },
          { deg: half, label: 'Z', color: '#D97706', dashed: true },
          { deg: total, label: 'P', color: '#0E7490' },
          { deg: 180, label: 'W' }
        ],
        arcs: [
          { startDeg: 0, endDeg: half, r: 42, color: '#D97706', ticks: true, label: `${half}°`, labelR: 68 },
          { startDeg: half, endDeg: total, r: 50, color: '#D97706', ticks: true },
          { startDeg: total, endDeg: 180, r: 44, color: '#DC2626', label: '?', labelR: 68 }
        ]
      });

      return {
        id: `I5_P2_BISSTOT_${half}_${supp}`,
        skillId: 'I5_BISSECTRICE',
        skillLabel: 'Combiner bissectrice et angle plat (180°)',
        prompt: `Les points <strong>W, O, E</strong> sont alignés dans cet ordre (angle plat de <span class="math-inline">180°</span>). La demi-droite orange <span class="math-inline">[OZ)</span> est la <strong>bissectrice</strong> de l’angle formé par <span class="math-inline">[OE)</span> et <span class="math-inline">[OP)</span>, et l’un des deux demi-angles mesure <span class="math-inline">${half}°</span>.<br>Calcule la mesure (en degrés) de l’angle rouge marqué <strong>?</strong> :`,
        svgHtml: svg,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: '°',
        answer: [String(supp), `${supp}°`],
        displayAnswer: `${supp}°`,
        hints: [
          `Étape 1 : Comme [OZ) est la bissectrice, l’angle complet entre [OE) et [OP) mesure <span class="math-inline">2 × ${half}° = ${total}°</span>.`,
          `Étape 2 : W, O, E sont alignés (180°), donc l’angle rouge vaut <span class="math-inline">180° − ${total}°</span>.`
        ],
        explanation: `1) Par la bissectrice [OZ), l’angle entre [OE) et [OP) vaut <span class="math-inline">2 × ${half}° = ${total}°</span>.<br>2) Comme (EW) est un angle plat (180°), l’angle rouge vaut <span class="math-inline">180° − ${total}° = <strong>${supp}°</strong></span>.`,
        diagnose(raw) {
          const v = Number(String(raw).replace('°', '').trim());
          if (v === total) {
            return `${total}° est l’angle complet à droite (entre [OE) et [OP)), mais on te demande l’angle rouge supplémentaire à gauche : calcule 180° − ${total}° !`;
          }
          if (v === 180 - half) {
            return `Attention : tu n’as soustrait qu’une seule moitié (${half}°) à 180° ! L’angle de droite mesure 2 × ${half}° = ${total}°.`;
          }
          return null;
        }
      };
    },

    deductionAnglePlatMulti() {
      const a = MathFmt.randInt(34, 58);
      const b = MathFmt.randInt(46, 74);
      const c = 180 - a - b;

      const svg = window.ISLANDS_DATA[5]._buildAngleSvg({
        vx: 240, vy: 195, vertexLabel: 'O',
        rays: [
          { deg: 0, label: 'E' },
          { deg: a, label: 'M', color: '#0E7490' },
          { deg: a + b, label: 'N', color: '#D97706' },
          { deg: 180, label: 'W' }
        ],
        arcs: [
          { startDeg: 0, endDeg: a, r: 44, color: '#0E7490', label: `${a}°`, labelR: 68 },
          { startDeg: a, endDeg: a + b, r: 54, color: '#D97706', label: `${b}°`, labelR: 78 },
          { startDeg: a + b, endDeg: 180, r: 44, color: '#DC2626', label: '?', labelR: 68 }
        ]
      });

      return {
        id: `I5_P2_PLAT3_${a}_${b}`,
        skillId: 'I5_ANGLES_CALCULS',
        skillLabel: 'Déduire un angle manquant dans un angle plat (180°)',
        prompt: `Les points <strong>W, O, E</strong> sont alignés dans cet ordre (angle plat de <span class="math-inline">180°</span>).<br>Calcule la mesure (en degrés) de l'angle inconnu marqué <strong>?</strong> :`,
        svgHtml: svg,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: '°',
        answer: [String(c), `${c}°`],
        displayAnswer: `${c}°`,
        hints: [
          'Les points W, O, E sont alignés : la somme des trois angles côte à côte vaut donc 180°.',
          `Additionne d’abord les deux angles connus (<span class="math-inline">${a}° + ${b}° = ${a + b}°</span>), puis soustrais ce total à <span class="math-inline">180°</span>.`
        ],
        explanation: `<span class="math-inline">180° − (${a}° + ${b}°) = 180° − ${a + b}° = <strong>${c}°</strong></span>.`
      };
    },

    reconnaitreBissectriceCodage() {
      const a1 = MathFmt.randInt(31, 44);
      const a2 = a1 + MathFmt.pick([2, 3, 4]);
      const total = a1 + a2;
      const ans = `Non, car les deux angles adjacents n’ont pas la même mesure (${a1}° ≠ ${a2}°)`;

      return {
        id: `I5_P2_RECBISS_${a1}_${a2}`,
        skillId: 'I5_BISSECTRICE',
        skillLabel: 'Vérifier si une demi-droite est bissectrice à partir des mesures',
        prompt: `Un angle total mesure <span class="math-inline">${total}°</span>. Une demi-droite intérieure le partage en deux angles adjacents mesurant <span class="math-inline">${a1}°</span> et <span class="math-inline">${a2}°</span>.<br>Cette demi-droite est-elle la <strong>bissectrice</strong> de l’angle ?`,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          ans,
          `Oui, car ${a1}° + ${a2}° = ${total}°`,
          `Oui, car les deux angles sont aigus`,
          `Non, car la somme devrait valoir 180°`
        ]),
        answer: ans,
        displayAnswer: ans,
        hints: [
          'La somme des deux parts vaut bien le total, mais quelle condition supplémentaire exige la définition de la bissectrice ?',
          `La bissectrice doit partager l’angle en deux parts <strong>strictement égales</strong> : compare ${a1}° et ${a2}°.`
        ],
        explanation: `<strong>Non !</strong> Pour être la bissectrice, les deux angles adjacents doivent avoir exactement la <strong>même mesure</strong> ; ici <span class="math-inline">${a1}° ≠ ${a2}°</span>.`
      };
    },

    deductionAngleDroitEtBissectrice() {
      const part1 = MathFmt.pick([24, 28, 32, 36, 40]);
      const half = part1 / 2;
      const rest = 90 - part1;
      const ans = rest + half;

      const svg = window.ISLANDS_DATA[5]._buildAngleSvg({
        vx: 165, vy: 200, vertexLabel: 'O',
        rays: [
          { deg: 0, label: 'B' },
          { deg: rest, label: 'M', color: '#0E7490' },
          { deg: rest + half, label: 'Z', color: '#D97706', dashed: true },
          { deg: 90, label: 'A' }
        ],
        arcs: [
          { startDeg: 0, endDeg: 90, r: 22 },
          { startDeg: 0, endDeg: rest, r: 52, color: '#0E7490', label: `${rest}°`, labelR: 74 },
          { startDeg: rest, endDeg: rest + half, r: 62, color: '#D97706', ticks: true },
          { startDeg: rest + half, endDeg: 90, r: 68, color: '#D97706', ticks: true }
        ]
      });

      return {
        id: `I5_P2_DRBISS_${part1}`,
        skillId: 'I5_BISSECTRICE',
        skillLabel: 'Combiner angle droit (90°) et bissectrice par déduction',
        prompt: `Sur la figure ci-dessous, l'angle formé par <span class="math-inline">[OA)</span> et <span class="math-inline">[OB)</span> est un <strong>angle droit</strong> (<span class="math-inline">90°</span>), l'angle marqué en bleu mesure <span class="math-inline">${rest}°</span>, et la demi-droite orange <span class="math-inline">[OZ)</span> est la <strong>bissectrice</strong> du reste.<br>Calcule la mesure (en degrés) de l'angle formé par <span class="math-inline">[OB)</span> et <span class="math-inline">[OZ)</span> :`,
        svgHtml: svg,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: '°',
        answer: [String(ans), `${ans}°`],
        displayAnswer: `${ans}°`,
        hints: [
          `Étape 1 : Soustrais l'angle bleu (${rest}°) à l'angle droit (90°) pour trouver l'angle partagé par la bissectrice orange.`,
          `Étape 2 : L'angle restant vaut <span class="math-inline">90° − ${rest}° = ${part1}°</span>. Prends-en la moitié (${half}°) et ajoute-la à ${rest}° !`
        ],
        explanation: `1) Angle entre [OM) et [OA) : <span class="math-inline">90° − ${rest}° = ${part1}°</span>.<br>2) La bissectrice [OZ) le partage en deux angles de <span class="math-inline">${part1}° ÷ 2 = ${half}°</span>.<br>3) Angle total depuis [OB) : <span class="math-inline">${rest}° + ${half}° = <strong>${ans}°</strong></span>.`
      };
    },

    anglesOpposesSommet() {
      const a = MathFmt.randInt(38, 72);
      const supp = 180 - a;
      const svg = window.ISLANDS_DATA[5]._buildAngleSvg({
        vx: 240, vy: 130, vertexLabel: 'O', rayLen: 120,
        rays: [
          { deg: 0, label: 'B' },
          { deg: a, label: 'A', color: '#0E7490' },
          { deg: 180, label: 'D' },
          { deg: 180 + a, label: 'C', color: '#0E7490' }
        ],
        arcs: [
          { startDeg: 0, endDeg: a, r: 38, color: '#0E7490', label: `${a}°`, labelR: 58 },
          { startDeg: 180, endDeg: 180 + a, r: 38, color: '#DC2626', label: '?', labelR: 58 }
        ]
      });

      return {
        id: `I5_P2_OPP_${a}`,
        skillId: 'I5_ANGLES_CALCULS',
        skillLabel: 'Utiliser la propriété des angles opposés par le sommet',
        prompt: `Les droites <strong>(BD)</strong> et <strong>(AC)</strong> se coupent en <strong>O</strong>. L'angle bleu mesure <span class="math-inline">${a}°</span>.<br>Quelle est la mesure (en degrés) de l'angle rouge <strong>opposé par le sommet</strong> marqué <strong>?</strong> :`,
        svgHtml: svg,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: '°',
        answer: [String(a), `${a}°`],
        displayAnswer: `${a}°`,
        hints: [
          'Les deux droites sont sécantes en O : les angles bleu et rouge sont symétriques par rapport au point O.',
          `Deux angles opposés par le sommet ont toujours exactement la <strong>même mesure</strong> (${a}°).`
        ],
        explanation: `Deux angles opposés par le sommet ont toujours la même mesure : l'angle rouge mesure donc <strong>${a}°</strong> (et les deux autres angles mesurent ${supp}°).`
      };
    },

    piegeLectureRapporteurInverse() {
      const deg = MathFmt.pick([115, 125, 135, 145]);
      const trap = 180 - deg;
      return {
        id: `I5_P2_RAPPINV_${deg}`,
        skillId: 'I5_RAPPORTEUR',
        skillLabel: 'Éviter la confusion entre angle aigu et obtus sur le rapporteur',
        prompt: `Observe attentivement l'ouverture de l'angle ci-dessous (aigu ou obtus ?) et lis sa mesure (en degrés) sur le rapporteur :`,
        svgHtml: SVGTools.protractor({ angle: deg, rotation: 0 }),
        inputType: 'number',
        keypad: 'number',
        unitSuffix: '°',
        answer: [String(deg), `${deg}°`],
        displayAnswer: `${deg}°`,
        hints: [
          'Estime d’abord la nature de l’angle à l’œil nu : il est plus grand qu’un angle droit (90°), c’est donc un <strong>angle obtus</strong>.',
          `Pars du <span class="math-inline">0°</span> situé sur le côté noir à droite et compte jusqu’au côté rouge : tu dépasses 90° pour atteindre <strong>${deg}°</strong>.`
        ],
        explanation: `L’angle est <strong>obtus</strong> (plus grand que 90°) : en partant du 0° à droite, le trait rouge indique <strong>${deg}°</strong>.`,
        diagnose(raw) {
          if (Number(raw) === trap) {
            return `Tu as lu la graduation symétrique (${trap}°) ! Vérifie la nature de l’angle : il est <strong>obtus</strong> (plus grand que 90°), sa mesure dépasse donc 90°.`;
          }
          return null;
        }
      };
    },

    anglesAdjacentsCondition() {
      const ans = 'Ils ont le même sommet, un côté commun et sont situés de part et d’autre de ce côté commun';
      return {
        id: 'I5_P2_ADJ_DEF',
        skillId: 'I5_VOCABULAIRE_ANGLES',
        skillLabel: 'Reconnaître deux angles adjacents',
        prompt: `À quelles conditions deux angles sont-ils dits <strong>adjacents</strong> ?`,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          ans,
          'Dès qu’ils ont la même mesure en degrés',
          'Dès que la somme de leurs mesures vaut 180°',
          'Dès qu’ils ont un point en commun même sans côté commun'
        ]),
        answer: ans,
        displayAnswer: ans,
        hints: [
          'Deux angles adjacents sont « collés » côte à côte le long d’une même demi-droite.',
          'Il faut trois conditions : même sommet, un côté commun, et être situés de chaque côté de ce côté commun.'
        ],
        explanation: `Deux angles sont <strong>adjacents</strong> lorsqu’ils ont le <strong>même sommet</strong>, un <strong>côté commun</strong> et qu’ils sont situés de part et d’autre de ce côté commun.`
      };
    }
  },

  generateStage1() {
    const g = this.generators;
    return [
      g.nommerAngleDirect.bind(g),
      g.natureAngleMesureDirect.bind(g),
      g.lectureRapporteurDirect.bind(g),
      g.bissectriceMoitieDirect.bind(g),
      g.supplementaireDirect.bind(g),
      g.complementaireDirect.bind(g)
    ];
  },

  generateStage2() {
    const g = this.generators;
    return [
      g.piegeLongueurCotes.bind(g),
      g.bissectriceAngleTotal.bind(g),
      g.deductionAnglePlatMulti.bind(g),
      g.reconnaitreBissectriceCodage.bind(g),
      g.deductionAngleDroitEtBissectrice.bind(g),
      g.anglesOpposesSommet.bind(g),
      g.piegeLectureRapporteurInverse.bind(g),
      g.anglesAdjacentsCondition.bind(g)
    ];
  },

  generateSpiralPool(count) {
    const g = this.generators;
    const fns = [
      g.nommerAngleDirect, g.natureAngleMesureDirect, g.bissectriceMoitieDirect,
      g.supplementaireDirect, g.bissectriceAngleTotal, g.deductionAnglePlatMulti,
      g.anglesOpposesSommet
    ];
    return App.buildStratifiedDeck(fns.map(fn => fn.bind(g)), count);
  },

  // ==========================================================================
  // PONTON 4 — LE VOYAGE : LE CAP DU SEXTANT D'OR & ROSACE DE NAVIGATION
  // (Rosace SVG unique + Choisir / Écrire / Réaliser le calcul)
  // ==========================================================================
  generateStage4() {
    const alpha = MathFmt.pick([48, 52, 56, 64]); // Relèvement du phare P depuis l'Est (pair)
    const halfAlpha = alpha / 2;                   // Bissectrice [OB) de EOP
    const beta = MathFmt.pick([32, 36, 40, 44]);  // Relèvement de la passe C depuis l'Ouest
    const suppAlpha = 180 - alpha;                 // Angle POW
    const centralPOC = 180 - alpha - beta;         // Angle central POC
    const totalBOC = halfAlpha + centralPOC;       // Angle total de virage BOC

    // Données parasites du carnet de timonerie
    const windKnots = MathFmt.randInt(14, 24);
    const hullLength = MathFmt.randInt(28, 42);

    const compassSvg = this._buildAngleSvg({
      width: 500, height: 245, vx: 250, vy: 205, rayLen: 152, vertexLabel: 'O',
      rays: [
        { deg: 0, label: 'E' },
        { deg: halfAlpha, label: 'B', color: '#D97706', dashed: true },
        { deg: alpha, label: 'P (Phare)', color: '#0E7490' },
        { deg: 180 - beta, label: 'C (Passe)', color: '#16A34A' },
        { deg: 180, label: 'W' }
      ],
      arcs: [
        { startDeg: 0, endDeg: halfAlpha, r: 44, color: '#D97706', ticks: true },
        { startDeg: halfAlpha, endDeg: alpha, r: 50, color: '#D97706', ticks: true },
        { startDeg: 0, endDeg: alpha, r: 74, color: '#0E7490', label: `${alpha}°`, labelR: 96 },
        { startDeg: 180 - beta, endDeg: 180, r: 58, color: '#16A34A', label: `${beta}°`, labelR: 82 }
      ]
    });

    const navLog = `
      <div style="background:#FFFBEB; border:1.5px solid #D97706; border-radius:10px; padding:10px 12px; margin:8px 0; font-size:0.9rem; color:#132A3E;">
        <strong>🧭 Carnet de timonerie — Sextant d'Or (Vent : ${windKnots} nœuds · Coque : ${hullLength} m) :</strong><br>
        • L'horizon Est-Ouest <span class="math-inline">(EW)</span> forme un <strong>angle plat</strong> de <span class="math-inline">180°</span> au poste <strong>O</strong>.<br>
        • Relèvement du Phare <strong>P</strong> : angle de sommet O formé par <span class="math-inline">[OE)</span> et <span class="math-inline">[OP)</span> égal à <strong>${alpha}°</strong>.<br>
        • La route de veille <span class="math-inline">[OB)</span> est la <strong>bissectrice</strong> de cet angle de <strong>${alpha}°</strong>.<br>
        • Relèvement de la Passe <strong>C</strong> : angle de sommet O formé par <span class="math-inline">[OW)</span> et <span class="math-inline">[OC)</span> égal à <strong>${beta}°</strong>.
      </div>
    `;

    const rightChoiceP2 = `180 − ${alpha}`;

    return [
      // PALIER 1 : Utilisation de la bissectrice sur la rosace
      {
        id: `I5_VOY_1_${alpha}`,
        skillId: 'I5_BISSECTRICE',
        skillLabel: 'Palier 1/5 — Calculer l’angle de la route bissectrice [OB)',
        storyContext: '🧭 <strong>Le Voyage — Le Cap du Sextant d’Or (Palier 1/5) :</strong> Analyse la rosace de navigation avant de virer de bord.',
        prompt: `${navLog}Sachant que la demi-droite orange <span class="math-inline">[OB)</span> est la <strong>bissectrice</strong> de l'angle de <span class="math-inline">${alpha}°</span>, quelle est la mesure (en degrés) de l'angle entre <span class="math-inline">[OB)</span> et <span class="math-inline">[OP)</span> ?`,
        svgHtml: compassSvg,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: '°',
        answer: [String(halfAlpha), `${halfAlpha}°`],
        displayAnswer: `${halfAlpha}°`,
        hints: [
          `Ignore la vitesse du vent (${windKnots} nœuds) et la longueur de coque (${hullLength} m). La bissectrice partage l'angle de ${alpha}° en deux parts égales.`,
          `Calcule la moitié de ${alpha}° : <span class="math-inline">${alpha}° ÷ 2 = <strong>${halfAlpha}°</strong></span>.`
        ],
        explanation: `La bissectrice <span class="math-inline">[OB)</span> partage l'angle de <span class="math-inline">${alpha}°</span> en deux angles égaux de <span class="math-inline">${alpha}° ÷ 2 = <strong>${halfAlpha}°</strong></span>.`
      },

      // PALIER 2 : Modalité A — CHOISIR LE BON CALCUL
      {
        id: `I5_VOY_2_${alpha}_CHOIX`,
        skillId: 'I5_ANGLES_CALCULS',
        skillLabel: 'Palier 2/5 — Choisir le bon calcul de l’angle supplémentaire',
        storyContext: '📐 <strong>Le Cap du Sextant d’Or (Palier 2/5) :</strong> On cherche l’angle supplémentaire formé par le Phare <span class="math-inline">[OP)</span> et l’horizon Ouest <span class="math-inline">[OW)</span>.',
        prompt: `${navLog}Parmi ces quatre expressions, <strong>choisis le bon calcul</strong> qui donne la mesure (en degrés) de cet angle supplémentaire :`,
        svgHtml: compassSvg,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          rightChoiceP2,
          `90 − ${alpha}`,
          `180 − ${windKnots}`,
          `180 + ${alpha}`
        ]),
        answer: rightChoiceP2,
        displayAnswer: `${rightChoiceP2}°`,
        hints: [
          'Les points W, O, E sont alignés : l’horizon complet forme un angle plat de 180°.',
          `Soustrais l’angle du Phare (${alpha}°) à l’angle plat (180°) : <span class="math-inline">180 − ${alpha}</span>.`
        ],
        explanation: `L'horizon <span class="math-inline">(EW)</span> est un angle plat de <span class="math-inline">180°</span> : l'angle supplémentaire vaut <span class="math-inline"><strong>180 − ${alpha}</strong></span>.`
      },

      // PALIER 3 : Modalité C — RÉALISER LE CALCUL AFFICHÉ
      {
        id: `I5_VOY_3_${suppAlpha}`,
        skillId: 'I5_ANGLES_CALCULS',
        skillLabel: 'Palier 3/5 — Réaliser le calcul affiché',
        storyContext: '⛵ <strong>Le Cap du Sextant d’Or (Palier 3/5) :</strong> Le calcul validé à l’étape précédente s’affiche ci-dessous.',
        prompt: `Réalise le calcul affiché pour obtenir la mesure de cet angle supplémentaire (en degrés) :<br><span class="math-inline">${rightChoiceP2} = ?</span>`,
        svgHtml: compassSvg,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: '°',
        answer: [String(suppAlpha), `${suppAlpha}°`],
        displayAnswer: `${suppAlpha}°`,
        hints: [
          `Pose ou calcule mentalement <span class="math-inline">180 − ${alpha}</span>.`,
          `<span class="math-inline">180 − ${alpha} = <strong>${suppAlpha}°</strong></span>.`
        ],
        explanation: `<span class="math-inline">180° − ${alpha}° = <strong>${suppAlpha}°</strong></span>.`
      },

      // PALIER 4 : Modalité B — ÉCRIRE LE CALCUL À FAIRE
      {
        id: `I5_VOY_4_${alpha}_${beta}`,
        skillId: 'I5_ANGLES_CALCULS',
        skillLabel: 'Palier 4/5 — Écrire le calcul de l’angle central entre Phare et Passe',
        storyContext: `🗺️ <strong>Le Cap du Sextant d’Or (Palier 4/5) :</strong> On veut maintenant connaître l'<strong>angle central</strong> compris entre la demi-droite du Phare <span class="math-inline">[OP)</span> et la demi-droite de la Passe <span class="math-inline">[OC)</span>.`,
        prompt: `${navLog}<strong>Écris le calcul à faire</strong> (avec les signes opératoires, sans le calculer) pour obtenir la mesure (en degrés) de cet angle central entre <span class="math-inline">[OP)</span> et <span class="math-inline">[OC)</span> :`,
        svgHtml: compassSvg,
        inputType: 'expression',
        keypad: 'expression',
        mustContain: [String(alpha), String(beta)],
        answer: `180 − ${alpha} − ${beta}`,
        displayAnswer: `180 − ${alpha} − ${beta} (ou 180 − (${alpha} + ${beta}))`,
        hints: [
          `Dans l'angle plat complet (180°), retire les deux angles latéraux : ${alpha}° à droite et ${beta}° à gauche.`,
          `Utilise la touche <strong>−</strong> du pavé : écris <span class="math-inline">180 − ${alpha} − ${beta}</span> ou <span class="math-inline">180 − (${alpha} + ${beta})</span>.`
        ],
        explanation: `On retire les deux relèvements latéraux à l'angle plat de 180° : <span class="math-inline"><strong>180 − ${alpha} − ${beta}</strong></span> (soit ${centralPOC}°).`
      },

      // PALIER 5 : Modalité C — RÉALISER LE CALCUL AFFICHÉ
      {
        id: `I5_VOY_5_${totalBOC}`,
        skillId: 'I5_BISSECTRICE',
        skillLabel: 'Palier 5/5 — Réaliser le calcul final du virage complet',
        storyContext: `🏆 <strong>Le Cap du Sextant d’Or (Palier 5/5) :</strong> Le navire suit d'abord la bissectrice <span class="math-inline">[OB)</span> puis vire jusqu'à la Passe <span class="math-inline">[OC)</span>. L'angle total de virage vaut la somme du demi-angle (${halfAlpha}°) et de l'angle central (${centralPOC}°).`,
        prompt: `Réalise le calcul affiché pour obtenir l'angle total de virage (en degrés) :<br><span class="math-inline">${halfAlpha} + ${centralPOC} = ?</span>`,
        svgHtml: compassSvg,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: '°',
        answer: [String(totalBOC), `${totalBOC}°`],
        displayAnswer: `${totalBOC}°`,
        hints: [
          `Additionne le demi-angle de la bissectrice (${halfAlpha}°) et l'angle central (${centralPOC}°).`,
          `<span class="math-inline">${halfAlpha} + ${centralPOC} = <strong>${totalBOC}°</strong></span>.`
        ],
        explanation: `<span class="math-inline">${halfAlpha}° + ${centralPOC}° = <strong>${totalBOC}°</strong></span> : le cap final est verrouillé !`
      }
    ];
  },

  // ==========================================================================
  // ÉPREUVE 5 (BONUS) — L'ÉNIGME DU PIRATE EN 2 ACTES (Lagon Corallien -> Cadenas)
  // ==========================================================================
  generateStage5() {
    const alpha = MathFmt.pick([64, 68, 72, 76]); // Angle AOB (pair)
    const halfAlpha = alpha / 2;                   // 32 à 38 (2 chiffres)
    const compAlpha = 90 - alpha;                  // 14 à 26 (2 chiffres)
    const code = `${halfAlpha}${compAlpha}`;

    // Phare O(300, 275), horizon (EW) horizontal en y = 275
    // Demi-droite [OA) à 18° au-dessus de [OE), demi-droite [OB) à (18 + alpha)°
    const degA = 18;
    const degB = 18 + alpha;
    const midDeg = 18 + halfAlpha;
    const suppMidDeg = degB + (180 - degB) / 2;

    const ptOnRay = (deg, dist) => [
      Math.round(300 + dist * Math.cos((deg * Math.PI) / 180)),
      Math.round(275 - dist * Math.sin((deg * Math.PI) / 180))
    ];

    const [ax, ay] = ptOnRay(degA, 225);
    const [bx, by] = ptOnRay(degB, 225);
    const [mx, my] = ptOnRay(midDeg, 175);
    const [n1x, n1y] = ptOnRay(midDeg - 13, 142);
    const [n2x, n2y] = ptOnRay(midDeg + 13, 198);
    const [onAx, onAy] = ptOnRay(degA, 145);
    const [onBx, onBy] = ptOnRay(degB, 145);
    const [supX, supY] = ptOnRay(suppMidDeg, 160);

    const buoys = [
      { id: 'B1',  label: 'B1',  x: onAx, y: onAy, diag: 'Cette bouée est posée directement sur le côté [OA) de l’angle !' },
      { id: 'B2',  label: 'B2',  x: n1x,  y: n1y,  diag: 'Cette bouée est trop proche du côté [OA) : les deux angles formés ne sont pas égaux !' },
      { id: 'B3',  label: 'B3',  x: n2x,  y: n2y,  diag: 'Cette bouée est trop proche du côté [OB) : elle ne partage pas l’angle en deux parts égales.' },
      { id: 'B4',  label: 'B4',  x: mx,   y: my,   diag: null }, // BONNE RÉPONSE (sur la bissectrice [OM) de AOB)
      { id: 'B5',  label: 'B5',  x: onBx, y: onBy, diag: 'Cette bouée est posée directement sur le côté [OB) de l’angle !' },
      { id: 'B6',  label: 'B6',  x: supX, y: supY, diag: 'Piège ! Cette bouée est sur la bissectrice de l’angle supplémentaire (à gauche de [OB)), et non à l’intérieur de l’angle AOB !' },
      { id: 'B7',  label: 'B7',  x: 130,  y: 195,  diag: 'Cette bouée est à l’extérieur de l’angle AOB (du côté Ouest).' },
      { id: 'B8',  label: 'B8',  x: 110,  y: 275,  diag: 'Cette bouée est sur l’horizon Ouest [OW), en dehors de l’angle AOB.' },
      { id: 'B9',  label: 'B9',  x: 500,  y: 275,  diag: 'Cette bouée est sur l’horizon Est [OE), sous le côté [OA).' },
      { id: 'B10', label: 'B10', x: 300,  y: 65,   diag: 'Cette bouée est à la verticale de O (90°), à gauche du côté [OB).' },
      { id: 'B11', label: 'B11', x: 210,  y: 296,  diag: 'Cette bouée est au Sud de l’horizon (EW).' },
      { id: 'B12', label: 'B12', x: 388,  y: 296,  diag: 'Cette bouée est au Sud de l’horizon (EW).' }
    ];

    const mapSvg = SVGTools.treasureMap({
      theme: 1,
      width: 600,
      height: 340,
      lines: [
        { x1: 60, y1: 275, x2: 540, y2: 275, color: '#64748B', dashed: true }
      ],
      segments: [
        { x1: 300, y1: 275, x2: ax, y2: ay, color: '#0E7490' },
        { x1: 300, y1: 275, x2: bx, y2: by, color: '#0E7490' }
      ],
      landmarks: [
        { x: 300, y: 275, label: 'O', color: '#132A3E' },
        { x: ax,  y: ay,  label: 'A', color: '#0E7490' },
        { x: bx,  y: by,  label: 'B', color: '#0E7490' }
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
      // ACTE I : Localiser la bouée sur la bissectrice (3 coups de pelle)
      {
        id: `I5_PIR_ACT1_${code}`,
        skillId: 'I5_BISSECTRICE',
        skillLabel: 'Énigme du Pirate · Acte I : Repérer la bissectrice d’un angle sur la carte',
        storyContext: '🏴‍☠️ <strong>Les Caps du Sextant — Acte I : La Carte (3 coups de pelle) :</strong> Ouvre <strong>🔍 Agrandir &amp; Tracer (Compas &amp; Règle)</strong> pour construire la bissectrice depuis le sommet <strong>O</strong> — attention, les bouées intérieures ne sont pas à la même distance de O !',
        prompt: `Le coffre est amarré à l’unique bouée <strong>M</strong> située à l’intérieur de l’angle bleu de sommet <strong>O</strong> (formé par <span class="math-inline">[OA)</span> et <span class="math-inline">[OB)</span>) telle que la demi-droite <span class="math-inline">[OM)</span> soit la <strong>bissectrice</strong> de cet angle.<br>
          Clique sur la bonne bouée :`,
        svgHtml: mapSvg,
        inputType: 'interactive',
        answer: 'B4',
        displayAnswer: 'Bouée B4',
        diagnoseTarget(clickedId) {
          return diagMap[clickedId] || null;
        },
        hint: 'Dans 🔍 Agrandir & Tracer, trace un arc de centre O coupant [OA) et [OB), puis deux arcs de même rayon depuis ces deux intersections : la droite reliant O à leur croisement est la bissectrice !',
        progressiveHints: [
          'Élimine les bouées posées sur [OA) (B1), sur [OB) (B5) ou à gauche de [OB) (B6 partage l’angle supplémentaire). Compare ensuite B2, B3 et B4 au compas.',
          'La bissectrice partant de O passe exactement par la <strong>bouée B4</strong>. Clique sur B4 !'
        ],
        explanation: `La demi-droite <span class="math-inline">[OM)</span> passant par la <strong>bouée B4</strong> partage l’angle bleu en deux angles adjacents de même mesure : c’est sa <strong>bissectrice</strong> !`
      },

      // ACTE II : Déverrouiller le cadenas à 4 chiffres (3 essais)
      {
        id: `I5_PIR_ACT2_${code}`,
        skillId: 'I5_ANGLES_CALCULS',
        skillLabel: 'Énigme du Pirate · Acte II : Déverrouiller le cadenas à 4 chiffres',
        storyContext: `💰 <strong>Les Caps du Sextant — Acte II : Le Cadenas (3 essais) :</strong> Tu as repêché le coffre à la bouée <strong>M (B4)</strong> !`,
        prompt: `Sur le sextant gravé du coffre, l'angle complet entre <span class="math-inline">[OA)</span> et <span class="math-inline">[OB)</span> mesure <span class="math-inline">${alpha}°</span>.<br>
          Compose le <strong>code à 4 chiffres</strong> du cadenas en accolant :<br>
          <strong>1.</strong> La mesure (en degrés) de chacun des deux angles partagés par la <strong>bissectrice</strong> <span class="math-inline">[OM)</span> ;<br>
          <strong>2.</strong> Suivie de la mesure (en degrés) de l'angle <strong>complémentaire</strong> à <span class="math-inline">${alpha}°</span> (pour atteindre <span class="math-inline">90°</span>).`,
        inputType: 'number',
        keypad: 'number',
        answer: code,
        displayAnswer: `${code} (${alpha}° ÷ 2 = ${halfAlpha}° et 90° − ${alpha}° = ${compAlpha}°)`,
        hint: `La bissectrice divise ${alpha}° par 2, et l'angle complémentaire complète ${alpha}° jusqu'à 90° (90 − ${alpha}).`,
        progressiveHints: [
          `Calcule d'abord la moitié de ${alpha}° : <span class="math-inline">${alpha}° ÷ 2 = <strong>${halfAlpha}°</strong></span>.`,
          `Calcule ensuite le complément à 90° : <span class="math-inline">90° − ${alpha}° = <strong>${compAlpha}°</strong></span>. Accole <strong>${halfAlpha}</strong> et <strong>${compAlpha}</strong> !`
        ],
        explanation: `• Demi-angle de la bissectrice : <span class="math-inline">${alpha}° ÷ 2 = <strong>${halfAlpha}°</strong></span>.<br>
          • Angle complémentaire à 90° : <span class="math-inline">90° − ${alpha}° = <strong>${compAlpha}°</strong></span>.<br>
          En accolant les deux mesures, le code secret du cadenas est <strong>${code}</strong> !`
      }
    ];
  }
};
