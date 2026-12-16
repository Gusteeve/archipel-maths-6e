/**
 * ============================================================================
 * ÎLE 10 — LES TRIANGLES ET LE CERCLE CIRCONSCRIT
 * Programme 6ème (Cycle 3, 2025-2026) — Cours Yvan Monka (Maths & Tiques) &
 * Cahier Sésamath 6e. Standard V3 : Pioche stratifiée, Fiche Méthode,
 * Coups de pouce progressifs (2 niveaux), Ponton 4 (Choisir / Écrire / Réaliser)
 * et Énigme du Pirate en 2 actes (Crique des Falaises -> Cadenas 4 chiffres).
 * ============================================================================
 */
window.ISLANDS_DATA[10] = {
  voyageTitle: "La Triangulation du Phare et le Cercle Circonscrit",
  pirateTitle: "Le Triangle des Récifs : Acte I, localise le centre O du cercle circonscrit (3 coups de pelle) ; Acte II, compose le code à 4 chiffres (3 essais).",

  methodSheet: `
    <div style="line-height:1.7;">
      <h4 style="color:#0E7490; margin:0 0 8px;">1. Les triangles particuliers</h4>
      <ul style="margin:0 0 10px; padding-left:20px;">
        <li><strong>Triangle isocèle en A :</strong> <strong>2 côtés de même longueur</strong> (<span class="math-inline">AB = AC</span>). Le point A est le <em>sommet principal</em> et <span class="math-inline">[BC]</span> est la <em>base</em>. Ses <strong>deux angles à la base ont la même mesure</strong> (<span class="math-inline">∠B = ∠C</span>).</li>
        <li><strong>Triangle équilatéral :</strong> <strong>3 côtés de même longueur</strong>. Ses <strong>3 angles mesurent chacun 60°</strong>.</li>
        <li><strong>Triangle rectangle en A :</strong> possède un <strong>angle droit</strong> en A (<span class="math-inline">90°</span>). Le côté opposé <span class="math-inline">[BC]</span> (le plus long) s’appelle l’<strong>hypoténuse</strong>. Ses deux angles aigus ont une somme de <span class="math-inline">90°</span>.</li>
        <li><strong>Triangle rectangle isocèle :</strong> 1 angle droit (<span class="math-inline">90°</span>) et 2 côtés égaux → ses deux angles aigus mesurent <strong>45°</strong> chacun.</li>
      </ul>

      <h4 style="color:#0E7490; margin:14px 0 8px;">2. Somme des angles et inégalité triangulaire</h4>
      <p style="margin:0 0 10px;">• Dans <strong>tout triangle</strong>, la somme des mesures des trois angles est égale à <span class="math-inline"><strong>180°</strong></span>.<br>
      • <strong>Constructibilité :</strong> un triangle n’est constructible que si la longueur du <strong>plus grand côté</strong> est inférieure (ou égale) à la <strong>somme des deux autres côtés</strong>.</p>

      <h4 style="color:#0E7490; margin:14px 0 8px;">3. Cercle circonscrit à un triangle</h4>
      <p style="margin:0;">• Le <strong>cercle circonscrit</strong> à un triangle <span class="math-inline">ABC</span> est le cercle qui passe par ses <strong>3 sommets A, B et C</strong>.<br>
      • Son centre <strong>O</strong> est le point d’intersection des <strong>médiatrices</strong> des côtés du triangle (il suffit d’en tracer deux ; la troisième passe aussi par O).<br>
      • Conséquence : <strong>O est à égale distance des trois sommets</strong> : <span class="math-inline"><strong>OA = OB = OC</strong></span> (= rayon du cercle circonscrit).</p>
    </div>
  `,

  // Générateur interne de figure SVG de triangle codé (avec cercle circonscrit optionnel)
  _buildTriangleSvg(opts) {
    const w = opts.width || 440, h = opts.height || 245;
    const pts = opts.pts; // [{x, y, label, dx, dy}, ...] (3 sommets)
    let svg = `<svg viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${w}px;" xmlns="http://www.w3.org/2000/svg">`;

    // Cercle circonscrit optionnel
    if (opts.circumcircle) {
      const cc = opts.circumcircle;
      svg += `<circle cx="${cc.cx}" cy="${cc.cy}" r="${cc.r}" fill="rgba(14, 116, 144, 0.05)" stroke="#0E7490" stroke-width="2" stroke-dasharray="6,4"/>`;
      if (cc.showMediatrices) {
        // Médiatrices de [p0,p1] et [p1,p2] passant par (cx,cy)
        [[0, 1], [1, 2]].forEach(([i, j]) => {
          const mx = (pts[i].x + pts[j].x) / 2;
          const my = (pts[i].y + pts[j].y) / 2;
          const dx = cc.cx - mx, dy = cc.cy - my;
          const len = Math.hypot(dx, dy) || 1;
          const ux = dx / len, uy = dy / len;
          svg += `<line x1="${(mx - ux * 34).toFixed(1)}" y1="${(my - uy * 34).toFixed(1)}" x2="${(cc.cx + ux * 42).toFixed(1)}" y2="${(cc.cy + uy * 42).toFixed(1)}" stroke="#7C3AED" stroke-width="1.8" stroke-dasharray="5,4"/>`;
        });
      }
      if (cc.showRadii) {
        pts.forEach(p => {
          svg += `<line x1="${cc.cx}" y1="${cc.cy}" x2="${p.x}" y2="${p.y}" stroke="#D97706" stroke-width="1.8" stroke-dasharray="4,3"/>`;
        });
      }
      svg += `<circle cx="${cc.cx}" cy="${cc.cy}" r="4.5" fill="#0E7490" stroke="#FFFFFF" stroke-width="1.6"/>`;
      svg += `<text x="${cc.cx + (cc.dx ?? 12)}" y="${cc.cy + (cc.dy ?? -8)}" text-anchor="middle" font-family="Lexend, sans-serif" font-size="15" font-weight="800" fill="#0E7490">${cc.label || 'O'}</text>`;
    }

    // Polygone du triangle
    const polyStr = pts.map(p => `${p.x},${p.y}`).join(' ');
    svg += `<polygon points="${polyStr}" fill="${opts.fill || 'rgba(14, 116, 144, 0.09)'}" stroke="#132A3E" stroke-width="2.6" stroke-linejoin="round"/>`;

    // Angle droit éventuel sur un sommet
    if (opts.rightCorner !== undefined && opts.rightCorner !== null) {
      const idx = opts.rightCorner;
      const curr = pts[idx];
      const prev = pts[(idx + 2) % 3];
      const next = pts[(idx + 1) % 3];
      const size = 14;
      const u1x = (prev.x - curr.x) / Math.hypot(prev.x - curr.x, prev.y - curr.y);
      const u1y = (prev.y - curr.y) / Math.hypot(prev.x - curr.x, prev.y - curr.y);
      const u2x = (next.x - curr.x) / Math.hypot(next.x - curr.x, next.y - curr.y);
      const u2y = (next.y - curr.y) / Math.hypot(next.x - curr.x, next.y - curr.y);
      const p1x = curr.x + u1x * size, p1y = curr.y + u1y * size;
      const p2x = p1x + u2x * size, p2y = p1y + u2y * size;
      const p3x = curr.x + u2x * size, p3y = curr.y + u2y * size;
      svg += `<polygon points="${curr.x},${curr.y} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)} ${p3x.toFixed(1)},${p3y.toFixed(1)}" fill="rgba(22,163,74,0.22)" stroke="#16A34A" stroke-width="2"/>`;
    }

    // Codages et longueurs sur les 3 côtés : [0-1, 1-2, 2-0]
    for (let i = 0; i < 3; i++) {
      const a = pts[i], b = pts[(i + 1) % 3];
      const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      const ang = Math.atan2(b.y - a.y, b.x - a.x);
      const perp = ang + Math.PI / 2;

      const tk = opts.sideTicks ? opts.sideTicks[i] : 0;
      if (tk) {
        const offsets = tk === 1 ? [0] : [-4, 4];
        offsets.forEach(off => {
          const cx = mx + Math.cos(ang) * off, cy = my + Math.sin(ang) * off;
          svg += `<line x1="${(cx - Math.cos(perp) * 7).toFixed(1)}" y1="${(cy - Math.sin(perp) * 7).toFixed(1)}" x2="${(cx + Math.cos(perp) * 7).toFixed(1)}" y2="${(cy + Math.sin(perp) * 7).toFixed(1)}" stroke="#DC2626" stroke-width="2.4"/>`;
        });
      }

      const lbl = opts.sideLabels ? opts.sideLabels[i] : '';
      if (lbl) {
        const offDist = opts.sideLabelOffsets ? opts.sideLabelOffsets[i] : 18;
        const lx = mx - Math.cos(perp) * offDist;
        const ly = my - Math.sin(perp) * offDist + 4;
        svg += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" font-family="Lexend, sans-serif" font-size="14" font-weight="800" fill="#132A3E">${lbl}</text>`;
      }
    }

    // Labels d'angles à l'intérieur des sommets
    (opts.angleLabels || []).forEach(al => {
      const curr = pts[al.idx];
      const prev = pts[(al.idx + 2) % 3];
      const next = pts[(al.idx + 1) % 3];
      const u1x = (prev.x - curr.x) / Math.hypot(prev.x - curr.x, prev.y - curr.y);
      const u1y = (prev.y - curr.y) / Math.hypot(prev.x - curr.x, prev.y - curr.y);
      const u2x = (next.x - curr.x) / Math.hypot(next.x - curr.x, next.y - curr.y);
      const u2y = (next.y - curr.y) / Math.hypot(next.x - curr.x, next.y - curr.y);
      const bx = u1x + u2x, by = u1y + u2y;
      const blen = Math.hypot(bx, by) || 1;
      const dist = al.dist || 34;
      const tx = curr.x + (bx / blen) * dist;
      const ty = curr.y + (by / blen) * dist + 4;
      svg += `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" font-family="Lexend, sans-serif" font-size="13.5" font-weight="800" fill="${al.color || '#0284C7'}">${al.text}</text>`;
    });

    // Étiquettes des 3 sommets
    pts.forEach(p => {
      svg += `<circle cx="${p.x}" cy="${p.y}" r="3.2" fill="#132A3E"/>`;
      svg += `<text x="${p.x + (p.dx ?? 0)}" y="${p.y + (p.dy ?? -10)}" text-anchor="middle" font-family="Lexend, sans-serif" font-size="16" font-weight="800" fill="#132A3E">${p.label}</text>`;
    });

    svg += `</svg>`;
    return svg;
  },

  generators: {
    // ========================================================================
    // PONTON 1 — AUTOMATISMES DIRECTS (Minuteur souple 08:00, sans coup de pouce)
    // ========================================================================

    natureTriangleCodageDirect() {
      const [A, B, C] = GeoLabels.triplet();
      const mode = MathFmt.randInt(0, 3);
      let svg, ans, expl;

      if (mode === 0) {
        // Isocèle en A
        svg = window.ISLANDS_DATA[10]._buildTriangleSvg({
          pts: [
            { x: 220, y: 36,  label: A, dx: 0,   dy: -10 },
            { x: 115, y: 205, label: B, dx: -14, dy: 16 },
            { x: 325, y: 205, label: C, dx: 14,  dy: 16 }
          ],
          sideTicks: [2, 0, 2]
        });
        ans = `Triangle isocèle en ${A}`;
        expl = `Les codages indiquent <span class="math-inline">${A}${B} = ${A}${C}</span> (2 côtés égaux issus de ${A}) : c’est un <strong>triangle isocèle en ${A}</strong>.`;
      } else if (mode === 1) {
        // Équilatéral
        svg = window.ISLANDS_DATA[10]._buildTriangleSvg({
          pts: [
            { x: 220, y: 40,  label: A, dx: 0,   dy: -10 },
            { x: 122, y: 210, label: B, dx: -14, dy: 16 },
            { x: 318, y: 210, label: C, dx: 14,  dy: 16 }
          ],
          sideTicks: [1, 1, 1]
        });
        ans = 'Triangle équilatéral';
        expl = `Les trois côtés portent le même codage (<span class="math-inline">${A}${B} = ${B}${C} = ${A}${C}</span>) : c’est un <strong>triangle équilatéral</strong>.`;
      } else if (mode === 2) {
        // Rectangle en A
        svg = window.ISLANDS_DATA[10]._buildTriangleSvg({
          pts: [
            { x: 115, y: 205, label: A, dx: -14, dy: 16 },
            { x: 115, y: 55,  label: B, dx: -14, dy: -6 },
            { x: 340, y: 205, label: C, dx: 14,  dy: 16 }
          ],
          rightCorner: 0
        });
        ans = `Triangle rectangle en ${A}`;
        expl = `Il possède un angle droit codé au sommet ${A} : c’est un <strong>triangle rectangle en ${A}</strong>.`;
      } else {
        // Rectangle isocèle en A
        svg = window.ISLANDS_DATA[10]._buildTriangleSvg({
          pts: [
            { x: 135, y: 205, label: A, dx: -14, dy: 16 },
            { x: 135, y: 55,  label: B, dx: -14, dy: -6 },
            { x: 285, y: 205, label: C, dx: 14,  dy: 16 }
          ],
          rightCorner: 0,
          sideTicks: [1, 0, 1]
        });
        ans = `Triangle rectangle isocèle en ${A}`;
        expl = `Il possède un angle droit en ${A} <strong>et</strong> deux côtés égaux (<span class="math-inline">${A}${B} = ${A}${C}</span>) : c’est un <strong>triangle rectangle isocèle en ${A}</strong>.`;
      }

      const pool = [
        `Triangle isocèle en ${A}`,
        'Triangle équilatéral',
        `Triangle rectangle en ${A}`,
        `Triangle rectangle isocèle en ${A}`
      ];

      return {
        id: `I10_P1_NAT_${mode}_${A}${B}${C}`,
        skillId: 'I10_TRIANGLES_PARTICULIERS',
        skillLabel: 'Reconnaître la nature d’un triangle à partir de ses codages',
        prompt: `Observe les codages sur le triangle <span class="math-inline">${A}${B}${C}</span> ci-dessous. Quelle est sa <strong>nature précise</strong> ?`,
        svgHtml: svg,
        inputType: 'choice',
        choices: MathFmt.shuffle(pool),
        answer: ans,
        displayAnswer: ans,
        explanation: expl
      };
    },

    vocabulaireTriangleDirect() {
      const [A, B, C] = GeoLabels.triplet();
      const mode = MathFmt.randInt(0, 1);
      if (mode === 0) {
        // Hypoténuse d'un triangle rectangle en A
        return {
          id: `I10_P1_HYP_${A}${B}${C}`,
          skillId: 'I10_TRIANGLES_PARTICULIERS',
          skillLabel: 'Identifier l’hypoténuse d’un triangle rectangle',
          prompt: `Le triangle <span class="math-inline">${A}${B}${C}</span> est <strong>rectangle en ${A}</strong>.<br>Quel côté est son <strong>hypoténuse</strong> ?`,
          inputType: 'choice',
          choices: MathFmt.shuffle([`[${B}${C}]`, `[${A}${B}]`, `[${A}${C}]`, `Le sommet ${A}`]),
          answer: `[${B}${C}]`,
          displayAnswer: `[${B}${C}]`,
          explanation: `Dans un triangle rectangle en ${A}, l’<strong>hypoténuse</strong> est le côté opposé à l’angle droit ${A} : c’est <span class="math-inline"><strong>[${B}${C}]</strong></span> (le plus long côté).`
        };
      } else {
        // Base d'un triangle isocèle en A
        return {
          id: `I10_P1_BASE_${A}${B}${C}`,
          skillId: 'I10_TRIANGLES_PARTICULIERS',
          skillLabel: 'Identifier la base et le sommet principal d’un triangle isocèle',
          prompt: `Le triangle <span class="math-inline">${A}${B}${C}</span> est <strong>isocèle en ${A}</strong> (avec <span class="math-inline">${A}${B} = ${A}${C}</span>).<br>Comment s’appelle le côté <span class="math-inline">[${B}${C}]</span> ?`,
          inputType: 'choice',
          choices: MathFmt.shuffle(['La base', 'L’hypoténuse', 'La médiatrice', 'Le diamètre']),
          answer: 'La base',
          displayAnswer: 'La base',
          explanation: `Dans un triangle isocèle en ${A}, le point ${A} est le sommet principal et le côté opposé <span class="math-inline">[${B}${C}]</span> s’appelle <strong>la base</strong>.`
        };
      }
    },

    sommeAnglesDirect() {
      const [A, B, C] = GeoLabels.triplet();
      const a1 = MathFmt.randInt(32, 74);
      const a2 = MathFmt.randInt(36, 78);
      const a3 = 180 - a1 - a2;
      const svg = window.ISLANDS_DATA[10]._buildTriangleSvg({
        pts: [
          { x: 205, y: 42,  label: A, dx: 0,   dy: -10 },
          { x: 95,  y: 205, label: B, dx: -14, dy: 16 },
          { x: 350, y: 205, label: C, dx: 14,  dy: 16 }
        ],
        angleLabels: [
          { idx: 0, text: '?', color: '#DC2626', dist: 38 },
          { idx: 1, text: `${a1}°`, dist: 44 },
          { idx: 2, text: `${a2}°`, dist: 48 }
        ]
      });

      return {
        id: `I10_P1_SUM_${a1}_${a2}`,
        skillId: 'I10_SOMME_ANGLES',
        skillLabel: 'Calculer le 3e angle d’un triangle (somme = 180°)',
        prompt: `Dans le triangle <span class="math-inline">${A}${B}${C}</span>, on donne <span class="math-inline">∠${B} = ${a1}°</span> et <span class="math-inline">∠${C} = ${a2}°</span>.<br>Calcule la mesure de l’angle <span class="math-inline">∠${A}</span> (en degrés) :`,
        svgHtml: svg,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: '°',
        answer: String(a3),
        displayAnswer: `${a3}°`,
        explanation: `La somme des 3 angles d’un triangle vaut <strong>180°</strong> : <span class="math-inline">∠${A} = 180° − (${a1}° + ${a2}°) = 180° − ${a1 + a2}° = <strong>${a3}°</strong></span>.`
      };
    },

    angleTriangleRectangleDirect() {
      const [A, B, C] = GeoLabels.triplet();
      const bDeg = MathFmt.randInt(24, 66);
      const cDeg = 90 - bDeg;
      const svg = window.ISLANDS_DATA[10]._buildTriangleSvg({
        pts: [
          { x: 115, y: 205, label: A, dx: -14, dy: 16 },
          { x: 115, y: 52,  label: B, dx: -14, dy: -6 },
          { x: 345, y: 205, label: C, dx: 14,  dy: 16 }
        ],
        rightCorner: 0,
        angleLabels: [
          { idx: 1, text: `${bDeg}°`, dist: 44 },
          { idx: 2, text: '?', color: '#DC2626', dist: 48 }
        ]
      });

      return {
        id: `I10_P1_RECTA_${bDeg}`,
        skillId: 'I10_SOMME_ANGLES',
        skillLabel: 'Calculer un angle aigu dans un triangle rectangle',
        prompt: `Le triangle <span class="math-inline">${A}${B}${C}</span> est rectangle en <strong>${A}</strong> et <span class="math-inline">∠${B} = ${bDeg}°</span>.<br>Quelle est la mesure de l’angle <span class="math-inline">∠${C}</span> (en degrés) ?`,
        svgHtml: svg,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: '°',
        answer: String(cDeg),
        displayAnswer: `${cDeg}°`,
        explanation: `Dans un triangle rectangle, les deux angles aigus sont complémentaires (leur somme vaut <strong>90°</strong>) : <span class="math-inline">∠${C} = 90° − ${bDeg}° = <strong>${cDeg}°</strong></span>.`
      };
    },

    anglesEquilateralDirect() {
      const [A, B, C] = GeoLabels.triplet();
      const side = MathFmt.randInt(5, 14);
      const mode = MathFmt.randInt(0, 1);
      if (mode === 0) {
        return {
          id: `I10_P1_EQA_${A}${B}${C}`,
          skillId: 'I10_TRIANGLES_PARTICULIERS',
          skillLabel: 'Connaître la mesure des angles d’un triangle équilatéral',
          prompt: `Le triangle <span class="math-inline">${A}${B}${C}</span> est <strong>équilatéral</strong> de côté <span class="math-inline">${side} cm</span>.<br>Quelle est la mesure de chacun de ses trois angles (en degrés) ?`,
          inputType: 'number',
          keypad: 'number',
          unitSuffix: '°',
          answer: '60',
          displayAnswer: '60°',
          explanation: `Dans tout triangle équilatéral, quelle que soit la longueur des côtés, les 3 angles sont égaux et valent <span class="math-inline">180° ÷ 3 = <strong>60°</strong></span>.`
        };
      } else {
        const perim = side * 3;
        return {
          id: `I10_P1_EQP_${side}`,
          skillId: 'I10_TRIANGLES_PARTICULIERS',
          skillLabel: 'Calculer le périmètre d’un triangle équilatéral',
          prompt: `Le triangle <span class="math-inline">${A}${B}${C}</span> est <strong>équilatéral</strong> avec <span class="math-inline">${A}${B} = ${side} cm</span>.<br>Quel est son <strong>périmètre</strong> (en cm) ?`,
          inputType: 'number',
          keypad: 'number',
          unitSuffix: 'cm',
          answer: String(perim),
          displayAnswer: `${perim} cm`,
          explanation: `Les 3 côtés mesurent ${side} cm : <span class="math-inline">P = 3 × ${side} = <strong>${perim} cm</strong></span>.`
        };
      }
    },

    cercleCirconscritDefinitionDirect() {
      const [A, B, C] = GeoLabels.triplet();
      const r = MathFmt.randInt(4, 12);
      const svg = window.ISLANDS_DATA[10]._buildTriangleSvg({
        pts: [
          { x: 220, y: 44,  label: A, dx: 0,   dy: -10 },
          { x: 145, y: 174, label: B, dx: -16, dy: 12 },
          { x: 304, y: 164, label: C, dx: 16,  dy: 12 }
        ],
        circumcircle: { cx: 220, cy: 126, r: 82, showRadii: true, label: 'O', dx: 14, dy: -8 }
      });

      return {
        id: `I10_P1_CIRC_${r}`,
        skillId: 'I10_CERCLE_CIRCONSCRIT',
        skillLabel: 'Utiliser l’équidistance du centre du cercle circonscrit',
        prompt: `Le point <strong>O</strong> est le centre du <strong>cercle circonscrit</strong> au triangle <span class="math-inline">${A}${B}${C}</span>.<br>Sachant que <span class="math-inline">O${A} = ${r} cm</span>, quelle est la longueur <span class="math-inline">O${C}</span> (en cm) ?`,
        svgHtml: svg,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: 'cm',
        answer: String(r),
        displayAnswer: `${r} cm`,
        explanation: `Le cercle circonscrit passe par les trois sommets ${A}, ${B} et ${C} : les segments [O${A}], [O${B}] et [O${C}] sont tous des <strong>rayons</strong> de ce cercle, donc <span class="math-inline">O${C} = O${A} = <strong>${r} cm</strong></span>.`
      };
    },

    // ========================================================================
    // PONTON 2 — APPROFONDISSEMENT & PIÈGES (2 coups de pouce progressifs)
    // ========================================================================

    angleIsoceleSommetPrincipal() {
      const [A, B, C] = GeoLabels.triplet();
      const topDeg = MathFmt.pick([36, 40, 44, 50, 56, 64, 72, 80, 100, 110]);
      const baseDeg = (180 - topDeg) / 2;
      const svg = window.ISLANDS_DATA[10]._buildTriangleSvg({
        pts: [
          { x: 220, y: 38,  label: A, dx: 0,   dy: -10 },
          { x: 112, y: 205, label: B, dx: -14, dy: 16 },
          { x: 328, y: 205, label: C, dx: 14,  dy: 16 }
        ],
        sideTicks: [2, 0, 2],
        angleLabels: [
          { idx: 0, text: `${topDeg}°`, dist: 40 },
          { idx: 1, text: '?', color: '#DC2626', dist: 42 }
        ]
      });

      return {
        id: `I10_P2_ISOTOP_${topDeg}`,
        skillId: 'I10_SOMME_ANGLES',
        skillLabel: 'Calculer un angle à la base d’un triangle isocèle',
        prompt: `Le triangle <span class="math-inline">${A}${B}${C}</span> est <strong>isocèle en ${A}</strong> et son angle au sommet principal mesure <span class="math-inline">∠${A} = ${topDeg}°</span>.<br>Calcule la mesure de l’angle à la base <span class="math-inline">∠${B}</span> (en degrés) :`,
        svgHtml: svg,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: '°',
        answer: String(baseDeg),
        displayAnswer: `${baseDeg}°`,
        hints: [
          `Dans un triangle isocèle en ${A}, les deux angles à la base ont la <strong>même mesure</strong> (<span class="math-inline">∠${B} = ∠${C}</span>).`,
          `Retire d’abord ${topDeg}° à 180° (<span class="math-inline">180 − ${topDeg} = ${180 - topDeg}°</span>), puis <strong>divise par 2</strong> pour obtenir <span class="math-inline">∠${B}</span>.`
        ],
        explanation: `Comme <span class="math-inline">∠${B} = ∠${C}</span>, on a <span class="math-inline">∠${B} = (180° − ${topDeg}°) ÷ 2 = ${180 - topDeg}° ÷ 2 = <strong>${baseDeg}°</strong></span>.`,
        diagnose(raw) {
          if (Number(raw) === 180 - topDeg) {
            return `${180 - topDeg}° est la <em>somme</em> des deux angles à la base (∠${B} + ∠${C}) ! N’oublie pas de <strong>diviser par 2</strong> : ${180 - topDeg} ÷ 2 = <strong>${baseDeg}°</strong>.`;
          }
          return null;
        }
      };
    },

    angleIsoceleBase() {
      const [A, B, C] = GeoLabels.triplet();
      const baseDeg = MathFmt.pick([35, 42, 48, 52, 55, 62, 68, 72]);
      const topDeg = 180 - 2 * baseDeg;
      const svg = window.ISLANDS_DATA[10]._buildTriangleSvg({
        pts: [
          { x: 220, y: 38,  label: A, dx: 0,   dy: -10 },
          { x: 112, y: 205, label: B, dx: -14, dy: 16 },
          { x: 328, y: 205, label: C, dx: 14,  dy: 16 }
        ],
        sideTicks: [2, 0, 2],
        angleLabels: [
          { idx: 0, text: '?', color: '#DC2626', dist: 38 },
          { idx: 1, text: `${baseDeg}°`, dist: 44 }
        ]
      });

      return {
        id: `I10_P2_ISOBASE_${baseDeg}`,
        skillId: 'I10_SOMME_ANGLES',
        skillLabel: 'Calculer l’angle au sommet principal d’un triangle isocèle',
        prompt: `Le triangle <span class="math-inline">${A}${B}${C}</span> est <strong>isocèle en ${A}</strong> et l’un de ses angles à la base mesure <span class="math-inline">∠${B} = ${baseDeg}°</span>.<br>Calcule la mesure de l’angle <span class="math-inline">∠${A}</span> (en degrés) :`,
        svgHtml: svg,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: '°',
        answer: String(topDeg),
        displayAnswer: `${topDeg}°`,
        hints: [
          `Comme le triangle est isocèle en ${A}, l’autre angle à la base mesure aussi <strong>${baseDeg}°</strong> (<span class="math-inline">∠${C} = ∠${B} = ${baseDeg}°</span>).`,
          `Soustrais la somme des deux angles à la base à 180° : <span class="math-inline">180° − 2 × ${baseDeg}° = 180° − ${2 * baseDeg}°</span>.`
        ],
        explanation: `<span class="math-inline">∠${C} = ∠${B} = ${baseDeg}°</span>, donc <span class="math-inline">∠${A} = 180° − (${baseDeg}° + ${baseDeg}°) = <strong>${topDeg}°</strong></span>.`,
        diagnose(raw) {
          if (Number(raw) === 180 - baseDeg) {
            return `Tu n’as retiré qu’un seul angle à la base ! Les deux angles ∠${B} et ∠${C} valent ${baseDeg}° chacun : calcule <span class="math-inline">180 − 2 × ${baseDeg} = <strong>${topDeg}°</strong></span>.`;
          }
          return null;
        }
      };
    },

    inegaliteTriangulaireConstructible() {
      const possible = MathFmt.randInt(0, 1) === 0;
      let a, b, c, ans, expl;
      if (possible) {
        b = MathFmt.randInt(5, 9);
        c = MathFmt.randInt(4, 8);
        a = MathFmt.randInt(Math.max(b, c) + 1, b + c - 1);
        ans = `Oui, car ${b} + ${c} > ${a}`;
        expl = `Le plus grand côté mesure ${a} cm et la somme des deux autres vaut <span class="math-inline">${b} + ${c} = ${b + c} cm</span>. Comme <span class="math-inline">${a} &lt; ${b + c}</span>, le triangle est <strong>constructible</strong>.`;
      } else {
        b = MathFmt.randInt(3, 6);
        c = MathFmt.randInt(4, 6);
        a = b + c + MathFmt.randInt(1, 3);
        ans = `Non, car ${b} + ${c} < ${a}`;
        expl = `Le plus grand côté mesure ${a} cm, ce qui dépasse la somme des deux autres (<span class="math-inline">${b} + ${c} = ${b + c} cm</span>). Les deux arcs de compas ne se croisent pas : <strong>construction impossible</strong>.`;
      }

      const [A, B, C] = GeoLabels.triplet();
      const choices = MathFmt.shuffle([
        `Oui, car ${b} + ${c} > ${a}`,
        `Non, car ${b} + ${c} < ${a}`,
        `Oui, car on peut toujours construire un triangle avec 3 longueurs`,
        `Non, car les 3 longueurs sont différentes`
      ]);

      return {
        id: `I10_P2_INEG_${a}_${b}_${c}`,
        skillId: 'I10_CONSTRUCTION',
        skillLabel: 'Vérifier si un triangle est constructible (inégalité triangulaire)',
        prompt: `Peut-on construire un triangle <span class="math-inline">${A}${B}${C}</span> tel que <span class="math-inline">${A}${B} = ${a} cm</span>, <span class="math-inline">${B}${C} = ${b} cm</span> et <span class="math-inline">${A}${C} = ${c} cm</span> ?`,
        inputType: 'choice',
        choices,
        answer: ans,
        displayAnswer: ans,
        hints: [
          `Repère d’abord le <strong>plus grand côté</strong> (${a} cm), puis additionne les deux autres côtés (<span class="math-inline">${b} + ${c}</span>).`,
          `Compare <span class="math-inline">${b} + ${c} = ${b + c}</span> avec <strong>${a}</strong> : il faut que la somme des deux petits côtés soit plus grande que le grand côté.`
        ],
        explanation: expl
      };
    },

    deduireNatureParAngles() {
      const bank = [
        { a: 45, b: 45, c: 90, ans: 'Triangle rectangle isocèle', expl: 'Le 3e angle vaut 180° − (45° + 45°) = 90° (angle droit) et deux angles sont égaux (45°) : c’est un <strong>triangle rectangle isocèle</strong>.' },
        { a: 60, b: 60, c: 60, ans: 'Triangle équilatéral', expl: 'Le 3e angle vaut 180° − 120° = 60° : ses 3 angles valent 60°, c’est un <strong>triangle équilatéral</strong>.' },
        { a: 37, b: 53, c: 90, ans: 'Triangle rectangle', expl: 'Le 3e angle vaut 180° − (37° + 53°) = 90° : il possède un angle droit, c’est un <strong>triangle rectangle</strong>.' },
        { a: 50, b: 80, c: 50, ans: 'Triangle isocèle', expl: 'Le 3e angle vaut 180° − (50° + 80°) = 50° : il a deux angles égaux à 50°, c’est un <strong>triangle isocèle</strong>.' }
      ];
      const item = MathFmt.pick(bank);
      const [A, B, C] = GeoLabels.triplet();

      return {
        id: `I10_P2_DEDNAT_${item.a}_${item.b}`,
        skillId: 'I10_SOMME_ANGLES',
        skillLabel: 'Déduire la nature d’un triangle en calculant son 3e angle',
        prompt: `Dans un triangle <span class="math-inline">${A}${B}${C}</span>, on sait que <span class="math-inline">∠${A} = ${item.a}°</span> et <span class="math-inline">∠${B} = ${item.b}°</span>.<br>Calcule mentalement <span class="math-inline">∠${C}</span> pour en déduire la <strong>nature la plus précise</strong> de ce triangle :`,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          'Triangle rectangle isocèle',
          'Triangle équilatéral',
          'Triangle rectangle',
          'Triangle isocèle'
        ]),
        answer: item.ans,
        displayAnswer: `${item.ans} (∠${C} = ${item.c}°)`,
        hints: [
          `Commence par calculer le 3<sup>e</sup> angle : <span class="math-inline">∠${C} = 180° − (${item.a}° + ${item.b}°)</span>.`,
          `Tu trouves <span class="math-inline">∠${C} = <strong>${item.c}°</strong></span>. Observe les trois mesures (${item.a}°, ${item.b}°, ${item.c}°) : y a-t-il un angle droit (90°) ou des angles égaux ?`
        ],
        explanation: item.expl
      };
    },

    cercleCirconscritRayonDiametre() {
      const [A, B, C] = GeoLabels.triplet();
      const r = MathFmt.randInt(4, 11);
      const diam = r * 2;
      const svg = window.ISLANDS_DATA[10]._buildTriangleSvg({
        pts: [
          { x: 220, y: 42,  label: A, dx: 0,   dy: -10 },
          { x: 142, y: 175, label: B, dx: -16, dy: 12 },
          { x: 306, y: 162, label: C, dx: 16,  dy: 12 }
        ],
        circumcircle: { cx: 220, cy: 126, r: 84, showMediatrices: true, showRadii: true, label: 'O', dx: 14, dy: -8 }
      });

      return {
        id: `I10_P2_CIRCD_${r}`,
        skillId: 'I10_CERCLE_CIRCONSCRIT',
        skillLabel: 'Calculer le diamètre du cercle circonscrit à partir d’un rayon OA',
        prompt: `Les médiatrices du triangle <span class="math-inline">${A}${B}${C}</span> se coupent en <strong>O</strong>, centre du cercle circonscrit.<br>Sachant que <span class="math-inline">O${B} = ${r} cm</span>, quel est le <strong>diamètre</strong> de ce cercle circonscrit (en cm) ?`,
        svgHtml: svg,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: 'cm',
        answer: String(diam),
        displayAnswer: `${diam} cm`,
        hints: [
          `Le segment <span class="math-inline">[O${B}]</span> relie le centre O au sommet ${B} du cercle : c’est un <strong>rayon</strong>.`,
          `Le diamètre d’un cercle est le <strong>double</strong> de son rayon : <span class="math-inline">2 × ${r}</span>.`
        ],
        explanation: `Comme ${B} appartient au cercle circonscrit de centre O, le rayon vaut <span class="math-inline">O${B} = ${r} cm</span>, donc le diamètre vaut <span class="math-inline">2 × ${r} = <strong>${diam} cm</strong></span>.`,
        diagnose(raw) {
          if (Number(raw) === r) {
            return `${r} cm est le <em>rayon</em> du cercle circonscrit ! On demande son <strong>diamètre</strong> : <span class="math-inline">2 × ${r} = <strong>${diam} cm</strong></span>.`;
          }
          return null;
        }
      };
    },

    droitesRemarquablesCercleCirconscrit() {
      const ans = 'Les médiatrices des côtés du triangle';
      return {
        id: 'I10_P2_MEDIATRICES',
        skillId: 'I10_CERCLE_CIRCONSCRIT',
        skillLabel: 'Identifier les droites qui définissent le centre du cercle circonscrit',
        prompt: `Quelles droites particulières faut-il tracer dans un triangle pour trouver le <strong>centre O de son cercle circonscrit</strong> ?`,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          ans,
          'Les bissectrices des angles du triangle',
          'Les parallèles aux côtés du triangle',
          'Les diagonales du triangle'
        ]),
        answer: ans,
        displayAnswer: ans,
        hints: [
          'Le centre O doit être à <strong>égale distance des 3 sommets</strong> : OA = OB = OC.',
          'Quelle droite regroupe tous les points situés à égale distance des extrémités d’un segment [AB] ?'
        ],
        explanation: `Tout point de la <strong>médiatrice</strong> d’un côté est à égale distance des deux sommets. L’intersection des <strong>médiatrices des côtés</strong> vérifie <span class="math-inline">OA = OB = OC</span> : c’est le centre du cercle circonscrit.`
      };
    },

    perimetreTriangleIsoceleInverse() {
      const [A, B, C] = GeoLabels.triplet();
      const side = MathFmt.randInt(7, 15);
      const base = MathFmt.randInt(5, 12);
      const perim = 2 * side + base;

      return {
        id: `I10_P2_PERISO_${perim}_${base}`,
        skillId: 'I10_TRIANGLES_PARTICULIERS',
        skillLabel: 'Trouver un côté d’un triangle isocèle à partir de son périmètre',
        prompt: `Un triangle <span class="math-inline">${A}${B}${C}</span> est <strong>isocèle en ${A}</strong>.<br>Son périmètre mesure <span class="math-inline">${perim} cm</span> et sa base <span class="math-inline">[${B}${C}]</span> mesure <span class="math-inline">${base} cm</span>.<br>Quelle est la longueur du côté <span class="math-inline">${A}${B}</span> (en cm) ?`,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: 'cm',
        answer: String(side),
        displayAnswer: `${side} cm`,
        hints: [
          `Retire d’abord la longueur de la base <span class="math-inline">[${B}${C}]</span> au périmètre total : <span class="math-inline">${perim} − ${base} = ${perim - base} cm</span>.`,
          `Comme les deux autres côtés <span class="math-inline">[${A}${B}]</span> et <span class="math-inline">[${A}${C}]</span> sont égaux, divise <strong>${perim - base}</strong> par <strong>2</strong>.`
        ],
        explanation: `<span class="math-inline">${A}${B} + ${A}${C} = ${perim} − ${base} = ${perim - base} cm</span>. Comme <span class="math-inline">${A}${B} = ${A}${C}</span>, on a <span class="math-inline">${A}${B} = ${perim - base} ÷ 2 = <strong>${side} cm</strong></span>.`,
        diagnose(raw) {
          if (Number(raw) === perim - base) {
            return `${perim - base} cm est la somme des <em>deux</em> côtés égaux (${A}${B} + ${A}${C}) ! Divise par 2 : <span class="math-inline">${perim - base} ÷ 2 = <strong>${side} cm</strong></span>.`;
          }
          return null;
        }
      };
    },

    angleExterieurTriangle() {
      const [A, B, C] = GeoLabels.triplet();
      const D = GeoLabels.otherPoint([A, B, C]);
      const aDeg = MathFmt.randInt(42, 72);
      const bDeg = MathFmt.randInt(38, 68);
      const cInt = 180 - aDeg - bDeg;
      const extDeg = 180 - cInt; // = aDeg + bDeg

      return {
        id: `I10_P2_EXT_${aDeg}_${bDeg}`,
        skillId: 'I10_SOMME_ANGLES',
        skillLabel: 'Combiner somme des angles d’un triangle et angle plat (180°)',
        prompt: `Dans le triangle <span class="math-inline">${A}${B}${C}</span>, on a <span class="math-inline">∠${A} = ${aDeg}°</span> et <span class="math-inline">∠${B} = ${bDeg}°</span>.<br>Les points <strong>${B}, ${C}, ${D}</strong> sont alignés dans cet ordre (angle plat en ${C}).<br>Calcule l’angle extérieur <span class="math-inline">∠${A}${C}${D}</span> (en degrés) :`,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: '°',
        answer: String(extDeg),
        displayAnswer: `${extDeg}°`,
        hints: [
          `Étape 1 : Calcule d’abord l’angle intérieur <span class="math-inline">∠${A}${C}${B} = 180° − (${aDeg}° + ${bDeg}°) = ${cInt}°</span>.`,
          `Étape 2 : Les angles <span class="math-inline">∠${A}${C}${B}</span> et <span class="math-inline">∠${A}${C}${D}</span> forment un angle plat (180°) : calcule <span class="math-inline">180° − ${cInt}°</span>.`
        ],
        explanation: `1) <span class="math-inline">∠${A}${C}${B} = 180° − (${aDeg}° + ${bDeg}°) = ${cInt}°</span>.<br>2) Comme ${B}, ${C}, ${D} sont alignés, <span class="math-inline">∠${A}${C}${D} = 180° − ${cInt}° = <strong>${extDeg}°</strong></span> (on remarque que c’est aussi <span class="math-inline">${aDeg}° + ${bDeg}°</span>).`
      };
    }
  },

  generateStage1() {
    const g = this.generators;
    return [
      g.natureTriangleCodageDirect.bind(g),
      g.vocabulaireTriangleDirect.bind(g),
      g.sommeAnglesDirect.bind(g),
      g.angleTriangleRectangleDirect.bind(g),
      g.anglesEquilateralDirect.bind(g),
      g.cercleCirconscritDefinitionDirect.bind(g)
    ];
  },

  generateStage2() {
    const g = this.generators;
    return [
      g.angleIsoceleSommetPrincipal.bind(g),
      g.angleIsoceleBase.bind(g),
      g.inegaliteTriangulaireConstructible.bind(g),
      g.deduireNatureParAngles.bind(g),
      g.cercleCirconscritRayonDiametre.bind(g),
      g.droitesRemarquablesCercleCirconscrit.bind(g),
      g.perimetreTriangleIsoceleInverse.bind(g),
      g.angleExterieurTriangle.bind(g)
    ];
  },

  generateSpiralPool(count) {
    const g = this.generators;
    const fns = [
      g.natureTriangleCodageDirect, g.sommeAnglesDirect, g.angleTriangleRectangleDirect,
      g.cercleCirconscritDefinitionDirect, g.angleIsoceleSommetPrincipal,
      g.inegaliteTriangulaireConstructible, g.deduireNatureParAngles
    ];
    return App.buildStratifiedDeck(fns.map(fn => fn.bind(g)), count);
  },

  // ==========================================================================
  // PONTON 4 — LE VOYAGE : LA TRIANGULATION DU PHARE ET LE CERCLE CIRCONSCRIT
  // (Plan nautique unique + Choisir / Écrire / Réaliser le calcul)
  // ==========================================================================
  generateStage4() {
    const radius = MathFmt.randInt(14, 24); // km (OA = OB = OC)
    const topDeg = MathFmt.pick([44, 52, 56, 64, 72]); // angle en A du triangle isocèle ABC
    const baseDeg = (180 - topDeg) / 2;
    const sideLen = MathFmt.randInt(26, 38); // AB = AC (km)
    const baseLen = MathFmt.randInt(18, 28); // BC (km)
    const totalRoute = 2 * sideLen + baseLen + radius;

    // Données parasites
    let beaconHeight = MathFmt.randInt(32, 46);
    if (beaconHeight === topDeg) beaconHeight += 5;
    const visibility = MathFmt.randInt(12, 18);

    const chartSvg = window.ISLANDS_DATA[10]._buildTriangleSvg({
      width: 480,
      height: 265,
      pts: [
        { x: 240, y: 40,  label: 'A', dx: 0,   dy: -10 },
        { x: 148, y: 196, label: 'B', dx: -16, dy: 14 },
        { x: 332, y: 196, label: 'C', dx: 16,  dy: 14 }
      ],
      sideTicks: [2, 0, 2],
      sideLabels: [`${sideLen} km`, `${baseLen} km`, `${sideLen} km`],
      sideLabelOffsets: [-34, -22, -34],
      angleLabels: [{ idx: 0, text: `${topDeg}°`, dist: 38 }],
      circumcircle: { cx: 240, cy: 138, r: 98, showMediatrices: true, showRadii: true, label: 'O (Phare)', dx: 40, dy: -6 }
    });

    const planCard = `
      <div style="background:#FFFBEB; border:2px solid #D97706; border-radius:12px; padding:12px 14px; margin-bottom:12px; font-size:0.92rem; line-height:1.55;">
        <strong>🗺️ Relevé de triangulation (Hauteur du phare : ${beaconHeight} m · Visibilité : ${visibility} milles) :</strong><br>
        • Les 3 bouées <strong>A, B, C</strong> forment un triangle <strong>isocèle en A</strong> (<span class="math-inline">AB = AC = ${sideLen} km</span>, <span class="math-inline">BC = ${baseLen} km</span>, <span class="math-inline">∠A = ${topDeg}°</span>).<br>
        • Le <strong>Phare O</strong> est le centre du <strong>cercle circonscrit</strong> au triangle <span class="math-inline">ABC</span>, et la distance <span class="math-inline">OA = ${radius} km</span>.
      </div>
    `;

    const rightChoiceP2 = `(180 − ${topDeg}) ÷ 2`;

    return [
      // PALIER 1 : Propriété d'équidistance du cercle circonscrit
      {
        id: `I10_VOY_1_${radius}`,
        skillId: 'I10_CERCLE_CIRCONSCRIT',
        skillLabel: 'Palier 1/5 — Déterminer la distance OC grâce au cercle circonscrit',
        storyContext: '🗼 <strong>Le Voyage — Triangulation du Phare (Palier 1/5) :</strong> Analyse la carte nautique et sélectionne uniquement les cotes utiles.',
        prompt: `${planCard}Quelle est la distance <strong>OC</strong> (en km) séparant le <strong>Phare O</strong> de la bouée <strong>C</strong> ?`,
        svgHtml: chartSvg,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: 'km',
        answer: String(radius),
        displayAnswer: `${radius} km`,
        hints: [
          `Ignore la hauteur du phare (${beaconHeight} m) et la visibilité (${visibility} milles). Le phare O est le <strong>centre du cercle circonscrit</strong> à ABC.`,
          `Comme O est le centre du cercle passant par A, B et C, on a <span class="math-inline">OC = OB = OA = <strong>${radius} km</strong></span>.`
        ],
        explanation: `Les segments [OA], [OB] et [OC] sont trois rayons du cercle circonscrit de centre O : <span class="math-inline">OC = OA = <strong>${radius} km</strong></span>.`
      },

      // PALIER 2 : Modalité A — CHOISIR LE BON CALCUL (Angle à la base ∠B)
      {
        id: `I10_VOY_2_${topDeg}`,
        skillId: 'I10_SOMME_ANGLES',
        skillLabel: 'Palier 2/5 — Choisir le bon calcul pour l’angle ∠B',
        storyContext: '🧭 <strong>Triangulation du Phare (Palier 2/5) :</strong> Pour régler le cap à la bouée B, le navigateur a besoin de la mesure de l’angle <strong>∠B</strong>.',
        prompt: `Sachant que <span class="math-inline">ABC</span> est isocèle en A avec <span class="math-inline">∠A = ${topDeg}°</span>, choisis <strong>le bon calcul</strong> qui donne <span class="math-inline">∠B</span> :`,
        svgHtml: chartSvg,
        inputType: 'choice',
        choices: MathFmt.shuffle([
          rightChoiceP2,
          `180 − ${topDeg}`,
          `180 − 2 × ${topDeg}`,
          `90 − ${topDeg}`
        ]),
        answer: rightChoiceP2,
        displayAnswer: rightChoiceP2,
        hints: [
          `La somme des trois angles vaut 180° et les deux angles à la base sont égaux (<span class="math-inline">∠B = ∠C</span>).`,
          `Retire ${topDeg}° à 180°, puis divise le résultat par 2 : <span class="math-inline">(180 − ${topDeg}) ÷ 2</span>.`
        ],
        explanation: `Dans le triangle isocèle en A, <span class="math-inline">∠B = ∠C = <strong>${rightChoiceP2}</strong></span>.`
      },

      // PALIER 3 : Modalité C — RÉALISER LE CALCUL AFFICHÉ
      {
        id: `I10_VOY_3_${baseDeg}`,
        skillId: 'I10_SOMME_ANGLES',
        skillLabel: 'Palier 3/5 — Réaliser le calcul de l’angle ∠B',
        storyContext: '📐 <strong>Triangulation du Phare (Palier 3/5) :</strong> Le calcul retenu à l’étape précédente s’affiche ci-dessous.',
        prompt: `Réalise le calcul affiché pour obtenir la mesure de l’angle <strong>∠B</strong> (en degrés) :<br><span class="math-inline">${rightChoiceP2} = ?</span>`,
        svgHtml: chartSvg,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: '°',
        answer: String(baseDeg),
        displayAnswer: `${baseDeg}°`,
        hints: [
          `Calcule d’abord la parenthèse : <span class="math-inline">180 − ${topDeg} = ${180 - topDeg}</span>.`,
          `Divise ensuite par 2 : <span class="math-inline">${180 - topDeg} ÷ 2 = <strong>${baseDeg}°</strong></span>.`
        ],
        explanation: `<span class="math-inline">∠B = (180 − ${topDeg}) ÷ 2 = ${180 - topDeg} ÷ 2 = <strong>${baseDeg}°</strong></span>.`
      },

      // PALIER 4 : Modalité B — ÉCRIRE LE CALCUL À FAIRE (Périmètre + retour au Phare O)
      {
        id: `I10_VOY_4_${sideLen}_${baseLen}_${radius}`,
        skillId: 'I10_TRIANGLES_PARTICULIERS',
        skillLabel: 'Palier 4/5 — Écrire le calcul de la patrouille complète',
        storyContext: '⛵ <strong>Triangulation du Phare (Palier 4/5) :</strong> La patrouille fait le tour complet du triangle <span class="math-inline">ABC</span> (<span class="math-inline">AB + BC + CA</span>), puis rejoint le <strong>Phare O</strong> depuis la bouée <strong>A</strong> (<span class="math-inline">AO = ${radius} km</span>).',
        prompt: `<strong>Écris le calcul à faire</strong> (avec les signes opératoires, sans le calculer) pour obtenir la distance totale parcourue (en km) :`,
        svgHtml: chartSvg,
        inputType: 'expression',
        keypad: 'expression',
        mustContain: [String(sideLen), String(baseLen), String(radius)],
        answer: `2 × ${sideLen} + ${baseLen} + ${radius}`,
        displayAnswer: `2 × ${sideLen} + ${baseLen} + ${radius}`,
        hints: [
          `Le tour du triangle isocèle utilise deux côtés égaux à ${sideLen} km et la base de ${baseLen} km : <span class="math-inline">2 × ${sideLen} + ${baseLen}</span>.`,
          `Ajoute ensuite le retour au phare <span class="math-inline">AO = ${radius} km</span> : <span class="math-inline">2 × ${sideLen} + ${baseLen} + ${radius}</span>.`
        ],
        explanation: `Périmètre du triangle isocèle (<span class="math-inline">2 × ${sideLen} + ${baseLen}</span>) + rayon <span class="math-inline">AO</span> (<span class="math-inline">${radius}</span>) : <span class="math-inline"><strong>2 × ${sideLen} + ${baseLen} + ${radius}</strong></span>.`
      },

      // PALIER 5 : Modalité C — RÉALISER LE CALCUL FINAL
      {
        id: `I10_VOY_5_${totalRoute}`,
        skillId: 'I10_TRIANGLES_PARTICULIERS',
        skillLabel: 'Palier 5/5 — Réaliser le calcul final de patrouille',
        storyContext: '🏆 <strong>Triangulation du Phare (Palier 5/5) :</strong> Effectue maintenant le calcul final de la distance totale.',
        prompt: `Réalise le calcul affiché en respectant les priorités opératoires (en km) :<br><span class="math-inline">2 × ${sideLen} + ${baseLen} + ${radius} = ?</span>`,
        svgHtml: chartSvg,
        inputType: 'number',
        keypad: 'number',
        unitSuffix: 'km',
        answer: String(totalRoute),
        displayAnswer: `${totalRoute} km`,
        hints: [
          `Calcule d’abord la multiplication : <span class="math-inline">2 × ${sideLen} = ${2 * sideLen}</span>.`,
          `Additionne ensuite : <span class="math-inline">${2 * sideLen} + ${baseLen} + ${radius} = <strong>${totalRoute} km</strong></span>.`
        ],
        explanation: `<span class="math-inline">2 × ${sideLen} + ${baseLen} + ${radius} = ${2 * sideLen} + ${baseLen + radius} = <strong>${totalRoute} km</strong></span>.`
      }
    ];
  },

  // ==========================================================================
  // ÉPREUVE 5 (BONUS) — L'ÉNIGME DU PIRATE EN 2 ACTES (Crique des Falaises -> Cadenas)
  // ==========================================================================
  generateStage5() {
    // 3 récifs A, B, C sur le cercle de centre O(280, 180) et de rayon R = 128 px (angles -146°, -16°, +46°)
    // AUCUNE médiatrice pré-tracée ! Triangle asymétrique pour bien séparer O(280,180), G(315,175), milieux et leurres.
    const A = { x: 174, y: 108 };
    const B = { x: 403, y: 145 };
    const C = { x: 369, y: 272 };
    const O = { x: 280, y: 180 };

    // Milieux exacts des 3 côtés + centre de gravité G (pièges classiques)
    const mAB = { x: Math.round((A.x + B.x) / 2), y: Math.round((A.y + B.y) / 2) }; // (289, 127)
    const mBC = { x: Math.round((B.x + C.x) / 2), y: Math.round((B.y + C.y) / 2) }; // (386, 209)
    const G   = { x: Math.round((A.x + B.x + C.x) / 3), y: Math.round((A.y + B.y + C.y) / 3) }; // (315, 175)

    // Code à 4 chiffres pour l'Acte II (angle manquant 2 chiffres + périmètre 2 chiffres)
    const angA = MathFmt.pick([46, 52, 58, 64]);
    const angB = MathFmt.pick([54, 62, 68]);
    const angC = 180 - angA - angB; // entre 48 et 80 (2 chiffres garantis)
    const side1 = MathFmt.randInt(16, 24);
    const side2 = MathFmt.randInt(18, 26);
    const side3 = MathFmt.randInt(15, 22);
    const perim = side1 + side2 + side3; // entre 49 et 72 (2 chiffres garantis)
    const code = `${angC}${perim}`;

    const buoys = [
      { id: 'O1', label: 'B1', x: mAB.x, y: mAB.y, diag: 'Cette bouée est le milieu du côté [AB] : elle est équidistante de A et B, mais beaucoup plus loin de C !' },
      { id: 'O2', label: 'B2', x: G.x,   y: G.y,   diag: 'Piège classique ! Cette bouée est au « centre visuel » (centre de gravité) du triangle, mais au compas elle est plus proche de B et C que de A !' },
      { id: 'O3', label: 'B3', x: mBC.x, y: mBC.y, diag: 'Cette bouée est le milieu du côté [BC] : elle est bien plus proche de B et C que de A !' },
      { id: 'O4', label: 'B4', x: 222,   y: 232,   diag: 'Cette bouée est proche de la médiatrice de [AC], mais elle est bien plus proche de A et C que de B !' },
      { id: 'O5', label: 'B5', x: O.x,   y: O.y,   diag: null }, // BONNE RÉPONSE : centre O du cercle circonscrit (OA = OB = OC = 128 px) !
      { id: 'O6', label: 'B6', x: 272,   y: 250,   diag: 'Cette bouée est sur la médiatrice de [AB], mais pas sur celle de [BC] : vérifie au compas, elle est plus proche de C que de B.' },
      { id: 'O7', label: 'B7', x: 356,   y: 162,   diag: 'Cette bouée est trop à l’Est : elle est beaucoup plus proche de B que de A.' },
      { id: 'O8', label: 'B8', x: 230,   y: 155,   diag: 'Cette bouée est trop à l’Ouest : le récif A est bien plus proche que le récif B.' },
      { id: 'O9', label: 'B9', x: 145,   y: 245,   diag: 'Cette bouée est au Sud-Ouest, hors du triangle et très loin de B.' },
      { id: 'O10', label: 'B10', x: 355, y: 78,    diag: 'Cette bouée est au Nord-Est, bien plus proche de B que de C.' },
      { id: 'O11', label: 'B11', x: 472, y: 120,   diag: 'Cette bouée est beaucoup trop proche de B et loin de A et C.' },
      { id: 'O12', label: 'B12', x: 460, y: 268,   diag: 'Cette bouée est trop proche de C et très loin de A.' }
    ];

    const mapSvg = SVGTools.treasureMap({
      theme: 2,
      width: 600,
      height: 340,
      segments: [
        { x1: A.x, y1: A.y, x2: B.x, y2: B.y, color: '#0E7490' },
        { x1: B.x, y1: B.y, x2: C.x, y2: C.y, color: '#0E7490' },
        { x1: C.x, y1: C.y, x2: A.x, y2: A.y, color: '#0E7490' }
      ],
      landmarks: [
        { x: A.x, y: A.y, label: 'A', color: '#0E7490' },
        { x: B.x, y: B.y, label: 'B', color: '#0E7490' },
        { x: C.x, y: C.y, label: 'C', color: '#0E7490' }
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
      // ACTE I : Localiser le centre O du cercle circonscrit (3 coups de pelle)
      {
        id: `I10_PIR_ACT1_${code}`,
        skillId: 'I10_CERCLE_CIRCONSCRIT',
        skillLabel: 'Énigme du Pirate · Acte I : Localiser le centre du cercle circonscrit',
        storyContext: '🏴‍☠️ <strong>Le Triangle des Récifs — Acte I : La Carte (3 coups de pelle) :</strong> Ouvre <strong>🔍 Agrandir &amp; Tracer (Compas ou Équerre)</strong> pour trouver le centre du cercle qui passe par les trois récifs <strong>A, B et C</strong> !',
        prompt: `Le trésor est enfoui au <strong>centre O du cercle circonscrit</strong> au triangle <span class="math-inline">ABC</span> (à égale distance des trois récifs A, B et C).<br>
          Clique sur l’unique bouée située à cet emplacement :`,
        svgHtml: mapSvg,
        inputType: 'interactive',
        answer: 'O5',
        displayAnswer: 'Bouée B5 (centre O du cercle circonscrit)',
        diagnoseTarget(clickedId) {
          return diagMap[clickedId] || null;
        },
        hint: 'Le centre du cercle circonscrit est l’intersection des médiatrices des côtés du triangle : un cercle centré sur ce point et passant par A doit aussi passer exactement par B et C !',
        progressiveHints: [
          'Dans 🔍 Agrandir & Tracer, trace deux médiatrices (par exemple celles de [AB] et [BC]) ou teste avec le compas en piquant sur les bouées candidates (B2, B5, B8…) si le cercle passe à la fois par A, B et C.',
          'Seule la <strong>bouée B5</strong> vérifie exactement B5A = B5B = B5C (le cercle centré en B5 passe par A, B et C). Clique sur B5 !'
        ],
        explanation: `Le centre O du cercle circonscrit est l’intersection des médiatrices des côtés du triangle <span class="math-inline">ABC</span> (vérifiant <span class="math-inline">OA = OB = OC</span>) : c’est la <strong>bouée B5</strong> !`
      },

      // ACTE II : Déverrouiller le cadenas à 4 chiffres (3 essais)
      {
        id: `I10_PIR_ACT2_${code}`,
        skillId: 'I10_SOMME_ANGLES',
        skillLabel: 'Énigme du Pirate · Acte II : Déverrouiller le cadenas à 4 chiffres',
        storyContext: '💰 <strong>Le Triangle des Récifs — Acte II : Le Cadenas (3 essais) :</strong> Tu as repêché le coffre au centre <strong>O (B5)</strong> du cercle circonscrit !',
        prompt: `Sur le parchemin du coffre, le triangle <span class="math-inline">ABC</span> a pour angles <span class="math-inline">∠A = ${angA}°</span> et <span class="math-inline">∠B = ${angB}°</span>, et pour côtés <span class="math-inline">AB = ${side1} m</span>, <span class="math-inline">BC = ${side2} m</span> et <span class="math-inline">AC = ${side3} m</span>.<br>
          Compose le <strong>code à 4 chiffres</strong> du cadenas en accolant :<br>
          <strong>1.</strong> La mesure du 3<sup>e</sup> angle <strong>∠C</strong> (en degrés, 2 chiffres) ;<br>
          <strong>2.</strong> Suivie du <strong>périmètre</strong> du triangle <span class="math-inline">ABC</span> (en m, 2 chiffres).`,
        inputType: 'number',
        keypad: 'number',
        answer: code,
        displayAnswer: `${code} (∠C = ${angC}° et Périmètre = ${perim} m)`,
        hint: `1) Somme des angles = 180°, donc ∠C = 180 − (${angA} + ${angB}). 2) Périmètre = AB + BC + AC.`,
        progressiveHints: [
          `• Angle manquant : <span class="math-inline">∠C = 180 − (${angA} + ${angB}) = 180 − ${angA + angB} = <strong>${angC}°</strong></span>.`,
          `• Périmètre : <span class="math-inline">${side1} + ${side2} + ${side3} = <strong>${perim} m</strong></span>. Accole <strong>${angC}</strong> et <strong>${perim}</strong> !`
        ],
        explanation: `• <span class="math-inline">∠C = 180° − (${angA}° + ${angB}°) = <strong>${angC}°</strong></span>.<br>
          • Périmètre de ABC : <span class="math-inline">${side1} + ${side2} + ${side3} = <strong>${perim} m</strong></span>.<br>
          En accolant les deux nombres, le code secret du cadenas est <strong>${code}</strong> !`
      }
    ];
  }
};
