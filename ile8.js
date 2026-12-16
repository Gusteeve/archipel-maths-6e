/**
 * ============================================================================
 * ÎLE 8 — QUADRILATÈRES PARTICULIERS (RECTANGLE, LOSANGE, CARRÉ)
 * Programme 6ème (Cycle 3) — Standard V3 : Pioche stratifiée, Fiche Méthode,
 * Coups de pouce progressifs (2 niveaux), Ponton 4 (Choisir / Écrire / Réaliser)
 * et Énigme du Pirate en 2 actes (Bancs de Sable -> Cadenas 4 chiffres).
 * ============================================================================
 */
window.ISLANDS_DATA[8] = {
  voyageTitle: "L'Architecture du Fort de l'Amirauté et les Bastions",
  pirateTitle: "Les Quatre Balises de l'Amirauté : Acte I, place le 4e sommet D du rectangle (3 coups de pelle) ; Acte II, compose le code à 4 chiffres (3 essais).",

  methodSheet: `
    <div style="line-height:1.7;">
      <h4 style="color:#0E7490; margin:0 0 8px;">1. Vocabulaire et nomination d’un quadrilatère</h4>
      <p style="margin:0 0 10px;">Pour nommer un quadrilatère, on cite ses 4 sommets dans l’ordre en <strong>tournant autour de la figure</strong> (ex. <span class="math-inline">ABCD</span> ou <span class="math-inline">ADCB</span>, mais jamais <span class="math-inline">ABDC</span> qui croise les diagonales).<br>
      Dans <span class="math-inline">ABCD</span> : <span class="math-inline">[AB]</span> et <span class="math-inline">[CD]</span> sont des <strong>côtés opposés</strong> ; <span class="math-inline">[AB]</span> et <span class="math-inline">[BC]</span> sont des <strong>côtés consécutifs</strong> ; <span class="math-inline">[AC]</span> et <span class="math-inline">[BD]</span> sont les <strong>diagonales</strong>.</p>

      <h4 style="color:#0E7490; margin:14px 0 8px;">2. Propriétés des trois quadrilatères particuliers</h4>
      <ul style="margin:0 0 10px; padding-left:20px;">
        <li><strong>Le rectangle :</strong> 4 angles droits ; côtés opposés parallèles et de même longueur ; <strong>diagonales de même longueur</strong> qui se coupent en leur milieu.</li>
        <li><strong>Le losange :</strong> 4 côtés de même longueur ; côtés opposés parallèles ; angles opposés de même mesure ; <strong>diagonales perpendiculaires</strong> qui se coupent en leur milieu.</li>
        <li><strong>Le carré :</strong> à la fois un <strong>rectangle</strong> et un <strong>losange</strong> (4 côtés égaux, 4 angles droits, diagonales perpendiculaires, de même longueur et se coupant en leur milieu).</li>
      </ul>

      <h4 style="color:#0E7490; margin:14px 0 8px;">3. Propriétés caractéristiques pour reconnaître leur nature</h4>
      <p style="margin:0;">• Un quadrilatère qui possède <strong>3 angles droits</strong> est un <strong>rectangle</strong>.<br>
      • Un quadrilatère qui possède <strong>4 côtés de même longueur</strong> est un <strong>losange</strong>.<br>
      • Un quadrilatère dont les diagonales ont la <strong>même longueur</strong> et se coupent en leur <strong>milieu</strong> est un <strong>rectangle</strong> (et si elles sont en plus <strong>perpendiculaires</strong>, c’est un <strong>carré</strong>).</p>
    </div>
  `,

  // Générateur interne de figure SVG de quadrilatère codé
  _buildQuadSvg(opts) {
    const w = opts.width || 440, h = opts.height || 235;
    const pts = opts.pts; // [{x, y, label, dx, dy}, ...] (4 sommets dans l'ordre)
    let svg = `<svg viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${w}px;" xmlns="http://www.w3.org/2000/svg">`;

    // Polygone de fond
    const polyStr = pts.map(p => `${p.x},${p.y}`).join(' ');
    svg += `<polygon points="${polyStr}" fill="${opts.fill || 'rgba(14, 116, 144, 0.08)'}" stroke="#132A3E" stroke-width="2.6" stroke-linejoin="round"/>`;

    // Diagonales optionnelles
    if (opts.showDiagonals) {
      svg += `<line x1="${pts[0].x}" y1="${pts[0].y}" x2="${pts[2].x}" y2="${pts[2].y}" stroke="#0284C7" stroke-width="2" stroke-dasharray="6,4"/>`;
      svg += `<line x1="${pts[1].x}" y1="${pts[1].y}" x2="${pts[3].x}" y2="${pts[3].y}" stroke="#0284C7" stroke-width="2" stroke-dasharray="6,4"/>`;
      const ox = (pts[0].x + pts[2].x) / 2;
      const oy = (pts[0].y + pts[2].y) / 2;

      if (opts.diagRightAngle) {
        const size = 13;
        const u1x = (pts[1].x - ox) / Math.hypot(pts[1].x - ox, pts[1].y - oy);
        const u1y = (pts[1].y - oy) / Math.hypot(pts[1].x - ox, pts[1].y - oy);
        const u2x = (pts[2].x - ox) / Math.hypot(pts[2].x - ox, pts[2].y - oy);
        const u2y = (pts[2].y - oy) / Math.hypot(pts[2].x - ox, pts[2].y - oy);
        const p1x = ox + u1x * size, p1y = oy + u1y * size;
        const p2x = p1x + u2x * size, p2y = p1y + u2y * size;
        const p3x = ox + u2x * size, p3y = oy + u2y * size;
        svg += `<polygon points="${ox},${oy} ${p1x},${p1y} ${p2x},${p2y} ${p3x},${p3y}" fill="rgba(22,163,74,0.22)" stroke="#16A34A" stroke-width="2"/>`;
      }

      if (opts.diagTicks) {
        // [t0, t1, t2, t3] : nombre de traits sur chaque demi-diagonale
        pts.forEach((p, idx) => {
          const tk = opts.diagTicks[idx] || 0;
          if (!tk) return;
          const mx = (ox + p.x) / 2, my = (oy + p.y) / 2;
          const ang = Math.atan2(p.y - oy, p.x - ox);
          const perp = ang + Math.PI / 2;
          const offsets = tk === 1 ? [0] : [-4, 4];
          offsets.forEach(off => {
            const cx = mx + Math.cos(ang) * off, cy = my + Math.sin(ang) * off;
            svg += `<line x1="${cx - Math.cos(perp)*7}" y1="${cy - Math.sin(perp)*7}" x2="${cx + Math.cos(perp)*7}" y2="${cy + Math.sin(perp)*7}" stroke="#0284C7" stroke-width="2.2"/>`;
          });
        });
      }

      if (opts.centerLabel) {
        svg += `<text x="${ox + (opts.centerDx ?? 0)}" y="${oy + (opts.centerDy ?? -10)}" text-anchor="middle" font-family="Lexend, sans-serif" font-size="14" font-weight="800" fill="#0E7490">${opts.centerLabel}</text>`;
      }
    }

    // Codages d'angles droits aux sommets
    (opts.rightCorners || []).forEach(idx => {
      const curr = pts[idx];
      const prev = pts[(idx + 3) % 4];
      const next = pts[(idx + 1) % 4];
      const size = 14;
      const u1x = (prev.x - curr.x) / Math.hypot(prev.x - curr.x, prev.y - curr.y);
      const u1y = (prev.y - curr.y) / Math.hypot(prev.x - curr.x, prev.y - curr.y);
      const u2x = (next.x - curr.x) / Math.hypot(next.x - curr.x, next.y - curr.y);
      const u2y = (next.y - curr.y) / Math.hypot(next.x - curr.x, next.y - curr.y);
      const p1x = curr.x + u1x * size, p1y = curr.y + u1y * size;
      const p2x = p1x + u2x * size, p2y = p1y + u2y * size;
      const p3x = curr.x + u2x * size, p3y = curr.y + u2y * size;
      svg += `<polygon points="${curr.x},${curr.y} ${p1x},${p1y} ${p2x},${p2y} ${p3x},${p3y}" fill="rgba(22,163,74,0.22)" stroke="#16A34A" stroke-width="2"/>`;
    });

    // Codages et labels des 4 côtés
    for (let i = 0; i < 4; i++) {
      const a = pts[i], b = pts[(i + 1) % 4];
      const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      const ang = Math.atan2(b.y - a.y, b.x - a.x);
      const perp = ang + Math.PI / 2;

      const tk = opts.sideTicks ? opts.sideTicks[i] : 0;
      if (tk) {
        const offsets = tk === 1 ? [0] : [-4, 4];
        offsets.forEach(off => {
          const cx = mx + Math.cos(ang) * off, cy = my + Math.sin(ang) * off;
          svg += `<line x1="${cx - Math.cos(perp)*7}" y1="${cy - Math.sin(perp)*7}" x2="${cx + Math.cos(perp)*7}" y2="${cy + Math.sin(perp)*7}" stroke="#DC2626" stroke-width="2.4"/>`;
        });
      }

      const lbl = opts.sideLabels ? opts.sideLabels[i] : '';
      if (lbl) {
        const offDist = opts.sideLabelOffsets ? opts.sideLabelOffsets[i] : 18;
        const lx = mx - Math.cos(perp) * offDist;
        const ly = my - Math.sin(perp) * offDist + 4;
        svg += `<text x="${lx}" y="${ly}" text-anchor="middle" font-family="Lexend, sans-serif" font-size="14" font-weight="800" fill="#132A3E">${lbl}</text>`;
      }
    }

    // Sommets
    pts.forEach(p => {
      svg += `<circle cx="${p.x}" cy="${p.y}" r="4" fill="#132A3E"/>`;
      if (p.label) {
        svg += `<text x="${p.x + (p.dx ?? 0)}" y="${p.y + (p.dy ?? -10)}" text-anchor="middle" font-family="Lexend, sans-serif" font-size="16" font-weight="800" fill="#132A3E">${p.label}</text>`;
      }
    });

    svg += `</svg>`;
    return svg;
  },

  generators: {
    // ========================================================================
    // PONTON 1 — AUTOMATISMES DIRECTS (Minuteur souple 08:00, sans coup de pouce)
    // ========================================================================

    nommerQuadrilatereDirect() {
      const [A, B, C, D] = GeoLabels.quad();
      const svg = window.ISLANDS_DATA[8]._buildQuadSvg({
        pts: [
          { x: 120, y: 55,  label: A, dx: -14, dy: -6 },
          { x: 315, y: 45,  label: B, dx: 14,  dy: -6 },
          { x: 335, y: 185, label: C, dx: 14,  dy: 16 },
          { x: 105, y: 175, label: D, dx: -14, dy: 16 }
        ]
      });
      const ans = `${A}${D}${C}${B}`;

      return {
        id: `I8_P1_NOM_${A}${B}${C}${D}`,
        skillId: 'I8_VOCABULAIRE_QUAD',
        skillLabel: 'Nommer correctement un quadrilatère en suivant son contour',
        prompt: `Observe le quadrilatère ci-dessous. Parmi ces quatre écritures, laquelle désigne correctement ce quadrilatère ?`,
        svgHtml: svg,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          ans,
          `${A}${B}${D}${C}`,
          `${A}${C}${B}${D}`,
          `${B}${D}${A}${C}`
        ]),
        answer: ans,
        displayAnswer: ans,
        explanation: `On nomme un quadrilatère en suivant son contour sans croiser les diagonales : <span class="math-inline">${A} → ${D} → ${C} → ${B}</span> donne <strong>${ans}</strong> (ou ${A}${B}${C}${D}).`
      };
    },

    vocabulaireQuadrilatereDirect() {
      const [A, B, C, D] = GeoLabels.quad();
      const svg = window.ISLANDS_DATA[8]._buildQuadSvg({
        pts: [
          { x: 120, y: 55,  label: A, dx: -14, dy: -6 },
          { x: 310, y: 55,  label: B, dx: 14,  dy: -6 },
          { x: 310, y: 180, label: C, dx: 14,  dy: 16 },
          { x: 120, y: 180, label: D, dx: -14, dy: 16 }
        ]
      });

      const bank = [
        {
          ask: `un <strong>côté opposé</strong> au côté <span class="math-inline">[${A}${B}]</span>`,
          ans: `[${D}${C}]`,
          distractors: [`[${B}${C}]`, `[${A}${C}]`, `[${A}${D}]`],
          expl: `Dans le quadrilatère ${A}${B}${C}${D}, le côté opposé (en face) à [${A}${B}] est <span class="math-inline"><strong>[${D}${C}]</strong></span>.`
        },
        {
          ask: `les deux <strong>diagonales</strong> du quadrilatère <span class="math-inline">${A}${B}${C}${D}</span>`,
          ans: `[${A}${C}] et [${B}${D}]`,
          distractors: [`[${A}${B}] et [${C}${D}]`, `[${A}${D}] et [${B}${C}]`, `[${A}${B}] et [${B}${C}]`],
          expl: `Les diagonales relient deux sommets opposés : <span class="math-inline"><strong>[${A}${C}] et [${B}${D}]</strong></span>.`
        },
        {
          ask: `un <strong>côté consécutif</strong> au côté <span class="math-inline">[${A}${B}]</span>`,
          ans: `[${B}${C}]`,
          distractors: [`[${D}${C}]`, `[${A}${C}]`, `[${B}${D}]`],
          expl: `Deux côtés consécutifs se suivent et partagent un sommet commun : <span class="math-inline"><strong>[${B}${C}]</strong></span> (ou [${A}${D}]) est consécutif à [${A}${B}].`
        }
      ];
      const item = MathFmt.pick(bank);

      return {
        id: `I8_P1_VOC_${A}${B}${C}${D}_${item.ans}`,
        skillId: 'I8_VOCABULAIRE_QUAD',
        skillLabel: 'Identifier côtés opposés, côtés consécutifs et diagonales',
        prompt: `Dans le quadrilatère <span class="math-inline">${A}${B}${C}${D}</span> ci-dessous, indique ${item.ask} :`,
        svgHtml: svg,
        inputType: 'choice',
        choices: MathFmt.shuffle([item.ans, ...item.distractors]),
        answer: item.ans,
        displayAnswer: item.ans,
        explanation: item.expl
      };
    },

    definitionQuadrilatereDirect() {
      const bank = [
        {
          prompt: `Quelle est la <strong>définition</strong> d’un <strong>losange</strong> ?`,
          ans: 'Un quadrilatère qui a ses 4 côtés de même longueur',
          distractors: [
            'Un quadrilatère qui a ses 4 angles droits',
            'Un quadrilatère qui a 2 côtés de même longueur',
            'Un quadrilatère qui a ses diagonales de même longueur'
          ],
          expl: 'Par définition, un <strong>losange</strong> est un quadrilatère ayant ses <strong>4 côtés de même longueur</strong>.'
        },
        {
          prompt: `Quelle est la <strong>définition</strong> d’un <strong>rectangle</strong> ?`,
          ans: 'Un quadrilatère qui a ses 4 angles droits',
          distractors: [
            'Un quadrilatère qui a ses 4 côtés de même longueur',
            'Un quadrilatère qui a un seul angle droit',
            'Un quadrilatère qui a ses diagonales perpendiculaires'
          ],
          expl: 'Par définition, un <strong>rectangle</strong> est un quadrilatère ayant ses <strong>4 angles droits</strong>.'
        },
        {
          prompt: `Quelle est la <strong>définition</strong> d’un <strong>carré</strong> ?`,
          ans: 'Un quadrilatère qui a à la fois 4 angles droits et 4 côtés de même longueur',
          distractors: [
            'Un quadrilatère qui a seulement 4 côtés de même longueur',
            'Un quadrilatère qui a seulement 4 angles droits',
            'Un quadrilatère dont les côtés sont deux à deux de même longueur'
          ],
          expl: 'Un <strong>carré</strong> est à la fois un rectangle (4 angles droits) et un losange (4 côtés de même longueur).'
        }
      ];
      const item = MathFmt.pick(bank);

      return {
        id: `I8_P1_DEF_${item.ans.slice(0, 22)}`,
        skillId: 'I8_PROPRIETES_QUAD',
        skillLabel: 'Restituer les définitions du rectangle, du losange et du carré',
        prompt: item.prompt,
        inputType: 'choice',
        choices: MathFmt.shuffle([item.ans, ...item.distractors]),
        answer: item.ans,
        displayAnswer: item.ans,
        explanation: item.expl
      };
    },

    proprieteCotesDirect() {
      const [A, B, C, D] = GeoLabels.quad();
      const isLosange = MathFmt.randInt(0, 1) === 0;
      if (isLosange) {
        const c = MathFmt.randInt(4, 13);
        const perim = c * 4;
        return {
          id: `I8_P1_COT_LOS_${A}${B}${C}${D}_${c}`,
          skillId: 'I8_PROPRIETES_QUAD',
          skillLabel: 'Calculer le périmètre d’un losange grâce à l’égalité de ses 4 côtés',
          prompt: `<span class="math-inline">${A}${B}${C}${D}</span> est un <strong>losange</strong> tel que <span class="math-inline">${A}${B} = ${c} cm</span>.<br>Quel est le <strong>périmètre</strong> (en cm) de ce losange ?`,
          inputType: 'number',
          keypad: 'number',
          unitSuffix: 'cm',
          answer: String(perim),
          displayAnswer: `${perim} cm`,
          explanation: `Un losange a ses 4 côtés de même longueur : <span class="math-inline">P = 4 × ${c} = <strong>${perim} cm</strong></span>.`
        };
      } else {
        const L = MathFmt.randInt(7, 15);
        const l = MathFmt.randInt(3, L - 2);
        return {
          id: `I8_P1_COT_REC_${A}${B}${C}${D}_${L}_${l}`,
          skillId: 'I8_PROPRIETES_QUAD',
          skillLabel: 'Utiliser l’égalité des côtés opposés d’un rectangle',
          prompt: `<span class="math-inline">${A}${B}${C}${D}</span> est un <strong>rectangle</strong> tel que <span class="math-inline">${A}${B} = ${L} cm</span> et <span class="math-inline">${B}${C} = ${l} cm</span>.<br>Quelle est la longueur du côté opposé <span class="math-inline">${D}${C}</span> (en cm) ?`,
          inputType: 'number',
          keypad: 'number',
          unitSuffix: 'cm',
          answer: String(L),
          displayAnswer: `${L} cm`,
          explanation: `Dans un rectangle, les côtés opposés ont la même longueur : <span class="math-inline">${D}${C} = ${A}${B} = <strong>${L} cm</strong></span>.`
        };
      }
    },

    proprieteDiagonalesDirect() {
      const [A, B, C, D] = GeoLabels.quad();
      const d = MathFmt.randInt(6, 16);
      return {
        id: `I8_P1_DIAG_REC_${A}${B}${C}${D}_${d}`,
        skillId: 'I8_DIAGONALES',
        skillLabel: 'Utiliser l’égalité des diagonales d’un rectangle',
        prompt: `<span class="math-inline">${A}${B}${C}${D}</span> est un <strong>rectangle</strong> dont la diagonale <span class="math-inline">[${A}${C}]</span> mesure <span class="math-inline">${d} cm</span>.<br>Quelle est la longueur de l’autre diagonale <span class="math-inline">[${B}${D}]</span> (en cm) ?`,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: 'cm',
        answer: String(d),
        displayAnswer: `${d} cm`,
        explanation: `Les diagonales d’un rectangle ont toujours la <strong>même longueur</strong> : <span class="math-inline">${B}${D} = ${A}${C} = <strong>${d} cm</strong></span>.`
      };
    },

    reconnaitreCodageDirect() {
      const [A, B, C, D] = GeoLabels.quad();
      const mode = MathFmt.randInt(0, 2);

      if (mode === 0) {
        const svg = window.ISLANDS_DATA[8]._buildQuadSvg({
          pts: [
            { x: 220, y: 32,  label: A, dy: -10 },
            { x: 335, y: 118, label: B, dx: 15, dy: 5 },
            { x: 220, y: 204, label: C, dy: 20 },
            { x: 105, y: 118, label: D, dx: -15, dy: 5 }
          ],
          sideTicks: [2, 2, 2, 2]
        });
        return {
          id: `I8_P1_COD_LOS_${A}${B}${C}${D}`,
          skillId: 'I8_RECONNAITRE_CODAGE',
          skillLabel: 'Reconnaître un losange grâce aux codages de ses côtés',
          prompt: `D'après les codages de la figure ci-dessous, quelle est la nature précise du quadrilatère <span class="math-inline">${A}${B}${C}${D}</span> ?`,
          svgHtml: svg,
          inputType: 'choice',
          choices: MathFmt.shuffle(['Un losange', 'Un rectangle', 'Un carré', 'Un triangle']),
          answer: 'Un losange',
          displayAnswer: 'Un losange',
          explanation: `Ses <strong>4 côtés sont codés de même longueur</strong> (sans angle droit codé) : c’est donc un <strong>losange</strong>.`
        };
      } else if (mode === 1) {
        const svg = window.ISLANDS_DATA[8]._buildQuadSvg({
          pts: [
            { x: 110, y: 55,  label: A, dx: -14, dy: -6 },
            { x: 330, y: 55,  label: B, dx: 14,  dy: -6 },
            { x: 330, y: 180, label: C, dx: 14,  dy: 16 },
            { x: 110, y: 180, label: D, dx: -14, dy: 16 }
          ],
          rightCorners: [0, 1, 2, 3]
        });
        return {
          id: `I8_P1_COD_REC_${A}${B}${C}${D}`,
          skillId: 'I8_RECONNAITRE_CODAGE',
          skillLabel: 'Reconnaître un rectangle grâce aux codages de ses angles droits',
          prompt: `D'après les codages de la figure ci-dessous, quelle est la nature précise du quadrilatère <span class="math-inline">${A}${B}${C}${D}</span> ?`,
          svgHtml: svg,
          inputType: 'choice',
          choices: MathFmt.shuffle(['Un rectangle', 'Un losange', 'Un carré', 'Un quadrilatère quelconque']),
          answer: 'Un rectangle',
          displayAnswer: 'Un rectangle',
          explanation: `Ses <strong>4 angles droits</strong> sont codés (sans égalité des 4 côtés) : c’est un <strong>rectangle</strong>.`
        };
      } else {
        const svg = window.ISLANDS_DATA[8]._buildQuadSvg({
          pts: [
            { x: 150, y: 45,  label: A, dx: -14, dy: -6 },
            { x: 290, y: 45,  label: B, dx: 14,  dy: -6 },
            { x: 290, y: 185, label: C, dx: 14,  dy: 16 },
            { x: 150, y: 185, label: D, dx: -14, dy: 16 }
          ],
          rightCorners: [0, 1, 2, 3],
          sideTicks: [1, 1, 1, 1]
        });
        return {
          id: `I8_P1_COD_CAR_${A}${B}${C}${D}`,
          skillId: 'I8_RECONNAITRE_CODAGE',
          skillLabel: 'Reconnaître un carré grâce aux codages des côtés et des angles',
          prompt: `D'après les codages de la figure ci-dessous, quelle est la nature la plus précise du quadrilatère <span class="math-inline">${A}${B}${C}${D}</span> ?`,
          svgHtml: svg,
          inputType: 'choice',
          choices: MathFmt.shuffle(['Un carré', 'Uniquement un losange', 'Uniquement un rectangle', 'Un trapèze']),
          answer: 'Un carré',
          displayAnswer: 'Un carré',
          explanation: `Il possède à la fois <strong>4 angles droits</strong> et <strong>4 côtés de même longueur</strong> : c’est un <strong>carré</strong>.`
        };
      }
    },

    // ========================================================================
    // PONTON 2 — APPROFONDISSEMENT & PIÈGES (2 coups de pouce progressifs)
    // ========================================================================

    inclusionCarreRectangleLosange() {
      const bank = [
        {
          prompt: `Affirmation : <em>« Tout <strong>carré</strong> est aussi un <strong>rectangle</strong> et un <strong>losange</strong>. »</em> Cette affirmation est-elle vraie ou fausse ?`,
          ans: 'Vrai : le carré possède bien 4 angles droits (rectangle) et 4 côtés égaux (losange)',
          distractors: [
            'Faux : un carré ne peut pas être un losange car il a des angles droits',
            'Faux : un rectangle doit obligatoirement avoir deux côtés plus longs que les autres',
            'Faux : un carré n’est ni un rectangle ni un losange'
          ],
          h1: 'Vérifie si un carré respecte la définition d’un rectangle (avoir 4 angles droits) et celle d’un losange (avoir 4 côtés de même longueur).',
          h2: 'Un carré a 4 angles droits (c’est donc un rectangle particulier) et 4 côtés de même longueur (c’est donc un losange particulier) !',
          expl: '<strong>Vrai !</strong> Le carré réunit toutes les propriétés du rectangle (4 angles droits) et du losange (4 côtés de même longueur).'
        },
        {
          prompt: `Affirmation : <em>« Tout <strong>losange</strong> est un <strong>carré</strong>. »</em> Cette affirmation est-elle vraie ou fausse ?`,
          ans: 'Faux : un losange n’a pas obligatoirement d’angles droits',
          distractors: [
            'Vrai : dès qu’un quadrilatère a 4 côtés égaux, c’est un carré',
            'Vrai : car ses diagonales sont perpendiculaires',
            'Faux : un losange n’a que 2 côtés égaux'
          ],
          h1: 'Un losange a bien ses 4 côtés de même longueur, mais qu’en est-il de ses 4 angles ?',
          h2: 'Pour être un carré, il faut 4 côtés égaux <strong>ET</strong> 4 angles droits. Un losange « aplati » n’a pas d’angle droit.',
          expl: '<strong>Faux !</strong> Un losange a ses 4 côtés égaux, mais il ne devient un carré que s’il possède en plus un angle droit.'
        }
      ];
      const item = MathFmt.pick(bank);

      return {
        id: `I8_P2_INCL_${item.ans.slice(0, 18)}`,
        skillId: 'I8_PROPRIETES_QUAD',
        skillLabel: 'Comprendre les inclusions entre carré, rectangle et losange',
        prompt: item.prompt,
        inputType: 'choice',
        choices: MathFmt.shuffle([item.ans, ...item.distractors]),
        answer: item.ans,
        displayAnswer: item.ans,
        hints: [item.h1, item.h2],
        explanation: item.expl
      };
    },

    losangeDiagonalesCroquis() {
      // Inspiré du losange ALOS du cours avec diagonales cotées
      const d1 = MathFmt.pick([6, 8, 10, 12]);
      const d2 = MathFmt.pick([4, 6, 8]);
      const half1 = d1 / 2;

      const svg = window.ISLANDS_DATA[8]._buildQuadSvg({
        pts: [
          { x: 220, y: 28,  label: 'A', dy: -10 },
          { x: 330, y: 118, label: 'S', dx: 15, dy: 5 },
          { x: 220, y: 208, label: 'O', dy: 20 },
          { x: 110, y: 118, label: 'L', dx: -15, dy: 5 }
        ],
        showDiagonals: true,
        diagRightAngle: true,
        diagTicks: [2, 1, 2, 1],
        centerLabel: 'I',
        centerDx: -14,
        centerDy: -10
      });

      return {
        id: `I8_P2_ALOS_${d1}_${d2}`,
        skillId: 'I8_DIAGONALES',
        skillLabel: 'Exploiter les diagonales perpendiculaires et sécantes en leur milieu d’un losange',
        prompt: `<span class="math-inline">ALOS</span> est un <strong>losange</strong> dont les diagonales <span class="math-inline">[AO]</span> et <span class="math-inline">[LS]</span> se coupent en <strong>I</strong>, avec <span class="math-inline">AO = ${d1} cm</span> et <span class="math-inline">LS = ${d2} cm</span>.<br>Quelle est la longueur <span class="math-inline">IA</span> (en cm) et quelle est la nature du triangle <span class="math-inline">AIL</span> ?`,
        svgHtml: svg,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          `IA = ${half1} cm et AIL est un triangle rectangle en I`,
          `IA = ${d1} cm et AIL est un triangle équilatéral`,
          `IA = ${d2 / 2} cm et AIL est un triangle isocèle en A`,
          `IA = ${half1} cm et AIL est un triangle quelconque sans angle droit`
        ]),
        answer: `IA = ${half1} cm et AIL est un triangle rectangle en I`,
        displayAnswer: `IA = ${half1} cm ; triangle rectangle en I`,
        hints: [
          `Les diagonales d’un losange se coupent en leur <strong>milieu</strong> I : <span class="math-inline">IA = AO ÷ 2</span>.`,
          `De plus, les diagonales d’un losange sont <strong>perpendiculaires</strong> en I : l’angle en I est donc un angle droit !`
        ],
        explanation: `Dans un losange, les diagonales sont <strong>perpendiculaires</strong> et se coupent en leur <strong>milieu</strong> : <span class="math-inline">IA = ${d1} ÷ 2 = <strong>${half1} cm</strong></span> et le triangle <span class="math-inline">AIL</span> est <strong>rectangle en I</strong>.`
      };
    },

    rectangleDiagonalesMilieu() {
      const [A, B, C, D] = GeoLabels.quad();
      const half = MathFmt.pick([3.5, 4.5, 5.5, 6.5]);
      const full = half * 2;
      const halfStr = MathFmt.formatDec(half);

      const svg = window.ISLANDS_DATA[8]._buildQuadSvg({
        pts: [
          { x: 110, y: 50,  label: A, dx: -14, dy: -6 },
          { x: 330, y: 50,  label: B, dx: 14,  dy: -6 },
          { x: 330, y: 185, label: C, dx: 14,  dy: 16 },
          { x: 110, y: 185, label: D, dx: -14, dy: 16 }
        ],
        rightCorners: [0, 1, 2, 3],
        showDiagonals: true,
        diagTicks: [1, 1, 1, 1],
        centerLabel: 'O',
        centerDx: 0,
        centerDy: -12
      });

      return {
        id: `I8_P2_RECDM_${A}${B}${C}${D}_${halfStr}`,
        skillId: 'I8_DIAGONALES',
        skillLabel: 'Combiner milieu et égalité des diagonales dans un rectangle',
        prompt: `<span class="math-inline">${A}${B}${C}${D}</span> est un <strong>rectangle</strong> dont les diagonales se coupent en <strong>O</strong>.<br>Sachant que <span class="math-inline">O${A} = ${halfStr} cm</span>, calcule la longueur complète de l’autre diagonale <span class="math-inline">${B}${D}</span> (en cm) :`,
        svgHtml: svg,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: 'cm',
        answer: String(full),
        displayAnswer: `${full} cm`,
        hints: [
          `1) Le point O est le milieu de [${A}${C}], donc <span class="math-inline">${A}${C} = 2 × ${halfStr}</span>.`,
          `2) Dans un rectangle, les deux diagonales ont la <strong>même longueur</strong> (<span class="math-inline">${B}${D} = ${A}${C}</span>).`
        ],
        explanation: `O est le milieu de [${A}${C}], donc <span class="math-inline">${A}${C} = 2 × ${halfStr} = ${full} cm</span>. Comme les diagonales d’un rectangle sont égales, <span class="math-inline">${B}${D} = <strong>${full} cm</strong></span>.`
      };
    },

    deductionTroisAnglesDroits() {
      const [A, B, C, D] = GeoLabels.quad();
      const svg = window.ISLANDS_DATA[8]._buildQuadSvg({
        pts: [
          { x: 115, y: 55,  label: A, dx: -14, dy: -6 },
          { x: 325, y: 55,  label: B, dx: 14,  dy: -6 },
          { x: 325, y: 180, label: C, dx: 14,  dy: 16 },
          { x: 115, y: 180, label: D, dx: -14, dy: 16 }
        ],
        rightCorners: [0, 1, 2] // 3 angles droits codés sur 4 !
      });
      const ans = `Un rectangle (et l’angle en ${D} mesure 90°)`;

      return {
        id: `I8_P2_3ANG_${A}${B}${C}${D}`,
        skillId: 'I8_RECONNAITRE_CODAGE',
        skillLabel: 'Appliquer la propriété caractéristique des 3 angles droits',
        prompt: `Le quadrilatère <span class="math-inline">${A}${B}${C}${D}</span> possède <strong>3 angles droits codés</strong> (en ${A}, ${B} et ${C}).<br>Quelle est sa nature certaine et quelle est la mesure de son 4<sup>e</sup> angle en ${D} ?`,
        svgHtml: svg,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          ans,
          `Un carré (et l’angle en ${D} mesure 90°)`,
          `Un losange (et l’angle en ${D} mesure 90°)`,
          `Un quadrilatère quelconque (on ne peut pas connaître l’angle en ${D})`
        ]),
        answer: ans,
        displayAnswer: 'Un rectangle (angle en ' + D + ' = 90°)',
        hints: [
          'La somme des 4 angles d’un quadrilatère vaut toujours 360°.',
          'Si trois angles mesurent 90° (3 × 90° = 270°), le quatrième vaut obligatoirement 360° − 270° = 90° : c’est donc un <strong>rectangle</strong> !'
        ],
        explanation: `Un quadrilatère ayant <strong>3 angles droits</strong> possède automatiquement un 4<sup>e</sup> angle droit (90°) : c’est donc un <strong>rectangle</strong>.`
      };
    },

    perimetreInverseCarreRectangle() {
      const isSquare = MathFmt.randInt(0, 1) === 0;
      if (isSquare) {
        const c = MathFmt.randInt(6, 14);
        const perim = c * 4;
        return {
          id: `I8_P2_PINV_CAR_${perim}`,
          skillId: 'I8_PROPRIETES_QUAD',
          skillLabel: 'Retrouver le côté d’un carré à partir de son périmètre',
          prompt: `Un <strong>carré</strong> a un périmètre égal à <span class="math-inline">${perim} cm</span>.<br>Quelle est la longueur de chacun de ses côtés (en cm) ?`,
          inputType: 'number',
          keypad: 'number',
          unitSuffix: 'cm',
          answer: String(c),
          displayAnswer: `${c} cm`,
          hints: [
            'Un carré possède 4 côtés de même longueur.',
            `Divise le périmètre par 4 : <span class="math-inline">${perim} ÷ 4 = <strong>${c} cm</strong></span>.`
          ],
          explanation: `<span class="math-inline">c = ${perim} ÷ 4 = <strong>${c} cm</strong></span>.`
        };
      } else {
        const L = MathFmt.randInt(9, 15);
        const l = MathFmt.randInt(4, L - 3);
        const perim = 2 * (L + l);
        return {
          id: `I8_P2_PINV_REC_${L}_${l}`,
          skillId: 'I8_PROPRIETES_QUAD',
          skillLabel: 'Retrouver la largeur d’un rectangle à partir de son périmètre',
          prompt: `Un <strong>rectangle</strong> a un périmètre égal à <span class="math-inline">${perim} cm</span> et une longueur égale à <span class="math-inline">${L} cm</span>.<br>Quelle est sa <strong>largeur</strong> (en cm) ?`,
          inputType: 'number',
          keypad: 'number',
          unitSuffix: 'cm',
          answer: String(l),
          displayAnswer: `${l} cm`,
          hints: [
            `Le périmètre contient deux longueurs (${L} cm) et deux largeurs. Commence par calculer le demi-périmètre (<span class="math-inline">${perim} ÷ 2 = ${L + l} cm</span>).`,
            `Soustrais la longueur au demi-périmètre : <span class="math-inline">${L + l} − ${L} = <strong>${l} cm</strong></span>.`
          ],
          explanation: `Demi-périmètre : <span class="math-inline">${perim} ÷ 2 = ${L + l} cm</span>. Largeur : <span class="math-inline">${L + l} − ${L} = <strong>${l} cm</strong></span>.`,
          diagnose(raw) {
            if (Number(raw) === perim - L) {
              return `Tu n'as soustrait qu'une seule longueur au périmètre complet ! Divise d'abord le périmètre par 2 (${perim} ÷ 2 = ${L + l}) avant de soustraire ${L}.`;
            }
            return null;
          }
        };
      }
    },

    comparaisonDiagonalesPiege() {
      const askLosange = MathFmt.randInt(0, 1) === 0;
      if (askLosange) {
        const ans = 'Le losange (et le carré)';
        return {
          id: 'I8_P2_DIAG_LOS_PROP',
          skillId: 'I8_DIAGONALES',
          skillLabel: 'Distinguer les propriétés des diagonales du losange et du rectangle',
          prompt: `Quel quadrilatère possède toujours des diagonales <strong>perpendiculaires</strong>, mais pas nécessairement de même longueur ?`,
          inputType: 'choice',
          choices: MathFmt.shuffle([
            ans,
            'Le rectangle',
            'Un quadrilatère quelconque',
            'Aucun quadrilatère'
          ]),
          answer: ans,
          displayAnswer: ans,
          hints: [
            'Dans un rectangle allongé, les diagonales se croisent en formant un angle aigu et un angle obtus (elles ne sont pas perpendiculaires).',
            'C’est dans le <strong>losange</strong> que les diagonales se coupent toujours à angle droit (perpendiculaires) !'
          ],
          explanation: `Les diagonales du <strong>losange</strong> (et donc aussi du carré) sont toujours <strong>perpendiculaires</strong>.`
        };
      } else {
        const ans = 'Le rectangle (et le carré)';
        return {
          id: 'I8_P2_DIAG_REC_PROP',
          skillId: 'I8_DIAGONALES',
          skillLabel: 'Distinguer les propriétés des diagonales du rectangle et du losange',
          prompt: `Quel quadrilatère possède toujours des diagonales <strong>de même longueur</strong>, mais pas nécessairement perpendiculaires ?`,
          inputType: 'choice',
          choices: MathFmt.shuffle([
            ans,
            'Le losange',
            'Un trapèze',
            'Un triangle isocèle'
          ]),
          answer: ans,
          displayAnswer: ans,
          hints: [
            'Dans un losange allongé, il y a une grande diagonale et une petite diagonale (elles ne sont pas de même longueur).',
            'C’est dans le <strong>rectangle</strong> que les deux diagonales ont toujours exactement la même longueur !'
          ],
          explanation: `Les diagonales du <strong>rectangle</strong> (et donc aussi du carré) ont toujours la <strong>même longueur</strong>.`
        };
      }
    },

    figureAccoleePerimetre() {
      const c = MathFmt.randInt(4, 9);
      const ans = c * 6; // Carré (3 côtés extérieurs) + Losange (3 côtés extérieurs) = 6 côtés !
      const trap = c * 8;

      const svg = `
        <svg viewBox="0 0 420 200" width="100%" style="max-width:420px;" xmlns="http://www.w3.org/2000/svg">
          <!-- Carré ABCD -->
          <polygon points="90,45 200,45 200,155 90,155" fill="rgba(14,116,144,0.1)" stroke="#132A3E" stroke-width="2.5"/>
          <!-- Losange BEFC accolé sur [BC] -->
          <polygon points="200,45 305,25 305,135 200,155" fill="rgba(217,119,6,0.12)" stroke="#132A3E" stroke-width="2.5"/>
          <!-- Côté commun en pointillés -->
          <line x1="200" y1="45" x2="200" y2="155" stroke="#DC2626" stroke-width="2.5" stroke-dasharray="5,4"/>
          <text x="145" y="36" text-anchor="middle" font-family="Lexend, sans-serif" font-size="13" font-weight="800" fill="#132A3E">${c} cm</text>
          <text x="80" y="42" font-family="Lexend, sans-serif" font-size="14" font-weight="800">A</text>
          <text x="196" y="38" font-family="Lexend, sans-serif" font-size="14" font-weight="800">B</text>
          <text x="312" y="26" font-family="Lexend, sans-serif" font-size="14" font-weight="800">E</text>
          <text x="312" y="142" font-family="Lexend, sans-serif" font-size="14" font-weight="800">F</text>
          <text x="196" y="174" font-family="Lexend, sans-serif" font-size="14" font-weight="800">C</text>
          <text x="80" y="174" font-family="Lexend, sans-serif" font-size="14" font-weight="800">D</text>
        </svg>
      `;

      return {
        id: `I8_P2_ACC_${c}`,
        skillId: 'I8_PROPRIETES_QUAD',
        skillLabel: 'Calculer le périmètre d’une figure composée de quadrilatères accolés',
        prompt: `La figure ci-dessous est formée d’un <strong>carré</strong> <span class="math-inline">ABCD</span> et d’un <strong>losange</strong> <span class="math-inline">BEFC</span> accolés le long du côté commun <span class="math-inline">[BC]</span> de longueur <span class="math-inline">${c} cm</span>.<br>Calcule le <strong>périmètre du contour extérieur</strong> <span class="math-inline">ABEFCD</span> (en cm) :`,
        svgHtml: svg,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: 'cm',
        answer: String(ans),
        displayAnswer: `${ans} cm`,
        hints: [
          'Le périmètre d’une figure est uniquement la longueur de son <strong>contour extérieur</strong> : le segment intérieur rouge [BC] n’en fait pas partie !',
          `Compte le nombre de segments extérieurs de longueur ${c} cm : 3 pour le carré + 3 pour le losange = <strong>6 côtés</strong>.`
        ],
        explanation: `Tous les côtés du carré et du losange mesurent <span class="math-inline">${c} cm</span>, et le contour extérieur comporte <strong>6 segments</strong> (le côté commun [BC] est à l'intérieur) : <span class="math-inline">6 × ${c} = <strong>${ans} cm</strong></span>.`,
        diagnose(raw) {
          if (Number(raw) === trap) {
            return `Tu as additionné les deux périmètres complets (8 × ${c} = ${trap} cm), ce qui compte deux fois le segment intérieur [BC] ! Le contour extérieur n'a que 6 segments.`;
          }
          return null;
        }
      };
    }
  },

  generateStage1() {
    const g = this.generators;
    return [
      g.nommerQuadrilatereDirect.bind(g),
      g.vocabulaireQuadrilatereDirect.bind(g),
      g.definitionQuadrilatereDirect.bind(g),
      g.proprieteCotesDirect.bind(g),
      g.proprieteDiagonalesDirect.bind(g),
      g.reconnaitreCodageDirect.bind(g)
    ];
  },

  generateStage2() {
    const g = this.generators;
    return [
      g.inclusionCarreRectangleLosange.bind(g),
      g.losangeDiagonalesCroquis.bind(g),
      g.rectangleDiagonalesMilieu.bind(g),
      g.deductionTroisAnglesDroits.bind(g),
      g.perimetreInverseCarreRectangle.bind(g),
      g.comparaisonDiagonalesPiege.bind(g),
      g.figureAccoleePerimetre.bind(g),
      g.losangeDiagonalesCroquis.bind(g)
    ];
  },

  generateSpiralPool(count) {
    const g = this.generators;
    const fns = [
      g.nommerQuadrilatereDirect, g.vocabulaireQuadrilatereDirect, g.proprieteCotesDirect,
      g.reconnaitreCodageDirect, g.inclusionCarreRectangleLosange,
      g.rectangleDiagonalesMilieu, g.figureAccoleePerimetre
    ];
    return App.buildStratifiedDeck(fns.map(fn => fn.bind(g)), count);
  },

  // ==========================================================================
  // PONTON 4 — LE VOYAGE : L'ARCHITECTURE DU FORT DE L'AMIRAUTÉ
  // (Plan coté unique + Choisir / Écrire / Réaliser le calcul)
  // ==========================================================================
  generateStage4() {
    // Triplets pythagoriciens exacts (L, l, diagRect) pour la cour rectangulaire ABCD
    const [L, l, diagRect] = MathFmt.pick([
      [24, 18, 30],
      [32, 24, 40],
      [40, 30, 50]
    ]);
    const halfDiagRect = diagRect / 2;
    const fenceTotal = 2 * L + 4 * l;

    // Bastion losange BEFC accolé sur [BC] (côté l)
    const dLos1 = MathFmt.pick([26, 28, 30, 32]);
    const dLos2 = MathFmt.pick([16, 18, 20, 22]);
    const cableTotal = dLos1 / 2 + dLos2 / 2 + 2.5;
    const cableTotalStr = MathFmt.formatDec(cableTotal);

    // Données parasites du plan d'architecture
    const wallThick = MathFmt.pick([3, 4, 5]);
    let cannonCount = MathFmt.randInt(16, 28);
    if (cannonCount === l) cannonCount = l + 3;

    const fortSvg = `
      <svg viewBox="0 0 520 235" width="100%" style="max-width:520px;" xmlns="http://www.w3.org/2000/svg">
        <!-- Cour rectangulaire ABCD -->
        <polygon points="75,55 265,55 265,185 75,185" fill="rgba(14, 116, 144, 0.1)" stroke="#132A3E" stroke-width="2.6"/>
        <!-- Diagonales du rectangle -->
        <line x1="75" y1="55" x2="265" y2="185" stroke="#0284C7" stroke-width="1.8" stroke-dasharray="5,4"/>
        <line x1="265" y1="55" x2="75" y2="185" stroke="#0284C7" stroke-width="1.8" stroke-dasharray="5,4"/>
        <!-- Bastion losange BEFC accolé sur [BC] -->
        <polygon points="265,55 395,25 395,155 265,185" fill="rgba(217, 119, 6, 0.12)" stroke="#132A3E" stroke-width="2.6"/>
        <!-- Diagonales du losange -->
        <line x1="265" y1="55" x2="395" y2="155" stroke="#D97706" stroke-width="1.8" stroke-dasharray="5,4"/>
        <line x1="395" y1="25" x2="265" y2="185" stroke="#D97706" stroke-width="1.8" stroke-dasharray="5,4"/>
        <!-- Mur intérieur [BC] en pointillés rouges -->
        <line x1="265" y1="55" x2="265" y2="185" stroke="#DC2626" stroke-width="2.4" stroke-dasharray="4,4"/>
        <!-- Angles droits en A et D -->
        <rect x="75" y="55" width="13" height="13" fill="rgba(22,163,74,0.22)" stroke="#16A34A" stroke-width="1.8"/>
        <rect x="75" y="172" width="13" height="13" fill="rgba(22,163,74,0.22)" stroke="#16A34A" stroke-width="1.8"/>
        <!-- Traits d'égalité sur les côtés du losange -->
        <line x1="326" y1="35" x2="332" y2="45" stroke="#DC2626" stroke-width="2.2"/>
        <line x1="390" y1="90" x2="400" y2="90" stroke="#DC2626" stroke-width="2.2"/>
        <line x1="326" y1="165" x2="332" y2="175" stroke="#DC2626" stroke-width="2.2"/>
        <line x1="40" y1="120" x2="50" y2="120" stroke="#DC2626" stroke-width="2.2"/>
        <!-- Labels -->
        <text x="170" y="44" text-anchor="middle" font-family="Lexend, sans-serif" font-size="13" font-weight="800" fill="#132A3E">L = ${L} m</text>
        <text x="36" y="124" text-anchor="middle" font-family="Lexend, sans-serif" font-size="13" font-weight="800" fill="#132A3E">l = ${l} m</text>
        <text x="64" y="48" font-family="Lexend, sans-serif" font-size="14" font-weight="800">A</text>
        <text x="262" y="46" font-family="Lexend, sans-serif" font-size="14" font-weight="800">B</text>
        <text x="403" y="28" font-family="Lexend, sans-serif" font-size="14" font-weight="800">E</text>
        <text x="403" y="162" font-family="Lexend, sans-serif" font-size="14" font-weight="800">F</text>
        <text x="262" y="204" font-family="Lexend, sans-serif" font-size="14" font-weight="800">C</text>
        <text x="64" y="204" font-family="Lexend, sans-serif" font-size="14" font-weight="800">D</text>
        <text x="170" y="112" text-anchor="middle" font-family="Lexend, sans-serif" font-size="13" font-weight="800" fill="#0E7490">O</text>
        <text x="330" y="96" text-anchor="middle" font-family="Lexend, sans-serif" font-size="13" font-weight="800" fill="#B45309">I</text>
      </svg>
    `;

    const planCard = `
      <div style="background:#FFFBEB; border:1.5px solid #D97706; border-radius:10px; padding:10px 12px; margin:8px 0; font-size:0.9rem; color:#132A3E;">
        <strong>🏰 Plan de l'ingénieur — Fort de l'Amirauté (Remparts : ${wallThick} m d'épaisseur · ${cannonCount} canons) :</strong><br>
        • <strong>Cour centrale ABCD (rectangle) :</strong> longueur <span class="math-inline">AB = ${L} m</span>, largeur <span class="math-inline">AD = ${l} m</span>, allée diagonale <span class="math-inline">AC = ${diagRect} m</span> (centre <strong>O</strong>).<br>
        • <strong>Bastion Est BEFC (losange) :</strong> accolé le long du mur intérieur <span class="math-inline">[BC]</span> ; ses diagonales se coupent en <strong>I</strong> et mesurent <span class="math-inline">BF = ${dLos1} m</span> et <span class="math-inline">EC = ${dLos2} m</span>.
      </div>
    `;

    const rightChoiceP2 = `2 × ${L} + 4 × ${l}`;

    return [
      // PALIER 1 : Propriétés des diagonales du rectangle
      {
        id: `I8_VOY_1_${diagRect}`,
        skillId: 'I8_DIAGONALES',
        skillLabel: 'Palier 1/5 — Déterminer la distance OB au centre de la cour rectangulaire',
        storyContext: '🏰 <strong>Le Voyage — Fort de l’Amirauté (Palier 1/5) :</strong> Analyse le plan de l’ingénieur et sélectionne uniquement les cotes utiles.',
        prompt: `${planCard}Quelle est la distance <strong>OB</strong> (en m) séparant le centre <strong>O</strong> du rectangle <span class="math-inline">ABCD</span> et le sommet <strong>B</strong> ?`,
        svgHtml: fortSvg,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: 'm',
        answer: String(halfDiagRect),
        displayAnswer: `${halfDiagRect} m`,
        hints: [
          `Ignore l'épaisseur des remparts (${wallThick} m) et le nombre de canons (${cannonCount}). Dans un rectangle, les deux diagonales ont la <strong>même longueur</strong> (<span class="math-inline">BD = AC = ${diagRect} m</span>).`,
          `Comme les diagonales se coupent en leur <strong>milieu</strong> O, on a <span class="math-inline">OB = ${diagRect} ÷ 2 = <strong>${halfDiagRect} m</strong></span>.`
        ],
        explanation: `Dans le rectangle <span class="math-inline">ABCD</span>, <span class="math-inline">BD = AC = ${diagRect} m</span> et O est le milieu de [BD] : <span class="math-inline">OB = ${diagRect} ÷ 2 = <strong>${halfDiagRect} m</strong></span>.`
      },

      // PALIER 2 : Modalité A — CHOISIR LE BON CALCUL (Contour extérieur sans le mur commun)
      {
        id: `I8_VOY_2_${L}_${l}_CHOIX`,
        skillId: 'I8_PROPRIETES_QUAD',
        skillLabel: 'Palier 2/5 — Choisir le bon calcul de la clôture extérieure',
        storyContext: '🧱 <strong>Fort de l’Amirauté (Palier 2/5) :</strong> On pose un chemin de ronde uniquement sur le <strong>contour extérieur</strong> <span class="math-inline">ABEFCD</span> (le mur rouge <span class="math-inline">[BC]</span> est à l’intérieur).',
        prompt: `${planCard}Parmi ces quatre expressions, <strong>choisis le bon calcul</strong> qui donne la longueur totale (en m) de ce contour extérieur :`,
        svgHtml: fortSvg,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          rightChoiceP2,
          `2 × (${L} + ${l}) + 4 × ${l}`,
          `2 × ${L} + 2 × ${l}`,
          `2 × ${L} + 4 × ${cannonCount}`
        ]),
        answer: rightChoiceP2,
        displayAnswer: rightChoiceP2,
        hints: [
          `Compte chaque segment extérieur : le rectangle apporte <strong>2 longueurs</strong> (${L} m) et <strong>1 largeur</strong> AD (${l} m) ; le losange BEFC a ses 4 côtés égaux à ${l} m et apporte ses <strong>3 côtés extérieurs</strong> BE, EF, FC.`,
          `Au total, il y a 2 segments de ${L} m et <span class="math-inline">1 + 3 = <strong>4 segments</strong></span> de ${l} m : <span class="math-inline">2 × ${L} + 4 × ${l}</span>.`
        ],
        explanation: `Le rectangle apporte <span class="math-inline">2 × ${L} + ${l}</span> et le losange apporte <span class="math-inline">3 × ${l}</span> (le mur commun [BC] n'est pas compté) : <span class="math-inline"><strong>${rightChoiceP2}</strong></span>.`
      },

      // PALIER 3 : Modalité C — RÉALISER LE CALCUL AFFICHÉ
      {
        id: `I8_VOY_3_${fenceTotal}_CALC`,
        skillId: 'I8_PROPRIETES_QUAD',
        skillLabel: 'Palier 3/5 — Réaliser le calcul affiché',
        storyContext: '📏 <strong>Fort de l’Amirauté (Palier 3/5) :</strong> L’expression validée à l’étape précédente s’affiche ci-dessous.',
        prompt: `Réalise le calcul affiché sur ton ardoise pour trouver la longueur du chemin de ronde extérieur (en m) :<br><span class="math-inline">${rightChoiceP2} = ?</span>`,
        svgHtml: fortSvg,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: 'm',
        answer: String(fenceTotal),
        displayAnswer: `${fenceTotal} m`,
        hints: [
          `Calcule d'abord <span class="math-inline">2 × ${L} = ${2 * L}</span> et <span class="math-inline">4 × ${l} = ${4 * l}</span>.`,
          `<span class="math-inline">${2 * L} + ${4 * l} = <strong>${fenceTotal} m</strong></span>.`
        ],
        explanation: `<span class="math-inline">2 × ${L} + 4 × ${l} = ${2 * L} + ${4 * l} = <strong>${fenceTotal} m</strong></span>.`
      },

      // PALIER 4 : Modalité B — ÉCRIRE LE CALCUL À FAIRE (Demi-diagonales du losange)
      {
        id: `I8_VOY_4_${dLos1}_${dLos2}`,
        skillId: 'I8_DIAGONALES',
        skillLabel: 'Palier 4/5 — Écrire le calcul du câble diagonal dans le bastion losange',
        storyContext: `🪢 <strong>Fort de l’Amirauté (Palier 4/5) :</strong> Dans le bastion en losange <span class="math-inline">BEFC</span>, les diagonales <span class="math-inline">[BF]</span> (<span class="math-inline">${dLos1} m</span>) et <span class="math-inline">[EC]</span> (<span class="math-inline">${dLos2} m</span>) se coupent en leur milieu <strong>I</strong>. On tend un câble de <strong>B</strong> jusqu'au centre <strong>I</strong>, puis de <strong>I</strong> jusqu'à <strong>C</strong>, en ajoutant <strong>2,5 m</strong> pour les fixations.`,
        prompt: `<strong>Écris le calcul à faire</strong> (avec les signes opératoires, sans le calculer) pour obtenir la longueur totale du câble <span class="math-inline">BI + IC + 2,5</span> (en m) :`,
        svgHtml: fortSvg,
        inputType: 'expression',
        keypad: 'expression',
        mustContain: [String(dLos1), String(dLos2), '2,5'],
        answer: `${dLos1} ÷ 2 + ${dLos2} ÷ 2 + 2,5`,
        displayAnswer: `${dLos1} ÷ 2 + ${dLos2} ÷ 2 + 2,5`,
        hints: [
          `Comme I est le milieu des deux diagonales du losange, <span class="math-inline">BI = BF ÷ 2 = ${dLos1} ÷ 2</span> et <span class="math-inline">IC = EC ÷ 2 = ${dLos2} ÷ 2</span>.`,
          `Utilise les touches <strong>÷</strong> et <strong>+</strong> du pavé : écris <span class="math-inline">${dLos1} ÷ 2 + ${dLos2} ÷ 2 + 2,5</span>.`
        ],
        explanation: `Comme les diagonales du losange se coupent en leur milieu I, <span class="math-inline">BI = ${dLos1} ÷ 2</span> et <span class="math-inline">IC = ${dLos2} ÷ 2</span> : le calcul s'écrit <span class="math-inline"><strong>${dLos1} ÷ 2 + ${dLos2} ÷ 2 + 2,5</strong></span>.`
      },

      // PALIER 5 : Modalité C — RÉALISER LE CALCUL AFFICHÉ
      {
        id: `I8_VOY_5_${cableTotalStr}`,
        skillId: 'I8_DIAGONALES',
        skillLabel: 'Palier 5/5 — Réaliser le calcul final du câble',
        storyContext: '🏆 <strong>Fort de l’Amirauté (Palier 5/5) :</strong> Effectue maintenant le calcul du câble affiché à l’écran.',
        prompt: `Réalise le calcul affiché en respectant les priorités opératoires (en m) :<br><span class="math-inline">${dLos1} ÷ 2 + ${dLos2} ÷ 2 + 2,5 = ?</span>`,
        svgHtml: fortSvg,
        inputType: 'number',
        keypad: 'decimal',
        unitSuffix: 'm',
        answer: cableTotalStr,
        displayAnswer: `${cableTotalStr} m`,
        hints: [
          `Calcule d'abord les deux divisions prioritaires : <span class="math-inline">${dLos1} ÷ 2 = ${dLos1 / 2}</span> et <span class="math-inline">${dLos2} ÷ 2 = ${dLos2 / 2}</span>.`,
          `Additionne ensuite : <span class="math-inline">${dLos1 / 2} + ${dLos2 / 2} + 2,5 = <strong>${cableTotalStr} m</strong></span>.`
        ],
        explanation: `<span class="math-inline">${dLos1 / 2} + ${dLos2 / 2} + 2,5 = <strong>${cableTotalStr} m</strong></span> de câble sont nécessaires.`
      }
    ];
  },

  // ==========================================================================
  // ÉPREUVE 5 (BONUS) — L'ÉNIGME DU PIRATE EN 2 ACTES (Bancs de Sable -> Cadenas)
  // ==========================================================================
  generateStage5() {
    const L = MathFmt.randInt(18, 25);
    const l = MathFmt.randInt(11, 16);
    const perim = 2 * (L + l); // 2 chiffres (58 à 82)
    const diag = MathFmt.pick([22, 24, 26, 28, 30]);
    const halfDiag = diag / 2; // 2 chiffres (11 à 15)
    const code = `${perim}${halfDiag}`;

    // Rectangle incliné exact : A(160, 145), B(340, 65), C(400, 200) -> AB=(180,-80), BC=(60,135), AB·BC = 0 !
    // Le 4e sommet D = A + BC est exactement en (220, 280) !
    const buoys = [
      { id: 'B1',  label: 'B1',  x: 160, y: 280, diag: 'Piège visuel ! Cette bouée est à la verticale sous A, mais comme [AB] est incliné, l’angle en A n’est pas un angle droit !' },
      { id: 'B2',  label: 'B2',  x: 260, y: 262, diag: 'Cette bouée est trop proche de C : le côté [DC] serait plus court que [AB] (trapèze rectangle, pas rectangle).' },
      { id: 'B3',  label: 'B3',  x: 280, y: 173, diag: 'Cette bouée est le centre O (intersection des diagonales), pas le 4e sommet du rectangle !' },
      { id: 'B4',  label: 'B4',  x: 250, y: 105, diag: 'Cette bouée est le milieu du côté [AB] !' },
      { id: 'B5',  label: 'B5',  x: 370, y: 133, diag: 'Cette bouée est le milieu du côté [BC] !' },
      { id: 'B6',  label: 'B6',  x: 220, y: 280, diag: null }, // BONNE RÉPONSE : D(220, 280) -> rectangle ABCD exact
      { id: 'B7',  label: 'B7',  x: 202, y: 238, diag: 'Cette bouée est bien sur la perpendiculaire à [AB] passant par A, mais elle est trop proche de A (AD < BC) !' },
      { id: 'B8',  label: 'B8',  x: 155, y: 232, diag: 'Cette bouée est trop à l’Ouest et trop au Nord : ni l’angle en A ni la longueur AD ne conviennent.' },
      { id: 'B9',  label: 'B9',  x: 105, y: 195, diag: 'Cette bouée est trop à l’Ouest : l’angle en A serait obtus et non droit.' },
      { id: 'B10', label: 'B10', x: 460, y: 120, diag: 'Cette bouée est à l’Est du côté [BC] : le quadrilatère serait croisé !' },
      { id: 'B11', label: 'B11', x: 330, y: 290, diag: 'Cette bouée est trop au Sud-Est : l’angle en C ne serait pas droit.' },
      { id: 'B12', label: 'B12', x: 490, y: 240, diag: 'Cette bouée est bien trop à l’Est de C.' }
    ];

    const mapSvg = SVGTools.treasureMap({
      theme: 4,
      width: 600,
      height: 340,
      segments: [
        { x1: 160, y1: 145, x2: 340, y2: 65,  color: '#0E7490' },
        { x1: 340, y1: 65,  x2: 400, y2: 200, color: '#0E7490' }
      ],
      landmarks: [
        { x: 160, y: 145, label: 'A', color: '#0E7490' },
        { x: 340, y: 65,  label: 'B', color: '#0E7490' },
        { x: 400, y: 200, label: 'C', color: '#0E7490' }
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
      // ACTE I : Localiser le 4e sommet D du rectangle ABCD (3 coups de pelle)
      {
        id: `I8_PIR_ACT1_${code}`,
        skillId: 'I8_RECONNAITRE_CODAGE',
        skillLabel: 'Énigme du Pirate · Acte I : Placer le 4e sommet d’un rectangle incliné',
        storyContext: '🏴‍☠️ <strong>Les Quatre Balises de l’Amirauté — Acte I : La Carte (3 coups de pelle) :</strong> Attention, la figure est inclinée ! Ouvre <strong>🔍 Agrandir &amp; Tracer</strong> pour utiliser l’équerre (ou le compas) sur la carte !',
        prompt: `Les trois balises <strong>A, B, C</strong> forment déjà deux côtés consécutifs <span class="math-inline">[AB]</span> et <span class="math-inline">[BC]</span> d’un <strong>rectangle ABCD</strong>.<br>
          Clique sur l’unique bouée correspondant au <strong>4<sup>e</sup> sommet D</strong> de ce rectangle :`,
        svgHtml: mapSvg,
        inputType: 'interactive',
        answer: 'B6',
        displayAnswer: 'Bouée B6 (sommet D)',
        diagnoseTarget(clickedId) {
          return diagMap[clickedId] || null;
        },
        hint: 'Dans un rectangle ABCD, les côtés [AD] et [DC] sont perpendiculaires à [AB] et [BC], et on a AD = BC et DC = AB.',
        progressiveHints: [
          'Dans 🔍 Agrandir & Tracer, pose l’équerre sur [AB] en A pour tracer la perpendiculaire (attention : B1 est à la verticale mais ne fait pas 90° avec [AB] !), puis trace la perpendiculaire à [BC] en C — ou reporte les longueurs BC et AB au compas.',
          'Les deux perpendiculaires (en A et en C) se coupent exactement sur la <strong>bouée B6</strong>. Clique dessus !'
        ],
        explanation: `En traçant la perpendiculaire à [AB] passant par A et la perpendiculaire à [BC] passant par C (ou au compas avec <span class="math-inline">AD = BC</span> et <span class="math-inline">CD = AB</span>), le 4<sup>e</sup> sommet D du rectangle <span class="math-inline">ABCD</span> est la <strong>bouée B6</strong> !`
      },

      // ACTE II : Déverrouiller le cadenas à 4 chiffres (3 essais)
      {
        id: `I8_PIR_ACT2_${code}`,
        skillId: 'I8_DIAGONALES',
        skillLabel: 'Énigme du Pirate · Acte II : Déverrouiller le cadenas à 4 chiffres',
        storyContext: `💰 <strong>Les Quatre Balises de l’Amirauté — Acte II : Le Cadenas (3 essais) :</strong> Tu as remonté le coffre au sommet <strong>D (B6)</strong> du rectangle <span class="math-inline">ABCD</span> !`,
        prompt: `Sur le parchemin gravé du coffre, le rectangle <span class="math-inline">ABCD</span> a pour longueur <span class="math-inline">AB = ${L} m</span>, pour largeur <span class="math-inline">BC = ${l} m</span>, et sa diagonale <span class="math-inline">[AC]</span> mesure <span class="math-inline">${diag} m</span> (les diagonales se coupent en <strong>O</strong>).<br>
          Compose le <strong>code à 4 chiffres</strong> du cadenas en accolant :<br>
          <strong>1.</strong> Le <strong>périmètre</strong> du rectangle <span class="math-inline">ABCD</span> (en m) ;<br>
          <strong>2.</strong> Suivi de la distance <span class="math-inline">OB</span> (en m).`,
        inputType: 'number',
        keypad: 'number',
        answer: code,
        displayAnswer: `${code} (Périmètre = ${perim} m et OB = ${halfDiag} m)`,
        hint: `1) Périmètre du rectangle = 2 × (L + l). 2) Dans un rectangle, BD = AC et O est le milieu de [BD].`,
        progressiveHints: [
          `• Périmètre de ABCD : <span class="math-inline">2 × (${L} + ${l}) = 2 × ${L + l} = <strong>${perim} m</strong></span>.`,
          `• Diagonale <span class="math-inline">BD = AC = ${diag} m</span>, donc <span class="math-inline">OB = ${diag} ÷ 2 = <strong>${halfDiag} m</strong></span>. Accole <strong>${perim}</strong> et <strong>${halfDiag}</strong> !`
        ],
        explanation: `• Périmètre du rectangle : <span class="math-inline">2 × (${L} + ${l}) = <strong>${perim} m</strong></span>.<br>
          • Distance OB : les diagonales d’un rectangle ont la même longueur (<span class="math-inline">BD = AC = ${diag} m</span>) et se coupent en leur milieu O, donc <span class="math-inline">OB = ${diag} ÷ 2 = <strong>${halfDiag} m</strong></span>.<br>
          En accolant les deux nombres, le code secret du cadenas est <strong>${code}</strong> !`
      }
    ];
  }
};
