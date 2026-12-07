/**
 * ============================================================================
 * ÎLE 5 — LES ANGLES ET LA BISSECTRICE
 * Programme 6ème (Cycle 3) — Standard V2 : Pioche stratifiée, Fiche Méthode,
 * Rapporteur double graduation et Énigme du Pirate en 2 actes.
 * ============================================================================
 */
window.ISLANDS_DATA[5] = {
  voyageTitle: "Le Cap du Sextant d'Or et le Détroit des Trois Phares",
  pirateTitle: "Le Relèvement au Sextant : Acte I, repère la bouée sur la bissectrice (3 coups de pelle) ; Acte II, calcule le code à 4 chiffres (3 essais).",

  methodSheet: `
    <div style="line-height:1.7;">
      <h4 style="color:#0E7490; margin:0 0 8px;">1. Notation et nature d’un angle</h4>
      <ul style="margin:0 0 10px; padding-left:20px;">
        <li>Un angle <span class="math-inline">ABC&#770;</span> a pour <strong>sommet</strong> le point <strong>B</strong> (la lettre du milieu) et pour <strong>côtés</strong> les deux <strong>demi-droites</strong> <span class="math-inline">[BA)</span> et <span class="math-inline">[BC)</span>.</li>
        <li><strong>Angle nul :</strong> <span class="math-inline">0°</span> &nbsp;|&nbsp; <strong>Angle aigu :</strong> entre <span class="math-inline">0°</span> et <span class="math-inline">90°</span>.</li>
        <li><strong>Angle droit :</strong> <span class="math-inline">90°</span> &nbsp;|&nbsp; <strong>Angle obtus :</strong> entre <span class="math-inline">90°</span> et <span class="math-inline">180°</span> &nbsp;|&nbsp; <strong>Angle plat :</strong> <span class="math-inline">180°</span>.</li>
      </ul>

      <h4 style="color:#0E7490; margin:12px 0 8px;">2. Bien lire un rapporteur à double graduation</h4>
      <p style="margin:0 0 10px;">Un rapporteur possède deux graduations de <span class="math-inline">0°</span> à <span class="math-inline">180°</span> (une extérieure et une intérieure). Avant de lire la mesure, demande-toi toujours à l’œil nu si l’angle est <strong>aigu</strong> (<span class="math-inline">&lt; 90°</span>) ou <strong>obtus</strong> (<span class="math-inline">&gt; 90°</span>) pour choisir la bonne graduation !</p>

      <h4 style="color:#0E7490; margin:12px 0 8px;">3. Bissectrice et paires d’angles remarquables</h4>
      <ul style="margin:0; padding-left:20px;">
        <li><strong>Bissectrice :</strong> la demi-droite qui partage un angle en <strong>deux angles adjacents de même mesure</strong>.</li>
        <li><strong>Angles supplémentaires :</strong> deux angles dont la somme des mesures vaut <span class="math-inline">180°</span> (ils forment un angle plat lorsqu’ils sont adjacents).</li>
        <li><strong>Angles opposés par le sommet :</strong> deux droites sécantes forment deux paires d’angles opposés par le sommet ; ils ont toujours la <strong>même mesure</strong>.</li>
      </ul>
    </div>
  `,

  // Rapporteur réaliste à double graduation (0-180 extérieur et 180-0 intérieur)
  _doubleProtractorSvg(opts = {}) {
    const cx = 240, cy = 212, rOut = 182, rIn = 148;
    const angle = opts.angle ?? 55;
    const alignLeft = Boolean(opts.alignLeft); // Si true, le 0° de référence est à gauche (180° trigonométrique)
    const baseDeg = alignLeft ? 180 : 0;
    const rayDeg = alignLeft ? (180 - angle) : angle;

    const toXY = (deg, rad) => {
      const a = (deg * Math.PI) / 180;
      return [+(cx + rad * Math.cos(a)).toFixed(1), +(cy - rad * Math.sin(a)).toFixed(1)];
    };

    let svg = `<svg viewBox="0 0 480 245" width="100%" style="max-width:480px;" xmlns="http://www.w3.org/2000/svg">`;
    // Demi-disque du rapporteur
    svg += `<path d="M ${cx - rOut} ${cy} A ${rOut} ${rOut} 0 0 1 ${cx + rOut} ${cy} Z" fill="rgba(14,116,144,0.08)" stroke="#0E7490" stroke-width="2"/>`;
    svg += `<path d="M ${cx - rIn} ${cy} A ${rIn} ${rIn} 0 0 1 ${cx + rIn} ${cy} Z" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.2"/>`;

    // Graduations tous les 5° et étiquettes tous les 10°
    for (let deg = 0; deg <= 180; deg += 5) {
      const isMajor = deg % 10 === 0;
      const [x1, y1] = toXY(deg, isMajor ? rOut - 11 : rOut - 6);
      const [x2, y2] = toXY(deg, rOut);
      svg += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#0E7490" stroke-width="${isMajor ? 1.5 : 0.9}"/>`;

      if (deg % 20 === 0 || deg === 90) {
        const [lxOut, lyOut] = toXY(deg, rOut - 21);
        const outerVal = 180 - deg; // 0 à gauche, 180 à droite
        const innerVal = deg;       // 0 à droite, 180 à gauche
        svg += `<text x="${lxOut}" y="${lyOut + 4}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0C4A6E">${outerVal}</text>`;
        if (deg > 0 && deg < 180) {
          const [lxIn, lyIn] = toXY(deg, rIn - 13);
          svg += `<text x="${lxIn}" y="${lyIn + 4}" text-anchor="middle" font-size="10" font-weight="700" fill="#B45309">${innerVal}</text>`;
        }
      }
    }

    // Côté de référence (0°) et second côté de l'angle
    const [bx, by] = toXY(baseDeg, rOut + 18);
    const [rx, ry] = toXY(rayDeg, rOut + 18);
    svg += `<line x1="${cx}" y1="${cy}" x2="${bx}" y2="${by}" stroke="#132A3E" stroke-width="3.2" stroke-linecap="round"/>`;
    svg += `<line x1="${cx}" y1="${cy}" x2="${rx}" y2="${ry}" stroke="#DC2626" stroke-width="3.2" stroke-linecap="round"/>`;
    svg += `<circle cx="${cx}" cy="${cy}" r="5" fill="#DC2626" stroke="#FFFFFF" stroke-width="1.5"/>`;

    if (opts.labels) {
      const [A, O, B] = opts.labels;
      svg += `<text x="${cx}" y="${cy + 20}" text-anchor="middle" font-size="15" font-weight="800" fill="#132A3E">${O}</text>`;
      svg += `<text x="${bx + (alignLeft ? -12 : 12)}" y="${by + 5}" text-anchor="middle" font-size="15" font-weight="800" fill="#132A3E">${A}</text>`;
      svg += `<text x="${rx}" y="${ry - 8}" text-anchor="middle" font-size="15" font-weight="800" fill="#DC2626">${B}</text>`;
    }
    svg += `</svg>`;
    return svg;
  },

  // Figure SVG générique d'angles à partir d'un sommet O
  _raysAngleSvg(opts = {}) {
    const w = opts.width || 440, h = opts.height || 235;
    const cx = opts.cx || 220, cy = opts.cy || 180, len = opts.len || 145;
    const toXY = (deg, r = len) => {
      const a = (deg * Math.PI) / 180;
      return [+(cx + r * Math.cos(a)).toFixed(1), +(cy - r * Math.sin(a)).toFixed(1)];
    };

    let svg = `<svg viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${w}px;" xmlns="http://www.w3.org/2000/svg">`;

    // Secteurs colorés / arcs
    (opts.sectors || []).forEach(sec => {
      const rArc = sec.r || 42;
      const [x1, y1] = toXY(sec.startDeg, rArc);
      const [x2, y2] = toXY(sec.endDeg, rArc);
      const largeArc = Math.abs(sec.endDeg - sec.startDeg) > 180 ? 1 : 0;
      const sweep = sec.endDeg > sec.startDeg ? 0 : 1;
      if (sec.fill) {
        svg += `<path d="M ${cx} ${cy} L ${x1} ${y1} A ${rArc} ${rArc} 0 ${largeArc} ${sweep} ${x2} ${y2} Z" fill="${sec.fill}"/>`;
      }
      svg += `<path d="M ${x1} ${y1} A ${rArc} ${rArc} 0 ${largeArc} ${sweep} ${x2} ${y2}" fill="none" stroke="${sec.color || '#0E7490'}" stroke-width="2.4"/>`;

      const midDeg = (sec.startDeg + sec.endDeg) / 2;
      if (sec.ticks) {
        const [tx, ty] = toXY(midDeg, rArc);
        const rad = (midDeg * Math.PI) / 180;
        const dx = Math.cos(rad) * 6, dy = -Math.sin(rad) * 6;
        svg += `<line x1="${tx - dx}" y1="${ty - dy}" x2="${tx + dx}" y2="${ty + dy}" stroke="${sec.color || '#DC2626'}" stroke-width="2.3"/>`;
      }
      if (sec.label) {
        const [lx, ly] = toXY(midDeg, rArc + 24);
        svg += `<text x="${lx}" y="${ly + 4}" text-anchor="middle" font-size="14" font-weight="800" fill="${sec.color || '#132A3E'}">${sec.label}</text>`;
      }
    });

    // Demi-droites
    (opts.rays || []).forEach(ray => {
      const [x2, y2] = toXY(ray.deg, ray.len || len);
      const dash = ray.dashed ? 'stroke-dasharray="6,4"' : '';
      svg += `<line x1="${cx}" y1="${cy}" x2="${x2}" y2="${y2}" stroke="${ray.color || '#132A3E'}" stroke-width="2.8" stroke-linecap="round" ${dash}/>`;
      if (ray.label) {
        const [lx, ly] = toXY(ray.deg, (ray.len || len) + 18);
        svg += `<text x="${lx}" y="${ly + 5}" text-anchor="middle" font-size="16" font-weight="800" fill="${ray.color || '#132A3E'}">${ray.label}</text>`;
      }
    });

    // Sommet
    svg += `<circle cx="${cx}" cy="${cy}" r="4.5" fill="#132A3E"/>`;
    if (opts.vertexLabel) {
      svg += `<text x="${cx}" y="${cy + 22}" text-anchor="middle" font-size="16" font-weight="800" fill="#132A3E">${opts.vertexLabel}</text>`;
    }
    svg += `</svg>`;
    return svg;
  },

  generators: {
    // ========================================================================
    // PONTON 1 — AUTOMATISMES DIRECTS (Minuteur souple 08:00)
    // ========================================================================

    // 1. Notation d'un angle (sommet au milieu, côtés = demi-droites)
    notationAngleDirect() {
      const [A, B, C] = GeoLabels.triplet();
      const fig = window.ISLANDS_DATA[5]._raysAngleSvg({
        vertexLabel: B,
        sectors: [{ startDeg: 15, endDeg: 75, r: 38, color: '#0E7490', fill: 'rgba(14,116,144,0.14)' }],
        rays: [
          { deg: 15, label: A },
          { deg: 75, label: C }
        ]
      });

      if (MathFmt.randInt(0, 1) === 0) {
        const right = `A${B}C (avec un chapeau sur les trois lettres, sommet ${B} au milieu)`;
        const trap = `${B}AC (car le sommet ${B} est placé en premier)`;
        return {
          id: `I5_P1_NOT_SYM_${A}${B}${C}`,
          skillId: 'I5_NOTATION_NATURE',
          skillLabel: 'Nommer correctement un angle en plaçant le sommet au milieu',
          prompt: `Observe la figure ci-dessous. Comment note-t-on cet angle de sommet <strong>${B}</strong> ?`,
          svgHtml: fig,
          inputType: 'choice',
          choices: MathFmt.shuffle([
            right,
            trap,
            `[${A}${C}] (avec des crochets)`,
            `(${A}${B}${C}) (entre parenthèses)`
          ]),
          answer: right,
          displayAnswer: `A${B}C`,
          hint: 'La lettre du sommet de l’angle s’écrit toujours AU MILIEU des trois lettres.',
          explanation: `Le sommet de l’angle est <strong>${B}</strong> : il se place au milieu des deux autres lettres (<span class="math-inline">${A}${B}${C}</span> ou <span class="math-inline">${C}${B}${A}</span>).`,
          diagnose(raw) {
            if (raw === trap) {
              return `Attention ! Dans l'écriture d'un angle, la lettre du <strong>sommet</strong> ne se met jamais au début ni à la fin : elle se place toujours <strong>au milieu</strong>.`;
            }
            return null;
          }
        };
      } else {
        const right = `Les demi-droites [${B}${A}) et [${B}${C})`;
        return {
          id: `I5_P1_NOT_SIDES_${A}${B}${C}`,
          skillId: 'I5_NOTATION_NATURE',
          skillLabel: 'Identifier les côtés d’un angle (deux demi-droites)',
          prompt: `Quels sont les deux <strong>côtés</strong> de l’angle de sommet <strong>${B}</strong> représenté ci-dessous ?`,
          svgHtml: fig,
          inputType: 'choice',
          choices: MathFmt.shuffle([
            right,
            `Les segments [${B}${A}] et [${B}${C}]`,
            `Les demi-droites [${A}${B}) et [${C}${B})`,
            `La droite (${A}${C})`
          ]),
          answer: right,
          displayAnswer: `[${B}${A}) et [${B}${C})`,
          hint: 'Les côtés d’un angle sont deux demi-droites ayant pour origine le sommet B.',
          explanation: `Les côtés d’un angle sont les deux demi-droites d’origine ${B} : <strong>[${B}${A})</strong> et <strong>[${B}${C})</strong>.`
        };
      }
    },

    // 2. Nature d'un angle à partir de sa mesure
    natureAngleDirect() {
      const cases = [
        { deg: MathFmt.randInt(18, 82), nature: 'Un angle aigu', hint: 'Sa mesure est strictement comprise entre 0° et 90°.' },
        { deg: 90, nature: 'Un angle droit', hint: 'Sa mesure vaut exactement 90°.' },
        { deg: MathFmt.randInt(98, 168), nature: 'Un angle obtus', hint: 'Sa mesure est strictement comprise entre 90° et 180°.' },
        { deg: 180, nature: 'Un angle plat', hint: 'Ses deux côtés sont dans le prolongement l’un de l’autre (180°).' }
      ];
      const item = MathFmt.pick(cases);

      return {
        id: `I5_P1_NAT_${item.deg}`,
        skillId: 'I5_NOTATION_NATURE',
        skillLabel: 'Déterminer la nature d’un angle selon sa mesure',
        prompt: `Un angle mesure <span class="math-inline">${item.deg}°</span>. Quelle est sa <strong>nature</strong> ?`,
        inputType: 'choice',
        choices: MathFmt.shuffle(['Un angle aigu', 'Un angle droit', 'Un angle obtus', 'Un angle plat']),
        answer: item.nature,
        displayAnswer: item.nature,
        hint: item.hint,
        explanation: `<span class="math-inline">${item.deg}°</span> correspond à : <strong>${item.nature}</strong>.`
      };
    },

    // 3. Lecture directe sur rapporteur (aligné à droite sur 0° intérieur)
    lectureRapporteurDirect() {
      const deg = MathFmt.pick([30, 40, 50, 60, 70, 80, 110, 120, 130, 140, 150]);
      const [A, O, B] = GeoLabels.triplet();
      const fig = window.ISLANDS_DATA[5]._doubleProtractorSvg({
        angle: deg,
        alignLeft: false,
        labels: [A, O, B]
      });

      return {
        id: `I5_P1_RAP_${deg}`,
        skillId: 'I5_MESURE_RAPPORTEUR',
        skillLabel: 'Lire la mesure d’un angle sur un rapporteur',
        prompt: `Lis sur le rapporteur la mesure (en degrés) de l’angle de sommet <strong>${O}</strong> (le côté [${O}${A}) est aligné sur le <span class="math-inline">0°</span> de droite) :`,
        svgHtml: fig,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: '°',
        answer: String(deg),
        displayAnswer: `${deg}°`,
        hint: `Pars du 0° à droite (graduation intérieure orange) et lis le nombre sous le trait rouge [${O}${B}).`,
        explanation: `En partant du <span class="math-inline">0°</span> à droite, le côté rouge [${O}${B}) indique <strong>${deg}°</strong>.`,
        diagnose(raw) {
          if (Number(raw) === 180 - deg) {
            return `Tu as lu ${180 - deg}° sur l'autre graduation ! Regarde à l'œil nu : cet angle est ${deg < 90 ? 'aigu (< 90°)' : 'obtus (> 90°)'}, sa mesure est donc <strong>${deg}°</strong>.`;
          }
          return null;
        }
      };
    },

    // 4. Calcul direct avec la bissectrice (moitié ou double)
    bissectriceCalculDirect() {
      const [A, O, B] = GeoLabels.triplet();
      const M = GeoLabels.otherPoint([A, O, B]);
      const half = MathFmt.randInt(18, 42);
      const full = half * 2;
      const fig = window.ISLANDS_DATA[5]._raysAngleSvg({
        vertexLabel: O,
        sectors: [
          { startDeg: 10, endDeg: 45, r: 42, ticks: 1, color: '#16A34A' },
          { startDeg: 45, endDeg: 80, r: 48, ticks: 1, color: '#16A34A' }
        ],
        rays: [
          { deg: 10, label: A },
          { deg: 45, label: M, color: '#16A34A', dashed: true },
          { deg: 80, label: B }
        ]
      });

      if (MathFmt.randInt(0, 1) === 0) {
        return {
          id: `I5_P1_BIS_DIV_${full}`,
          skillId: 'I5_BISSECTRICE',
          skillLabel: 'Calculer la moitié d’un angle grâce à sa bissectrice',
          prompt: `La demi-droite verte <span class="math-inline">[${O}${M})</span> est la <strong>bissectrice</strong> de l’angle <span class="math-inline">${A}${O}${B}</span> qui mesure <span class="math-inline">${full}°</span>.<br>Calcule la mesure de l’angle <span class="math-inline">${A}${O}${M}</span> (en degrés) :`,
          svgHtml: fig,
          inputType: 'number',
          keypad: 'number',
          unitSuffix: '°',
          answer: String(half),
          displayAnswer: `${half}°`,
          hint: 'La bissectrice partage l’angle en deux angles égaux : divise par 2.',
          explanation: `<span class="math-inline">${full}° ÷ 2 = <strong>${half}°</strong></span>.`
        };
      } else {
        return {
          id: `I5_P1_BIS_MUL_${half}`,
          skillId: 'I5_BISSECTRICE',
          skillLabel: 'Calculer l’angle total à partir de sa bissectrice',
          prompt: `La demi-droite verte <span class="math-inline">[${O}${M})</span> est la <strong>bissectrice</strong> de l’angle <span class="math-inline">${A}${O}${B}</span>, et l’angle <span class="math-inline">${A}${O}${M}</span> mesure <span class="math-inline">${half}°</span>.<br>Calcule la mesure de l’angle entier <span class="math-inline">${A}${O}${B}</span> (en degrés) :`,
          svgHtml: fig,
          inputType: 'number',
          keypad: 'number',
          unitSuffix: '°',
          answer: String(full),
          displayAnswer: `${full}°`,
          hint: `Les deux moitiés valent chacune ${half}° : multiplie par 2.`,
          explanation: `<span class="math-inline">2 × ${half}° = <strong>${full}°</strong></span>.`
        };
      }
    },

    // 5. Somme de deux angles adjacents
    anglesAdjacentsSomme() {
      const [A, O, B] = GeoLabels.triplet();
      const C = GeoLabels.otherPoint([A, O, B]);
      const a1 = MathFmt.randInt(24, 52);
      const a2 = MathFmt.randInt(28, 64);
      const total = a1 + a2;
      const fig = window.ISLANDS_DATA[5]._raysAngleSvg({
        vertexLabel: O,
        sectors: [
          { startDeg: 10, endDeg: 45, r: 42, label: `${a1}°`, color: '#0E7490' },
          { startDeg: 45, endDeg: 95, r: 52, label: `${a2}°`, color: '#D97706' }
        ],
        rays: [
          { deg: 10, label: A },
          { deg: 45, label: B },
          { deg: 95, label: C }
        ]
      });

      return {
        id: `I5_P1_ADJ_${a1}_${a2}`,
        skillId: 'I5_PAIRES_ANGLES',
        skillLabel: 'Additionner deux angles adjacents',
        prompt: `Observe ces deux angles adjacents de sommet <strong>${O}</strong>. Calcule la mesure de l’angle total <span class="math-inline">${A}${O}${C}</span> (en degrés) :`,
        svgHtml: fig,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: '°',
        answer: String(total),
        displayAnswer: `${total}°`,
        hint: `Additionne les deux angles adjacents : ${a1}° + ${a2}°.`,
        explanation: `<span class="math-inline">${a1}° + ${a2}° = <strong>${total}°</strong></span>.`
      };
    },

    // ========================================================================
    // PONTON 2 — APPROFONDISSEMENT, DOUBLE GRADUATION & SUPPLÉMENTAIRES
    // ========================================================================

    // 1. Piège de la double graduation du rapporteur (aligné à gauche + angles non multiples de 10)
    rapporteurDoubleGraduation() {
      const isAcute = MathFmt.randInt(0, 1) === 0;
      const deg = isAcute ? MathFmt.pick([35, 45, 55, 65, 75]) : MathFmt.pick([105, 115, 125, 135, 145]);
      const alignLeft = MathFmt.randInt(0, 1) === 0;
      const [A, O, B] = GeoLabels.triplet();
      const fig = window.ISLANDS_DATA[5]._doubleProtractorSvg({
        angle: deg,
        alignLeft,
        labels: [A, O, B]
      });

      return {
        id: `I5_P2_RAP2_${deg}_${alignLeft}`,
        skillId: 'I5_MESURE_RAPPORTEUR',
        skillLabel: 'Choisir la bonne graduation sur un rapporteur (aigu vs obtus)',
        prompt: `Attention au sens du rapporteur ! Le côté <span class="math-inline">[${O}${A})</span> est aligné sur le <span class="math-inline">0°</span> ${alignLeft ? 'de gauche (graduation extérieure bleue)' : 'de droite (graduation intérieure orange)'}.<br>Quelle est la mesure exacte de l’angle de sommet <strong>${O}</strong> (en degrés) ?`,
        svgHtml: fig,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: '°',
        answer: String(deg),
        displayAnswer: `${deg}°`,
        hint: `Regarde d'abord l'ouverture de l'angle : il est ${isAcute ? 'aigu (< 90°)' : 'obtus (> 90°)'}, et le trait rouge tombe exactement au milieu entre deux dizaines !`,
        explanation: `L’angle est <strong>${isAcute ? 'aigu' : 'obtus'}</strong> et le côté rouge se situe à mi-chemin entre ${deg - 5}° et ${deg + 5}° : il mesure <strong>${deg}°</strong>.`,
        diagnose(raw) {
          if (Number(raw) === 180 - deg) {
            return `Piège de la double graduation ! Tu as lu ${180 - deg}° sur l'échelle opposée. Comme l'angle est <strong>${isAcute ? 'aigu (plus fermé qu’un angle droit)' : 'obtus (plus ouvert qu’un angle droit)'}</strong>, sa mesure est <strong>${deg}°</strong> !`;
          }
          return null;
        }
      };
    },

    // 2. Angles supplémentaires (somme = 180° sur une droite)
    angleSupplementaire() {
      const [A, O, B] = GeoLabels.triplet();
      const C = GeoLabels.otherPoint([A, O, B]);
      const given = MathFmt.randInt(38, 136);
      if (given === 90) return this.angleSupplementaire();
      const missing = 180 - given;
      const fig = window.ISLANDS_DATA[5]._raysAngleSvg({
        vertexLabel: O,
        sectors: [
          { startDeg: 0, endDeg: given, r: 44, label: `${given}°`, color: '#0E7490' },
          { startDeg: given, endDeg: 180, r: 44, label: '?', color: '#DC2626' }
        ],
        rays: [
          { deg: 0, label: A },
          { deg: given, label: C, color: '#0E7490' },
          { deg: 180, label: B }
        ]
      });

      return {
        id: `I5_P2_SUP_${given}`,
        skillId: 'I5_PAIRES_ANGLES',
        skillLabel: 'Calculer un angle supplémentaire (somme égale à 180°)',
        prompt: `Les points <span class="math-inline">${A}</span>, <span class="math-inline">${O}</span> et <span class="math-inline">${B}</span> sont alignés (ils forment un angle plat).<br>Sachant que l’angle <span class="math-inline">${A}${O}${C}</span> mesure <span class="math-inline">${given}°</span>, calcule la mesure de l’angle supplémentaire <span class="math-inline">${C}${O}${B}</span> (en degrés) :`,
        svgHtml: fig,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: '°',
        answer: String(missing),
        displayAnswer: `${missing}°`,
        hint: 'Un angle plat mesure 180° : deux angles supplémentaires ont une somme égale à 180°.',
        explanation: `<span class="math-inline">180° − ${given}° = <strong>${missing}°</strong></span>.`,
        diagnose(raw) {
          if (Number(raw) === 90 - given) {
            return `Tu as soustrait à 90° (angle droit) au lieu de <strong>180°</strong> (angle plat) !`;
          }
          if (Number(raw) === 100 - given) {
            return `Attention : un angle plat mesure <strong>180°</strong> et non 100° !`;
          }
          return null;
        }
      };
    },

    // 3. Angles opposés par le sommet
    anglesOpposesSommet() {
      const deg = MathFmt.randInt(34, 76);
      const supp = 180 - deg;
      const askOpposite = MathFmt.randInt(0, 1) === 0;
      const fig = window.ISLANDS_DATA[5]._raysAngleSvg({
        cy: 120, len: 120,
        vertexLabel: 'O',
        sectors: [
          { startDeg: 0, endDeg: deg, r: 38, label: `${deg}°`, color: '#0E7490' },
          askOpposite
            ? { startDeg: 180, endDeg: 180 + deg, r: 38, label: '?', color: '#DC2626' }
            : { startDeg: deg, endDeg: 180, r: 36, label: '?', color: '#DC2626' }
        ],
        rays: [
          { deg: 0, label: 'A' },
          { deg: 180, label: 'B' },
          { deg: deg, label: 'C', color: '#0E7490' },
          { deg: 180 + deg, label: 'D', color: '#0E7490' }
        ]
      });

      if (askOpposite) {
        return {
          id: `I5_P2_OPP_EQ_${deg}`,
          skillId: 'I5_PAIRES_ANGLES',
          skillLabel: 'Utiliser l’égalité de deux angles opposés par le sommet',
          prompt: `Les droites <span class="math-inline">(AB)</span> et <span class="math-inline">(CD)</span> se coupent en <strong>O</strong>. Sachant que l’angle <span class="math-inline">AOC</span> mesure <span class="math-inline">${deg}°</span>, quelle est la mesure de l’angle opposé par le sommet <span class="math-inline">BOD</span> (en degrés) ?`,
          svgHtml: fig,
          inputType: 'number',
          keypad: 'number',
          unitSuffix: '°',
          answer: String(deg),
          displayAnswer: `${deg}°`,
          hint: 'Deux angles opposés par le sommet ont toujours exactement la même mesure.',
          explanation: `Les angles <span class="math-inline">AOC</span> et <span class="math-inline">BOD</span> sont <strong>opposés par le sommet</strong> : ils ont donc la même mesure, soit <strong>${deg}°</strong>.`
        };
      } else {
        return {
          id: `I5_P2_OPP_SUP_${deg}`,
          skillId: 'I5_PAIRES_ANGLES',
          skillLabel: 'Combiner droite sécante et angles supplémentaires',
          prompt: `Les droites <span class="math-inline">(AB)</span> et <span class="math-inline">(CD)</span> se coupent en <strong>O</strong> et <span class="math-inline">AOC = ${deg}°</span>. Calcule la mesure de l’angle <span class="math-inline">COB</span> (en degrés) :`,
          svgHtml: fig,
          inputType: 'number',
          keypad: 'number',
          unitSuffix: '°',
          answer: String(supp),
          displayAnswer: `${supp}°`,
          hint: 'Les points A, O et B sont alignés : les angles AOC et COB sont supplémentaires (somme = 180°).',
          explanation: `<span class="math-inline">180° − ${deg}° = <strong>${supp}°</strong></span>.`
        };
      }
    },

    // 4. Combinaison angle plat + bissectrice (pré-algèbre géométrique)
    bissectriceSurAnglePlat() {
      const aoc = MathFmt.randInt(24, 68) * 2; // pair pour une bissectrice entière
      const cob = 180 - aoc;
      const halfCob = cob / 2;
      const fig = window.ISLANDS_DATA[5]._raysAngleSvg({
        vertexLabel: 'O',
        sectors: [
          { startDeg: 180 - aoc, endDeg: 180, r: 42, label: `${aoc}°`, color: '#0E7490' },
          { startDeg: 0, endDeg: (180 - aoc) / 2, r: 48, ticks: 1, color: '#16A34A' },
          { startDeg: (180 - aoc) / 2, endDeg: 180 - aoc, r: 54, ticks: 1, color: '#16A34A' }
        ],
        rays: [
          { deg: 180, label: 'A' },
          { deg: 180 - aoc, label: 'C', color: '#0E7490' },
          { deg: (180 - aoc) / 2, label: 'M', color: '#16A34A', dashed: true },
          { deg: 0, label: 'B' }
        ]
      });

      return {
        id: `I5_P2_BISPLAT_${aoc}`,
        skillId: 'I5_BISSECTRICE',
        skillLabel: 'Raisonner en 2 étapes : angle supplémentaire puis bissectrice',
        prompt: `Les points <strong>A, O et B</strong> sont alignés, <span class="math-inline">AOC = ${aoc}°</span> et la demi-droite verte <span class="math-inline">[OM)</span> est la <strong>bissectrice</strong> de l’angle <span class="math-inline">COB</span>.<br>Calcule la mesure de l’angle <span class="math-inline">MOB</span> (en degrés) :`,
        svgHtml: fig,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: '°',
        answer: String(halfCob),
        displayAnswer: `${halfCob}°`,
        hint: `Étape 1 : calcule d'abord COB = 180° − ${aoc}°. Étape 2 : partage COB en deux grâce à la bissectrice [OM).`,
        explanation: `1) <span class="math-inline">COB = 180° − ${aoc}° = ${cob}°</span>.<br>2) Comme [OM) est la bissectrice de <span class="math-inline">COB</span>, <span class="math-inline">MOB = ${cob}° ÷ 2 = <strong>${halfCob}°</strong></span>.`,
        diagnose(raw) {
          if (Number(raw) === cob) {
            return `${cob}° est la mesure de tout l'angle <strong>COB</strong> ! Il reste à diviser par 2 puisque [OM) est sa bissectrice.`;
          }
          return null;
        }
      };
    },

    // 5. Encadrements décimaux autour de 90° et 180°
    natureEncadrementDecimal() {
      const cases = [
        { val: '89,5°', right: 'Un angle aigu (car 89,5° < 90°)', trap: 'Un angle droit (car il est très proche de 90°)' },
        { val: '90,4°', right: 'Un angle obtus (car 90,4° > 90°)', trap: 'Un angle droit (car il est presque égal à 90°)' },
        { val: '179,8°', right: 'Un angle obtus (car 90° < 179,8° < 180°)', trap: 'Un angle plat (car il vaut presque 180°)' }
      ];
      const item = MathFmt.pick(cases);

      return {
        id: `I5_P2_DEC_NAT_${item.val}`,
        skillId: 'I5_NOTATION_NATURE',
        skillLabel: 'Classer un angle à mesure décimale proche d’une valeur seuil',
        prompt: `Quelle est la nature exacte d’un angle qui mesure <span class="math-inline">${item.val}</span> ?`,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          item.right,
          item.trap,
          'Un angle nul',
          'On ne peut pas classer un angle avec une virgule'
        ]),
        answer: item.right,
        displayAnswer: item.right,
        hint: 'Un angle droit vaut EXACTEMENT 90° et un angle plat vaut EXACTEMENT 180°.',
        explanation: `En géométrie, la limite est stricte : <strong>${item.right}</strong>.`
      };
    },

    // 6. Angles complémentaires dans un angle droit (90°)
    anglesComplementaires90() {
      const a1 = MathFmt.randInt(22, 68);
      const a2 = 90 - a1;
      const fig = window.ISLANDS_DATA[5]._raysAngleSvg({
        vertexLabel: 'O',
        sectors: [
          { startDeg: 0, endDeg: a1, r: 46, label: `${a1}°`, color: '#0E7490' },
          { startDeg: a1, endDeg: 90, r: 46, label: '?', color: '#DC2626' }
        ],
        rays: [
          { deg: 0, label: 'A' },
          { deg: a1, label: 'M', color: '#0E7490' },
          { deg: 90, label: 'B' }
        ]
      });

      return {
        id: `I5_P2_COMP90_${a1}`,
        skillId: 'I5_PAIRES_ANGLES',
        skillLabel: 'Calculer un angle complémentaire dans un angle droit (90°)',
        prompt: `L’angle <span class="math-inline">AOB</span> est un <strong>angle droit</strong> (<span class="math-inline">90°</span>) et <span class="math-inline">AOM = ${a1}°</span>. Calcule la mesure de l’angle <span class="math-inline">MOB</span> (en degrés) :`,
        svgHtml: fig,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: '°',
        answer: String(a2),
        displayAnswer: `${a2}°`,
        hint: 'Un angle droit mesure 90° : effectue 90° − ' + a1 + '°.',
        explanation: `<span class="math-inline">90° − ${a1}° = <strong>${a2}°</strong></span>.`
      };
    }
  },

  generateStage1() {
    const g = this.generators;
    return [
      g.notationAngleDirect.bind(g),
      g.natureAngleDirect.bind(g),
      g.lectureRapporteurDirect.bind(g),
      g.bissectriceCalculDirect.bind(g),
      g.anglesAdjacentsSomme.bind(g),
      g.notationAngleDirect.bind(g)
    ];
  },

  generateStage2() {
    const g = this.generators;
    return [
      g.rapporteurDoubleGraduation.bind(g),
      g.angleSupplementaire.bind(g),
      g.anglesOpposesSommet.bind(g),
      g.bissectriceSurAnglePlat.bind(g),
      g.natureEncadrementDecimal.bind(g),
      g.anglesComplementaires90.bind(g),
      g.rapporteurDoubleGraduation.bind(g),
      g.bissectriceSurAnglePlat.bind(g)
    ];
  },

  generateSpiralPool(count) {
    const g = this.generators;
    const fns = [
      g.notationAngleDirect, g.natureAngleDirect, g.lectureRapporteurDirect,
      g.bissectriceCalculDirect, g.angleSupplementaire,
      g.anglesOpposesSommet, g.bissectriceSurAnglePlat
    ];
    return App.buildStratifiedDeck(fns.map(fn => fn.bind(g)), count);
  },

  // ==========================================================================
  // PONTON 4 — LE VOYAGE : LE CAP DU SEXTANT D'OR (5 paliers paramétrés)
  // ==========================================================================
  generateStage4() {
    const starDeg = MathFmt.pick([35, 45, 55, 65]);
    const phareAngle = MathFmt.pick([108, 116, 124, 132]);
    const bisAngle = phareAngle / 2;
    const digueAngle = MathFmt.randInt(46, 74);
    const suppDigue = 180 - digueAngle;
    const sommeCap = bisAngle + suppDigue;

    const sextantSvg = window.ISLANDS_DATA[5]._doubleProtractorSvg({
      angle: starDeg,
      alignLeft: false,
      labels: ['H', 'O', 'E']
    });

    return [
      {
        id: `I5_VOY_1_${starDeg}`,
        skillId: 'I5_MESURE_RAPPORTEUR',
        skillLabel: 'Palier 1/5 — Relèvement de l’étoile polaire au sextant',
        storyContext: '🌟 <strong>Le Voyage — Le Cap du Sextant d’Or (Palier 1/5) :</strong> À la tombée de la nuit, le navigateur vise l’étoile E au-dessus de l’horizon [OH).',
        prompt: 'Lis la hauteur angulaire <span class="math-inline">HOE</span> de l’étoile sur le sextant (en degrés) :',
        svgHtml: sextantSvg,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: '°',
        answer: String(starDeg),
        displayAnswer: `${starDeg}°`,
        hint: 'Lis la graduation intérieure (en partant du 0° à droite) : l’angle est aigu.',
        explanation: `Le relèvement de l’étoile vaut <strong>${starDeg}°</strong>.`
      },
      {
        id: `I5_VOY_2_${starDeg}`,
        skillId: 'I5_NOTATION_NATURE',
        skillLabel: 'Palier 2/5 — Nature de l’angle de relèvement',
        storyContext: `🧭 <strong>Le Cap du Sextant d’Or (Palier 2/5) :</strong> L’angle mesuré vaut <span class="math-inline">${starDeg}°</span>.`,
        prompt: 'Quelle est la <strong>nature</strong> de cet angle de relèvement ?',
        inputType: 'choice',
        choices: MathFmt.shuffle(['Un angle aigu', 'Un angle obtus', 'Un angle droit', 'Un angle plat']),
        answer: 'Un angle aigu',
        displayAnswer: 'Un angle aigu',
        hint: `${starDeg}° est compris entre 0° et 90°.`,
        explanation: `Comme <span class="math-inline">0° &lt; ${starDeg}° &lt; 90°</span>, c’est <strong>un angle aigu</strong>.`
      },
      {
        id: `I5_VOY_3_${phareAngle}`,
        skillId: 'I5_BISSECTRICE',
        skillLabel: 'Palier 3/5 — Chenal de la bissectrice entre deux phares',
        storyContext: `🗼 <strong>Le Cap du Sextant d’Or (Palier 3/5) :</strong> Deux phares A et B forment depuis le navire O un angle <span class="math-inline">AOB = ${phareAngle}°</span>. Pour éviter les récifs, le navire doit suivre exactement la <strong>bissectrice [OM)</strong> de cet angle.`,
        prompt: 'Calcule l’angle <span class="math-inline">AOM</span> entre le phare A et la route du navire (en degrés) :',
        inputType: 'number',
        keypad: 'number',
        unitSuffix: '°',
        answer: String(bisAngle),
        displayAnswer: `${bisAngle}°`,
        hint: `La bissectrice partage ${phareAngle}° en deux angles égaux.`,
        explanation: `<span class="math-inline">AOM = ${phareAngle}° ÷ 2 = <strong>${bisAngle}°</strong></span>.`
      },
      {
        id: `I5_VOY_4_${digueAngle}`,
        skillId: 'I5_PAIRES_ANGLES',
        skillLabel: 'Palier 4/5 — Angle supplémentaire à l’entrée de la digue',
        storyContext: `⚓ <strong>Le Cap du Sextant d’Or (Palier 4/5) :</strong> À l’entrée du port, la digue rectiligne forme un angle plat (<span class="math-inline">180°</span>). Le navire arrive en faisant un angle de <span class="math-inline">${digueAngle}°</span> avec un côté de la digue.`,
        prompt: 'Calcule la mesure de l’angle <strong>supplémentaire</strong> de l’autre côté de la digue (en degrés) :',
        inputType: 'number',
        keypad: 'number',
        unitSuffix: '°',
        answer: String(suppDigue),
        displayAnswer: `${suppDigue}°`,
        hint: `Deux angles supplémentaires ont une somme égale à 180°.`,
        explanation: `<span class="math-inline">180° − ${digueAngle}° = <strong>${suppDigue}°</strong></span>.`
      },
      {
        id: `I5_VOY_5_${sommeCap}`,
        skillId: 'I5_PAIRES_ANGLES',
        skillLabel: 'Palier 5/5 — Validation du journal de navigation',
        storyContext: `📜 <strong>Le Cap du Sextant d’Or (Palier 5/5) :</strong> Pour valider son entrée au port, le capitaine additionne l’angle de la bissectrice (<span class="math-inline">${bisAngle}°</span>) et l’angle supplémentaire de la digue (<span class="math-inline">${suppDigue}°</span>).`,
        prompt: 'Calcule cette somme finale (en degrés) :',
        inputType: 'number',
        keypad: 'number',
        unitSuffix: '°',
        answer: String(sommeCap),
        displayAnswer: `${sommeCap}°`,
        hint: `Additionne ${bisAngle}° + ${suppDigue}°.`,
        explanation: `<span class="math-inline">${bisAngle}° + ${suppDigue}° = <strong>${sommeCap}°</strong></span>.`
      }
    ];
  },

  // ==========================================================================
  // ÉPREUVE 5 (BONUS) — L'ÉNIGME DU PIRATE EN 2 ACTES (16 bouées polaires)
  // ==========================================================================
  generateStage5() {
    const [O, A, B] = MathFmt.shuffle(['O', 'A', 'B', 'K', 'R', 'S']).slice(0, 3);
    // Angle AOB parmi {110°, 130°, 150°} -> Bissectrice alpha parmi {55°, 65°, 75°}
    const angleAOB = MathFmt.pick([110, 130, 150]);
    const alpha = angleAOB / 2;       // 55, 65 ou 75 (toujours 2 chiffres)
    const suppAOB = 180 - angleAOB;   // 70, 50 ou 30 (toujours 2 chiffres)
    const code = `${suppAOB}${alpha}`; // Code à 4 chiffres lié à l'Acte I

    const cx = 300, cy = 296;
    const rInner = 115; // Cercle de 3 milles
    const rOuter = 205; // Cercle de 5 milles
    const toXY = (deg, rad) => {
      const a = (deg * Math.PI) / 180;
      return [+(cx + rad * Math.cos(a)).toFixed(1), +(cy - rad * Math.sin(a)).toFixed(1)];
    };

    // 16 bouées réparties sur 8 caps (25°, 40°, alpha, 90°, 110°, 130°, 150°, 165°) x 2 distances (3 milles et 5 milles)
    const rawAngles = [25, 40, alpha, 90, 110, 130, 150, 165];
    const rawCandidates = [];
    rawAngles.forEach(deg => {
      rawCandidates.push({ deg, dist: 3, rad: rInner, isTarget: false });
      rawCandidates.push({ deg, dist: 5, rad: rOuter, isTarget: deg === alpha });
    });

    const shuffled = MathFmt.shuffle(rawCandidates);
    let targetBuoyId = '';
    const buoyDiagMap = {};

    const targets = shuffled.map((item, idx) => {
      const bName = `B${idx + 1}`;
      const [bx, by] = toXY(item.deg, item.rad);
      if (item.isTarget) {
        targetBuoyId = bName;
      } else if (item.deg === alpha && item.dist === 3) {
        buoyDiagMap[bName] = `Tu as trouvé le bon cap (${alpha}°, la bissectrice de ${angleAOB}°), mais cette bouée est à 3 milles du phare ${O} : l'indice 2 indique une distance supérieure à 4 milles !`;
      } else if (item.deg === angleAOB) {
        buoyDiagMap[bName] = `Cette bouée est alignée sur le phare ${B} (à ${angleAOB}°), alors qu'on cherche la bissectrice (la moitié de ${angleAOB}°) !`;
      } else if (item.deg === 90) {
        buoyDiagMap[bName] = `Cette bouée est à 90° (à la verticale du phare ${O}), mais la bissectrice de ${angleAOB}° vaut ${alpha}° !`;
      } else {
        buoyDiagMap[bName] = `Cette bouée est au cap ${item.deg}° (et à ${item.dist} milles de ${O}). Calcule ${angleAOB}° ÷ 2 pour trouver le cap de la bissectrice !`;
      }
      return {
        id: bName,
        label: bName,
        display: `Bouée ${bName} (cap ${item.deg}°, ${item.dist} milles)`,
        x: bx,
        y: by
      };
    });

    const [ax, ay] = toXY(0, rOuter + 28);
    const [bxPos, byPos] = toXY(angleAOB, rOuter + 28);

    // On dessine uniquement les deux demi-droites de référence [OA) et [OB) et les deux cercles de distance (3 et 5 milles), SANS la bissectrice !
    const baseMapSvg = SVGTools.treasureMap({
      width: 600,
      height: 340,
      segments: [
        { x1: cx, y1: cy, x2: ax, y2: ay, color: '#0E7490' },
        { x1: cx, y1: cy, x2: bxPos, y2: byPos, color: '#7C3AED' }
      ],
      landmarks: [
        { x: cx, y: cy, label: O, color: '#132A3E' },
        { x: ax - 14, y: ay, label: A, color: '#0E7490' },
        { x: bxPos, y: byPos, label: B, color: '#7C3AED' }
      ],
      targets
    });

    // Ajout des deux cercles concentriques de portée (3 milles et 5 milles) pour la lecture visuelle
    const overlayRings = `
      <circle cx="${cx}" cy="${cy}" r="${rInner}" fill="none" stroke="#0E7490" stroke-width="1.3" stroke-dasharray="5,4" opacity="0.55"/>
      <circle cx="${cx}" cy="${cy}" r="${rOuter}" fill="none" stroke="#0E7490" stroke-width="1.3" stroke-dasharray="5,4" opacity="0.55"/>
      <text x="${cx + rInner - 6}" y="${cy + 14}" font-size="10.5" font-weight="800" fill="#0C4A6E">3 milles</text>
      <text x="${cx + rOuter - 6}" y="${cy + 14}" font-size="10.5" font-weight="800" fill="#0C4A6E">5 milles</text>
    `;
    const mapSvg = baseMapSvg.replace('</svg>', `${overlayRings}</svg>`);

    return [
      // ACTE I — LA CARTE (3 coups de pelle parmi 16 bouées)
      {
        id: `I5_PIR_ACT1_${targetBuoyId}_${angleAOB}`,
        skillId: 'I5_BISSECTRICE',
        skillLabel: 'Énigme du Pirate · Acte I : Repérer le cap de la bissectrice (16 bouées)',
        storyContext: '🏴‍☠️ <strong>Le Relèvement au Sextant — Acte I : La Carte (3 coups de pelle) :</strong> Depuis le phare <strong>' + O + '</strong>, le rayon <strong>[' + O + A + ')</strong> indique le cap <span class="math-inline">0°</span> et le phare <strong>' + B + '</strong> se situe au cap <span class="math-inline">' + angleAOB + '°</span>.',
        prompt: `Analyse les deux indices sur ton <strong>ardoise</strong> et <strong>clique sur la bonne bouée M</strong> :<br>
          <strong>• Indice 1 :</strong> La bouée M se trouve exactement sur la <strong>bissectrice</strong> de l’angle <span class="math-inline">${A}${O}${B}</span> (qui mesure <span class="math-inline">${angleAOB}°</span>).<br>
          <strong>• Indice 2 :</strong> La bouée M est située en dehors du disque de rayon <strong>4 milles</strong> autour de ${O} (<span class="math-inline">${O}M &gt; 4 milles</span>).`,
        svgHtml: mapSvg,
        inputType: 'interactive',
        answer: targetBuoyId,
        displayAnswer: `Bouée ${targetBuoyId} (cap ${alpha}°, à 5 milles)`,
        diagnoseTarget(clickedId) {
          return buoyDiagMap[clickedId] || null;
        },
        hint: `La bissectrice partage l'angle ${angleAOB}° en deux angles égaux : calcule ${angleAOB}° ÷ 2 pour trouver le cap de la bouée.`,
        progressiveHints: [
          `La bissectrice de <span class="math-inline">${angleAOB}°</span> correspond au cap <span class="math-inline">${angleAOB}° ÷ 2 = <strong>${alpha}°</strong></span>. Deux bouées sont alignées sur ce cap (une à 3 milles, une à 5 milles).`,
          `L'indice 2 impose <span class="math-inline">${O}M &gt; 4 milles</span> : choisis la bouée extérieure (sur le cercle de 5 milles) au cap <strong>${alpha}°</strong>, soit la bouée <strong>${targetBuoyId}</strong> !`
        ],
        explanation: `• La bissectrice de <span class="math-inline">${angleAOB}°</span> donne le cap <span class="math-inline">${angleAOB}° ÷ 2 = <strong>${alpha}°</strong></span>.<br>
          • Comme <span class="math-inline">${O}M &gt; 4 milles</span>, la bouée est sur le cercle extérieur de 5 milles : c’est la bouée <strong>${targetBuoyId}</strong> !`
      },
      // ACTE II — LE CADENAS DU COFFRE (3 essais)
      {
        id: `I5_PIR_ACT2_${code}`,
        skillId: 'I5_PAIRES_ANGLES',
        skillLabel: 'Énigme du Pirate · Acte II : Déduire les deux angles du cadenas',
        storyContext: `💰 <strong>Le Relèvement au Sextant — Acte II : Le Cadenas (3 essais) :</strong> Tu as remonté le coffre attaché à la bouée <strong>M (${targetBuoyId}, au cap ${alpha}°)</strong> !`,
        prompt: `À partir des mesures découvertes à l'Acte I (<span class="math-inline">${A}${O}${B} = ${angleAOB}°</span> et <span class="math-inline">${A}${O}M = ${alpha}°</span>), calcule sur ton <strong>ardoise</strong> les deux angles qui ouvrent le cadenas :<br>
          <strong>1.</strong> La mesure (en °) de l’angle <strong>supplémentaire</strong> à <span class="math-inline">${A}${O}${B}</span> ;<br>
          <strong>2.</strong> Suivie de la mesure (en °) d’un angle <strong>opposé par le sommet</strong> à <span class="math-inline">${A}${O}M</span>.<br>
          Accole ces deux nombres pour former le <strong>code à 4 chiffres</strong> :`,
        inputType: 'number',
        keypad: 'number',
        answer: code,
        displayAnswer: `${code} (${suppAOB}° suivi de ${alpha}°)`,
        hint: `1) Deux angles supplémentaires ont une somme égale à 180°. 2) Deux angles opposés par le sommet ont la même mesure.`,
        progressiveHints: [
          `• Angle supplémentaire à <span class="math-inline">${angleAOB}°</span> : <span class="math-inline">180° − ${angleAOB}° = <strong>${suppAOB}°</strong></span>.`,
          `• Angle opposé par le sommet à <span class="math-inline">${alpha}°</span> : <strong>${alpha}°</strong>. Accole <strong>${suppAOB}</strong> et <strong>${alpha}</strong> !`
        ],
        explanation: `• Angle supplémentaire à <span class="math-inline">${angleAOB}°</span> : <span class="math-inline">180° − ${angleAOB}° = <strong>${suppAOB}°</strong></span>.<br>
          • Angle opposé par le sommet à <span class="math-inline">${alpha}°</span> : <strong>${alpha}°</strong> (ils sont égaux).<br>
          • Le code à 4 chiffres du cadenas est donc <strong>${code}</strong> !`
      }
    ];
  }
};
